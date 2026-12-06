const express = require("express");
const mongoose = require("mongoose");
const multer = require("multer");
const path = require("path");
const fs = require("fs");
const Application = require("../models/application");
const Job = require("../models/job");
const { protect, authorize } = require("../middleware/auth");
const asyncHandler = require("../middleware/asyncHandler");

const router = express.Router();

const STATUSES = ["applied", "under-review", "shortlisted", "rejected"];

// ---------- Resume upload (multer) ----------
const uploadsDir = path.join(__dirname, "..", "uploads");
if (!fs.existsSync(uploadsDir)) fs.mkdirSync(uploadsDir, { recursive: true });

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadsDir),
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    cb(null, `${Date.now()}-${Math.round(Math.random() * 1e9)}${ext}`);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 2 * 1024 * 1024 }, // 2 MB
  fileFilter: (req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    if ([".pdf", ".doc", ".docx"].includes(ext)) cb(null, true);
    else cb(new Error("Only PDF, DOC or DOCX files are allowed"));
  },
});

const uploadResume = (req, res, next) => {
  upload.single("resume")(req, res, (err) => {
    if (err) {
      const message =
        err.code === "LIMIT_FILE_SIZE"
          ? "Resume must be smaller than 2 MB"
          : err.message;
      return res.status(400).json({ message });
    }
    next();
  });
};

const removeFile = (file) => {
  if (file) fs.unlink(file.path, () => {});
};

// POST /api/applications  -> job par apply (candidate)
router.post(
  "/",
  protect,
  authorize("candidate"),
  uploadResume,
  asyncHandler(async (req, res) => {
    const { jobId, coverLetter } = req.body;

    if (!req.file) {
      return res.status(400).json({ message: "Please upload your resume" });
    }
    if (!mongoose.isValidObjectId(jobId)) {
      removeFile(req.file);
      return res.status(400).json({ message: "Invalid job" });
    }

    const job = await Job.findById(jobId);
    if (!job || job.status !== "active") {
      removeFile(req.file);
      return res.status(404).json({ message: "This job is no longer available" });
    }

    const already = await Application.findOne({
      job: job._id,
      candidate: req.user._id,
    });
    if (already) {
      removeFile(req.file);
      return res
        .status(400)
        .json({ message: "You have already applied to this job" });
    }

    const application = await Application.create({
      job: job._id,
      candidate: req.user._id,
      coverLetter: String(coverLetter || "").trim(),
      resume: `/uploads/${req.file.filename}`,
    });

    res.status(201).json(application);
  })
);

// GET /api/applications/my  -> candidate ki applications
router.get(
  "/my",
  protect,
  authorize("candidate"),
  asyncHandler(async (req, res) => {
    const apps = await Application.find({ candidate: req.user._id })
      .populate("job", "title company location type")
      .sort({ createdAt: -1 });
    res.json(apps.filter((a) => a.job));
  })
);

// GET /api/applications/employer  -> employer ki sab jobs ke applicants
router.get(
  "/employer",
  protect,
  authorize("employer"),
  asyncHandler(async (req, res) => {
    const jobs = await Job.find({ employer: req.user._id }).select("_id");
    const apps = await Application.find({
      job: { $in: jobs.map((j) => j._id) },
    })
      .populate("candidate", "name email")
      .populate("job", "title")
      .sort({ createdAt: -1 });
    res.json(apps.filter((a) => a.candidate && a.job));
  })
);

// PATCH /api/applications/:id/status  -> status badlo (employer)
router.patch(
  "/:id/status",
  protect,
  authorize("employer"),
  asyncHandler(async (req, res) => {
    const { status } = req.body;
    if (!STATUSES.includes(status)) {
      return res.status(400).json({ message: "Invalid status" });
    }
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(404).json({ message: "Application not found" });
    }

    const application = await Application.findById(req.params.id).populate(
      "job",
      "employer"
    );
    if (!application || !application.job) {
      return res.status(404).json({ message: "Application not found" });
    }
    if (application.job.employer.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "This is not your job" });
    }

    application.status = status;
    await application.save();
    res.json({ _id: application._id, status: application.status });
  })
);

module.exports = router;
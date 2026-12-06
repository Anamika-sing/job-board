const express = require("express");
const mongoose = require("mongoose");
const Job = require("../models/job");
const Application = require("../models/application");
const { protect, authorize } = require("../middleware/auth");
const asyncHandler = require("../middleware/asyncHandler");

const router = express.Router();

const parseSkills = (skills) =>
  Array.isArray(skills)
    ? skills.map((s) => String(s).trim()).filter(Boolean)
    : String(skills || "")
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);

// GET /api/jobs  -> sab active jobs (public)
router.get(
  "/",
  asyncHandler(async (req, res) => {
    const jobs = await Job.find({ status: "active" }).sort({ createdAt: -1 });
    res.json(jobs);
  })
);

// GET /api/jobs/mine  -> employer ki apni jobs + applicant count
router.get(
  "/mine",
  protect,
  authorize("employer"),
  asyncHandler(async (req, res) => {
    const jobs = await Job.find({ employer: req.user._id })
      .sort({ createdAt: -1 })
      .lean();

    const counts = await Application.aggregate([
      { $match: { job: { $in: jobs.map((j) => j._id) } } },
      { $group: { _id: "$job", count: { $sum: 1 } } },
    ]);
    const countMap = {};
    counts.forEach((c) => (countMap[c._id.toString()] = c.count));

    res.json(
      jobs.map((j) => ({ ...j, applicantCount: countMap[j._id.toString()] || 0 }))
    );
  })
);

// GET /api/jobs/:id  -> single job (public)
router.get(
  "/:id",
  asyncHandler(async (req, res) => {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(404).json({ message: "Job not found" });
    }
    const job = await Job.findById(req.params.id);
    if (!job) return res.status(404).json({ message: "Job not found" });
    res.json(job);
  })
);

// POST /api/jobs  -> naya job (employer)
router.post(
  "/",
  protect,
  authorize("employer"),
  asyncHandler(async (req, res) => {
    const { title, company, location, salary, type, description, skills } =
      req.body;

    if (!title || !company || !location || !description) {
      return res.status(400).json({
        message: "Title, company, location and description are required",
      });
    }

    const job = await Job.create({
      title,
      company,
      location,
      salary: salary || "Not disclosed",
      type: type || "Full-time",
      description,
      skills: parseSkills(skills),
      employer: req.user._id,
    });

    res.status(201).json(job);
  })
);

// PUT /api/jobs/:id  -> edit / close / reopen (sirf owner)
router.put(
  "/:id",
  protect,
  authorize("employer"),
  asyncHandler(async (req, res) => {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(404).json({ message: "Job not found" });
    }
    const job = await Job.findById(req.params.id);
    if (!job) return res.status(404).json({ message: "Job not found" });
    if (job.employer.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "This is not your job" });
    }

    const fields = ["title", "company", "location", "salary", "type", "description", "status"];
    fields.forEach((f) => {
      if (req.body[f] !== undefined) job[f] = req.body[f];
    });
    if (req.body.skills !== undefined) job.skills = parseSkills(req.body.skills);

    await job.save();
    res.json(job);
  })
);

// DELETE /api/jobs/:id  (sirf owner)
router.delete(
  "/:id",
  protect,
  authorize("employer"),
  asyncHandler(async (req, res) => {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(404).json({ message: "Job not found" });
    }
    const job = await Job.findById(req.params.id);
    if (!job) return res.status(404).json({ message: "Job not found" });
    if (job.employer.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "This is not your job" });
    }

    await Application.deleteMany({ job: job._id });
    await job.deleteOne();
    res.json({ message: "Job deleted" });
  })
);

module.exports = router;
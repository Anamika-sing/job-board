const mongoose = require("mongoose");

const applicationSchema = new mongoose.Schema(
  {
    job: { type: mongoose.Schema.Types.ObjectId, ref: "Job", required: true },
    candidate: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    coverLetter: { type: String, default: "" },
    resume: { type: String, required: true },
    status: {
      type: String,
      enum: ["applied", "under-review", "shortlisted", "rejected"],
      default: "applied",
    },
  },
  { timestamps: true }
);

// Ek candidate ek job par sirf ek baar apply kar sakta hai
applicationSchema.index({ job: 1, candidate: 1 }, { unique: true });

module.exports =
  mongoose.models.Application ||
  mongoose.model("Application", applicationSchema);
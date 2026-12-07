import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { api } from "../Api";
import { useAuth } from "../context/AuthContext";

function PostJob() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    company: user.name,
    location: "",
    salary: "",
    type: "Full-time",
    description: "",
    skills: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const skillList = form.skills
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await api("/jobs", { method: "POST", body: form });
      navigate("/employer-dashboard");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="post-job-page">
      <Link to="/employer-dashboard" className="back-link">
        ← Back to dashboard
      </Link>

      <div className="post-job-layout">
        <div className="post-job-card">
          <div className="post-job-header">
            <span className="eyebrow">POST A JOB</span>
            <h1>Create a new job</h1>
            <p>Fill in the details to publish your job opening.</p>
          </div>

          <form onSubmit={handleSubmit}>
            {error && <div className="form-error">{error}</div>}

            <div className="form-row">
              <div className="form-group">
                <label>Job title</label>
                <input
                  type="text"
                  name="title"
                  placeholder="e.g. Frontend Developer"
                  value={form.title}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Company</label>
                <input
                  type="text"
                  name="company"
                  value={form.company}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Location</label>
                <input
                  type="text"
                  name="location"
                  placeholder="e.g. Bengaluru or Remote"
                  value={form.location}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Salary</label>
                <input
                  type="text"
                  name="salary"
                  placeholder="e.g. ₹6–10 LPA"
                  value={form.salary}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="form-group">
              <label>Job type</label>
              <select name="type" value={form.type} onChange={handleChange}>
                <option>Full-time</option>
                <option>Part-time</option>
                <option>Internship</option>
                <option>Contract</option>
              </select>
            </div>

            <div className="form-group">
              <label>Description</label>
              <textarea
                name="description"
                rows="7"
                placeholder="Describe the role, responsibilities and requirements..."
                value={form.description}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Skills (comma separated)</label>
              <input
                type="text"
                name="skills"
                placeholder="React, Node.js, MongoDB"
                value={form.skills}
                onChange={handleChange}
              />
            </div>

            <div className="post-job-actions">
              <Link to="/employer-dashboard" className="cancel-button">
                Cancel
              </Link>
              <button
                className="auth-button publish-button"
                disabled={loading}
              >
                {loading ? "Publishing..." : "Publish Job"}
              </button>
            </div>
          </form>
        </div>

        {/* LIVE PREVIEW */}
        <aside className="job-preview">
          <div className="company-logo">
            {(form.company[0] || "J").toUpperCase()}
          </div>
          <h2>{form.title || "Job title"}</h2>
          <p className="preview-company">{form.company || "Company"}</p>

          <div className="preview-info">
            <span>📍 {form.location || "Location"}</span>
            <span>💰 {form.salary || "Salary"}</span>
            <span>🕒 {form.type}</span>
          </div>

          <hr />

          <h3>Description</h3>
          <p style={{ whiteSpace: "pre-line" }}>
            {form.description || "Your job description will appear here."}
          </p>

          {skillList.length > 0 && (
            <>
              <h3>Skills</h3>
              <div className="preview-skills">
                {skillList.map((s) => (
                  <span key={s}>{s}</span>
                ))}
              </div>
            </>
          )}
        </aside>
      </div>
    </section>
  );
}

export default PostJob;

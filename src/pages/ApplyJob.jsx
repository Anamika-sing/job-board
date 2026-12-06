import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { api } from "../Api";

function ApplyJob() {
  const { id } = useParams();

  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [coverLetter, setCoverLetter] = useState("");
  const [resume, setResume] = useState(null);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    api(`/jobs/${id}`)
      .then(setJob)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!resume) {
      setError("Please upload your resume");
      return;
    }

    const formData = new FormData();
    formData.append("jobId", id);
    formData.append("coverLetter", coverLetter);
    formData.append("resume", resume);

    setSubmitting(true);
    try {
      await api("/applications", { method: "POST", formData });
      setSubmitted(true);
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <p className="loading-text">Loading...</p>;

  if (!job) {
    return (
      <div className="not-found">
        <h1>Job not found</h1>
        <Link to="/jobs">Back to jobs</Link>
      </div>
    );
  }

  if (submitted) {
    return (
      <div className="success-page">
        <div className="success-card">
          <div className="success-icon">✓</div>
          <h1>Application submitted!</h1>
          <p>
            Your application for <strong>{job.title}</strong> at {job.company}{" "}
            has been sent. You can track its status from your dashboard.
          </p>
          <div className="success-buttons">
            <Link to="/candidate-dashboard" className="apply-button">
              Go to Dashboard
            </Link>
            <Link to="/jobs" className="secondary-button">
              Browse more jobs
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <section className="apply-page">
      <Link to={`/jobs/${job._id}`} className="back-link">
        ← Back to job
      </Link>

      <div className="apply-layout">
        <div className="apply-form-card">
          <span className="eyebrow">APPLY NOW</span>
          <h1>Apply for {job.title}</h1>
          <p className="form-description">
            {job.company} · {job.location}
          </p>

          <form onSubmit={handleSubmit}>
            {error && <div className="form-error">{error}</div>}

            <div className="form-group">
              <label>Cover letter (optional)</label>
              <textarea
                rows="6"
                placeholder="Tell the employer why you are a good fit..."
                value={coverLetter}
                onChange={(e) => setCoverLetter(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label>Resume</label>
              <div className="file-upload">
                <input
                  type="file"
                  accept=".pdf,.doc,.docx"
                  onChange={(e) => setResume(e.target.files[0] || null)}
                />
                <span>
                  {resume ? `📄 ${resume.name}` : "Click to upload your resume"}
                </span>
              </div>
              <small>PDF, DOC or DOCX, up to 2 MB</small>
            </div>

            <button
              className="apply-button submit-button"
              disabled={submitting}
            >
              {submitting ? "Submitting..." : "Submit Application"}
            </button>
          </form>
        </div>

        <aside className="application-info">
          <h2>Application tips</h2>

          <div className="tip">
            <span>1</span>
            <p>Keep your resume updated and in PDF format.</p>
          </div>
          <div className="tip">
            <span>2</span>
            <p>Mention skills that match the job requirements.</p>
          </div>
          <div className="tip">
            <span>3</span>
            <p>Keep your cover letter short and specific.</p>
          </div>
        </aside>
      </div>
    </section>
  );
}

export default ApplyJob;
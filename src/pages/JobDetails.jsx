import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { api } from "../Api";
import { useAuth } from "../context/AuthContext";
import { formatDate } from "../utils";

function JobDetails() {
  const { id } = useParams();
  const { user } = useAuth();

  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    api(`/jobs/${id}`)
      .then(setJob)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <p className="loading-text">Loading job...</p>;

  if (error || !job) {
    return (
      <div className="not-found">
        <h1>Job not found</h1>
        <p>This job may have been removed.</p>
        <Link to="/jobs">Back to jobs</Link>
      </div>
    );
  }

  return (
    <section className="job-details">
      <Link to="/jobs" className="back-link">
        ← Back to jobs
      </Link>

      <div className="details-layout">
        <div className="details-content">
          <div className="details-logo">{job.company[0].toUpperCase()}</div>

          <span className="job-type">{job.type}</span>
          <h1>{job.title}</h1>
          <p className="details-company">{job.company}</p>

          <div className="job-info">
            <div>📍 {job.location}</div>
            <div>💰 {job.salary}</div>
            <div>🗓 Posted {formatDate(job.createdAt)}</div>
          </div>

          <hr />

          <h2>Job Description</h2>
          <p className="description" style={{ whiteSpace: "pre-line" }}>
            {job.description}
          </p>

          {job.skills?.length > 0 && (
            <>
              <h2>Skills Required</h2>
              <div className="skills-list">
                {job.skills.map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>
            </>
          )}
        </div>

        <aside className="apply-card">
          <h2>Interested in this job?</h2>
          <p>Send your resume and a short note to {job.company}.</p>

          {!user && (
            <Link
              to="/login"
              state={{ from: `/apply/${job._id}` }}
              className="apply-button"
            >
              Login to Apply
            </Link>
          )}

          {user?.role === "candidate" && (
            <Link to={`/apply/${job._id}`} className="apply-button">
              Apply Now
            </Link>
          )}

          {user?.role === "employer" && (
            <p>Employer accounts cannot apply to jobs.</p>
          )}
        </aside>
      </div>
    </section>
  );
}

export default JobDetails;

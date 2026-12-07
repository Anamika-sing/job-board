import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api, API_URL } from "../Api";
import { useAuth } from "../context/AuthContext";
import { formatDate, STATUS_LABELS } from "../utils";

function EmployerDashboard() {
  const { user } = useAuth();

  const [jobs, setJobs] = useState([]);
  const [applicants, setApplicants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    Promise.all([api("/jobs/mine"), api("/applications/employer")])
      .then(([jobsData, applicantsData]) => {
        setJobs(jobsData);
        setApplicants(applicantsData);
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  const toggleJob = async (job) => {
    const status = job.status === "active" ? "closed" : "active";
    try {
      await api(`/jobs/${job._id}`, { method: "PUT", body: { status } });
      setJobs(jobs.map((j) => (j._id === job._id ? { ...j, status } : j)));
    } catch (err) {
      alert(err.message);
    }
  };

  const deleteJob = async (job) => {
    if (!window.confirm(`Delete "${job.title}"? Its applications will also be removed.`)) {
      return;
    }
    try {
      await api(`/jobs/${job._id}`, { method: "DELETE" });
      setJobs(jobs.filter((j) => j._id !== job._id));
      setApplicants(applicants.filter((a) => a.job._id !== job._id));
    } catch (err) {
      alert(err.message);
    }
  };

  const changeStatus = async (application, status) => {
    try {
      await api(`/applications/${application._id}/status`, {
        method: "PATCH",
        body: { status },
      });
      setApplicants(
        applicants.map((a) =>
          a._id === application._id ? { ...a, status } : a
        )
      );
    } catch (err) {
      alert(err.message);
    }
  };

  const count = (status) => applicants.filter((a) => a.status === status).length;

  return (
    <section className="dashboard-page">
      <div className="dashboard-header">
        <div>
          <span className="eyebrow">EMPLOYER DASHBOARD</span>
          <h1>Welcome, {user.name} 👋</h1>
          <p>Manage your job postings and review applicants.</p>
        </div>

        <Link to="/post-job" className="dashboard-action">
          + Post a Job
        </Link>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <span>Jobs Posted</span>
          <strong>{jobs.length}</strong>
        </div>
        <div className="stat-card">
          <span>Total Applicants</span>
          <strong>{applicants.length}</strong>
        </div>
        <div className="stat-card">
          <span>New</span>
          <strong>{count("applied")}</strong>
        </div>
        <div className="stat-card">
          <span>Shortlisted</span>
          <strong>{count("shortlisted")}</strong>
        </div>
      </div>

      {loading && <p className="loading-text">Loading...</p>}
      {error && <p className="form-error">{error}</p>}

      {!loading && !error && (
        <div className="dashboard-layout">
          <div className="dashboard-main">
            {/* JOBS */}
            <div className="dashboard-section">
              <div className="section-title">
                <div>
                  <span className="eyebrow">YOUR POSTINGS</span>
                  <h2>Your Jobs</h2>
                </div>
                <span className="section-count">{jobs.length} Jobs</span>
              </div>

              {jobs.length === 0 && (
                <p className="loading-text">
                  You haven&apos;t posted any job yet.{" "}
                  <Link to="/post-job" style={{ color: "#3856d8", fontWeight: 700 }}>
                    Post your first job
                  </Link>
                </p>
              )}

              <div className="employer-job-list">
                {jobs.map((job) => (
                  <div className="employer-job" key={job._id}>
                    <div className="application-logo">
                      {job.title[0].toUpperCase()}
                    </div>

                    <div className="employer-job-details">
                      <h3>{job.title}</h3>
                      <p>
                        {job.location} · {job.type}
                      </p>
                      <small>
                        {job.applicantCount} applicants · Posted{" "}
                        {formatDate(job.createdAt)}
                      </small>
                    </div>

                    <div className="employer-job-right">
                      <span
                        className={`job-status ${
                          job.status === "active" ? "job-active" : "job-closed"
                        }`}
                      >
                        {job.status === "active" ? "Active" : "Closed"}
                      </span>
                      <button
                        className="review-button"
                        onClick={() => toggleJob(job)}
                      >
                        {job.status === "active" ? "Close" : "Reopen"}
                      </button>
                      <button
                        className="review-button"
                        onClick={() => deleteJob(job)}
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* APPLICANTS */}
            <div className="dashboard-section">
              <div className="section-title">
                <div>
                  <span className="eyebrow">CANDIDATES</span>
                  <h2>Recent Applicants</h2>
                </div>
                <span className="section-count">
                  {applicants.length} Applicants
                </span>
              </div>

              {applicants.length === 0 && (
                <p className="loading-text">No applications received yet.</p>
              )}

              <div className="applicant-list">
                {applicants.map((app) => (
                  <div className="applicant-item" key={app._id}>
                    <div className="applicant-avatar">
                      {app.candidate.name[0].toUpperCase()}
                    </div>

                    <div className="applicant-details">
                      <h3>{app.candidate.name}</h3>
                      <p>Applied for {app.job.title}</p>
                      <small>
                        {app.candidate.email} · {formatDate(app.createdAt)} ·{" "}
                        <a
                          className="resume-link"
                          href={`${API_URL}${app.resume}`}
                          target="_blank"
                          rel="noreferrer"
                        >
                          View resume
                        </a>
                      </small>
                    </div>

                    <span className={`status status-${app.status}`}>
                      {STATUS_LABELS[app.status]}
                    </span>

                    <select
                      className="review-button"
                      value={app.status}
                      onChange={(e) => changeStatus(app, e.target.value)}
                    >
                      <option value="applied">Applied</option>
                      <option value="under-review">Under Review</option>
                      <option value="shortlisted">Shortlisted</option>
                      <option value="rejected">Rejected</option>
                    </select>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <aside className="dashboard-sidebar">
            <div className="profile-card">
              <div className="profile-avatar">{user.name[0].toUpperCase()}</div>
              <h2>{user.name}</h2>
              <p>Employer</p>
            </div>

            <div className="profile-info">
              <h3>Account Information</h3>
              <div>
                <span>Email</span>
                <strong>{user.email}</strong>
              </div>
              <div>
                <span>Account type</span>
                <strong>Employer</strong>
              </div>
              <div>
                <span>Member since</span>
                <strong>{formatDate(user.createdAt)}</strong>
              </div>
            </div>
          </aside>
        </div>
      )}
    </section>
  );
}

export default EmployerDashboard;

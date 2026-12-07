import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../Api";
import { useAuth } from "../context/AuthContext";
import { formatDate, STATUS_LABELS } from "../utils";

function CandidateDashboard() {
  const { user } = useAuth();

  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    api("/applications/my")
      .then(setApplications)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  const count = (status) =>
    applications.filter((a) => a.status === status).length;

  return (
    <section className="dashboard-page">
      <div className="dashboard-header">
        <div>
          <span className="eyebrow">CANDIDATE DASHBOARD</span>
          <h1>Welcome back, {user.name} 👋</h1>
          <p>Manage your profile and track your job applications.</p>
        </div>

        <Link to="/jobs" className="dashboard-action">
          Find More Jobs →
        </Link>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <span>Applications</span>
          <strong>{applications.length}</strong>
        </div>
        <div className="stat-card">
          <span>Under Review</span>
          <strong>{count("under-review")}</strong>
        </div>
        <div className="stat-card">
          <span>Shortlisted</span>
          <strong>{count("shortlisted")}</strong>
        </div>
        <div className="stat-card">
          <span>Rejected</span>
          <strong>{count("rejected")}</strong>
        </div>
      </div>

      <div className="dashboard-layout">
        <div className="dashboard-main">
          <div className="dashboard-section">
            <div className="section-title">
              <div>
                <span className="eyebrow">YOUR ACTIVITY</span>
                <h2>Recent Applications</h2>
              </div>
              <span className="section-count">
                {applications.length} Applications
              </span>
            </div>

            {loading && <p className="loading-text">Loading...</p>}
            {error && <p className="form-error">{error}</p>}

            {!loading && !error && applications.length === 0 && (
              <p className="loading-text">
                You haven&apos;t applied to any job yet.{" "}
                <Link to="/jobs" style={{ color: "#3856d8", fontWeight: 700 }}>
                  Browse jobs
                </Link>
              </p>
            )}

            <div className="application-list">
              {applications.map((app) => (
                <div className="application-item" key={app._id}>
                  <div className="application-logo">
                    {app.job.company[0].toUpperCase()}
                  </div>

                  <div className="application-details">
                    <h3>{app.job.title}</h3>
                    <p>
                      {app.job.company} · {app.job.location}
                    </p>
                    <small>Applied on {formatDate(app.createdAt)}</small>
                  </div>

                  <span className={`status status-${app.status}`}>
                    {STATUS_LABELS[app.status]}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <aside className="dashboard-sidebar">
          <div className="profile-card">
            <div className="profile-avatar">
              {user.name[0].toUpperCase()}
            </div>
            <h2>{user.name}</h2>
            <p>Job Seeker</p>
          </div>

          <div className="profile-info">
            <h3>Profile Information</h3>
            <div>
              <span>Email</span>
              <strong>{user.email}</strong>
            </div>
            <div>
              <span>Account type</span>
              <strong>Candidate</strong>
            </div>
            <div>
              <span>Member since</span>
              <strong>{formatDate(user.createdAt)}</strong>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}

export default CandidateDashboard;

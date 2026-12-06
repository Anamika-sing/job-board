import { Link } from "react-router-dom";

function JobCard({ job }) {
  return (
    <Link to={`/jobs/${job._id}`} className="job-card">
      <div className="company-logo">{job.company?.[0]?.toUpperCase()}</div>

      <div className="job-card-content">
        <span className="job-type">{job.type}</span>
        <h3>{job.title}</h3>
        <p>
          {job.company} · {job.location}
        </p>
        <small>{job.salary}</small>
      </div>
    </Link>
  );
}

export default JobCard;
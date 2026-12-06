import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import JobCard from "../components/JobCard";
import { api } from "../Api";

function Jobs() {
  const [searchParams] = useSearchParams();

  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Hero se aaye values (?keyword=...&location=...) initial value ban jaate hain
  const [search, setSearch] = useState(searchParams.get("keyword") || "");
  const [location, setLocation] = useState(searchParams.get("location") || "");
  const [jobType, setJobType] = useState("All");

  useEffect(() => {
    api("/jobs")
      .then(setJobs)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    setSearch(searchParams.get("keyword") || "");
    setLocation(searchParams.get("location") || "");
  }, [searchParams]);

  const filteredJobs = jobs.filter((job) => {
    const text = search.toLowerCase();

    const matchesSearch =
      job.title.toLowerCase().includes(text) ||
      job.company.toLowerCase().includes(text);

    const matchesLocation = job.location
      .toLowerCase()
      .includes(location.toLowerCase());

    const matchesType = jobType === "All" || job.type === jobType;

    return matchesSearch && matchesLocation && matchesType;
  });

  const clearFilters = () => {
    setSearch("");
    setLocation("");
    setJobType("All");
  };

  return (
    <section className="jobs-page">
      <div className="jobs-header">
        <span className="eyebrow">EXPLORE OPPORTUNITIES</span>
        <h1>Find your next job</h1>
        <p>Search opportunities and find the right role for you.</p>
      </div>

      <div className="jobs-search">
        <div className="search-input">
          <span>🔍</span>
          <input
            type="text"
            placeholder="Job title or company"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="search-input">
          <span>📍</span>
          <input
            type="text"
            placeholder="Location"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
          />
        </div>

        <select value={jobType} onChange={(e) => setJobType(e.target.value)}>
          <option value="All">All Job Types</option>
          <option value="Full-time">Full-time</option>
          <option value="Part-time">Part-time</option>
          <option value="Internship">Internship</option>
          <option value="Contract">Contract</option>
        </select>
      </div>

      {loading && <p className="loading-text">Loading jobs...</p>}
      {error && <p className="form-error">{error}</p>}

      {!loading && !error && (
        <>
          <div className="jobs-result-header">
            <h2>{filteredJobs.length} Jobs Found</h2>

            {(search || location || jobType !== "All") && (
              <button className="clear-filters" onClick={clearFilters}>
                Clear Filters
              </button>
            )}
          </div>

          {filteredJobs.length > 0 ? (
            <div className="job-grid">
              {filteredJobs.map((job) => (
                <JobCard key={job._id} job={job} />
              ))}
            </div>
          ) : (
            <div className="no-jobs">
              <div className="no-jobs-icon">🔎</div>
              <h2>No jobs found</h2>
              <p>Try changing your search or filters.</p>
              <button className="clear-filters" onClick={clearFilters}>
                Clear Filters
              </button>
            </div>
          )}
        </>
      )}
    </section>
  );
}

export default Jobs;
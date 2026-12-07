import { useEffect, useState } from "react";
import Hero from "../components/Hero";
import JobCard from "../components/JobCard";
import { api } from "../Api";

function Home() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    api("/jobs")
      .then((data) => setJobs(data.slice(0, 4)))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <>
      <Hero />

      <section className="featured">
        <div className="section-heading">
          <span>HANDPICKED FOR YOU</span>
          <h2>Featured Jobs</h2>
        </div>

        {loading && <p className="loading-text">Loading jobs...</p>}
        {error && <p className="form-error">{error}</p>}

        {!loading && !error && jobs.length === 0 && (
          <p className="loading-text">
            No jobs posted yet. Employers can post the first one!
          </p>
        )}

        <div className="job-grid">
          {jobs.map((job) => (
            <JobCard key={job._id} job={job} />
          ))}
        </div>
      </section>
    </>
  );
}

export default Home;

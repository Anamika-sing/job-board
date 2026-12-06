import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import heroImg from "../assets/hero.png";

function Hero() {
  const [keyword, setKeyword] = useState("");
  const [location, setLocation] = useState("");
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (keyword.trim()) params.set("keyword", keyword.trim());
    if (location.trim()) params.set("location", location.trim());
    navigate(`/jobs?${params.toString()}`);
  };

  return (
    <section className="hero">
      <div className="hero-inner">
        <div className="hero-content">
          <span className="eyebrow">YOUR NEXT OPPORTUNITY</span>

          <h1>
            Find a job you <span>love.</span>
          </h1>

          <p>
            Discover great companies, explore exciting roles, and take the
            next step in your career.
          </p>

          <form className="search-box" onSubmit={handleSearch}>
            <input
              type="text"
              placeholder="Job title or keyword"
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
            />
            <input
              type="text"
              placeholder="Location"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
            />
            <button type="submit">Search</button>
          </form>

          <div className="hero-cta">
            <Link to="/jobs" className="btn btn-primary">
              Find Jobs
            </Link>
            <Link to="/post-job" className="btn btn-outline">
              Post a Job
            </Link>
          </div>
        </div>

        <div className="hero-image">
          <img src={heroImg} alt="People finding jobs" />
        </div>
      </div>
    </section>
  );
}

export default Hero;
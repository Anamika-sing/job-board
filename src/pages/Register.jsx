import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { api } from "../Api";
import { useAuth } from "../context/AuthContext";

function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "candidate",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (form.password.length < 8) {
      setError("Password must be at least 8 characters");
      return;
    }

    setLoading(true);
    try {
      const data = await api("/auth/register", { method: "POST", body: form });
      login(data); // register ke baad seedha login
      navigate(
        data.user.role === "employer"
          ? "/employer-dashboard"
          : "/candidate-dashboard",
        { replace: true }
      );
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="auth-page">
      <div className="auth-card register-card">
        <div className="auth-header">
          <span className="eyebrow">GET STARTED</span>
          <h1>Create your account</h1>
          <p>Join JobBoard to find jobs or hire great people.</p>
        </div>

        <form onSubmit={handleSubmit}>
          {error && <div className="form-error">{error}</div>}

          <div className="form-group">
            <label>Full name</label>
            <input
              type="text"
              name="name"
              placeholder="Your name"
              value={form.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              name="email"
              placeholder="you@example.com"
              value={form.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              name="password"
              placeholder="At least 8 characters"
              value={form.password}
              onChange={handleChange}
              required
            />
          </div>

          <div>
            <p style={{ fontWeight: 700, fontSize: 14, margin: "0 0 10px" }}>
              I am a
            </p>
            <div className="role-options">
              <label className="role-option">
                <input
                  type="radio"
                  name="role"
                  value="candidate"
                  checked={form.role === "candidate"}
                  onChange={handleChange}
                />
                <span>
                  <strong>Job Seeker</strong>
                  <small>Find and apply to jobs</small>
                </span>
              </label>

              <label className="role-option">
                <input
                  type="radio"
                  name="role"
                  value="employer"
                  checked={form.role === "employer"}
                  onChange={handleChange}
                />
                <span>
                  <strong>Employer</strong>
                  <small>Post jobs and hire candidates</small>
                </span>
              </label>
            </div>
          </div>

          <button className="auth-button" disabled={loading}>
            {loading ? "Creating account..." : "Create Account"}
          </button>
        </form>

        <p className="auth-footer">
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </div>
    </section>
  );
}

export default Register;

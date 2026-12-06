import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const dashboard =
    user?.role === "employer" ? "/employer-dashboard" : "/candidate-dashboard";

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <nav className="navbar">
      <Link to="/" className="logo">
        JobBoard
      </Link>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/jobs">Find Jobs</Link>

        {user ? (
          <>
            <Link to={dashboard}>Dashboard</Link>
            <span className="nav-user">Hi, {user.name.split(" ")[0]}</span>
            <button onClick={handleLogout}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <button onClick={() => navigate("/register")}>Get Started</button>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
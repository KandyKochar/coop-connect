import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  if (!user) return null;

  return (
    <nav className="main-nav">
      <div className="nav-container">
        {/* Adopting the preferred brand title */}
        <Link to="/dashboard" className="nav-brand">
          Co-op Application Tracker
        </Link>

        <div className="nav-menu">
          <NavLink to="/dashboard" className="nav-link">Dashboard</NavLink>
          
          {user.role === "STUDENT" && (
            <>
              <NavLink to="/jobs" className="nav-link">Browse Jobs</NavLink>
              <NavLink to="/applications" className="nav-link">My Applications</NavLink>
            </>
          )}

          {user.role === "EMPLOYER" && (
            <NavLink to="/employer/dashboard" className="nav-link">Employer Panel</NavLink>
          )}

          {user.role === "ADMIN" && (
            <NavLink to="/admin" className="nav-link">Admin Dashboard</NavLink>
          )}
        </div>

        {/* Adopting the "Welcome, Name (ROLE)" and btn-secondary style */}
        <div className="user-info">
          <div className="user-text">
            <span>Welcome, {user.name} </span>
            <span className="user-role">({user.role})</span>
          </div>
          <button onClick={handleLogout} className="btn-secondary logout-btn">
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
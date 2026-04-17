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

  const containerOverride = {
    display: 'flex',
    alignItems: 'center',
    width: '100%',
    maxWidth: '100%', 
    margin: '0',     
    padding: '0 40px', 
    boxSizing: 'border-box'
  };

  const sideColumn = {
    flex: '1', 
    display: 'flex',
    alignItems: 'center'
  };

  const centerColumn = {
    flex: '0 1 auto', 
    display: 'flex',
    gap: '20px',
    justifyContent: 'center'
  };

  return (
    <nav className="main-nav">
      <div className="nav-container" style={containerOverride}>
        
        {/* Left Side: Logo */}
        <div style={sideColumn}>
          <Link to="/dashboard" className="nav-brand">
            Co-op Application Tracker
          </Link>
        </div>

        {/* Middle: Centered Menu */}
        <div className="nav-menu" style={centerColumn}>
          <NavLink to="/dashboard" className="nav-link">Dashboard</NavLink>
          
          {user.role === "STUDENT" && (
            <>
              <NavLink to="/jobs" className="nav-link">Browse Jobs</NavLink>
              <NavLink to="/applications" className="nav-link">My Applications</NavLink>
              <NavLink to="/documents" className="nav-link">My Documents</NavLink>
              <NavLink to="/profile" className="nav-link">Profile</NavLink>
            </>
          )}

          {user.role === "EMPLOYER" && (
            <NavLink to="/employer/dashboard" className="nav-link">Employer Panel</NavLink>
          )}

          {user.role === "ADMIN" && (
            <NavLink to="/admin" className="nav-link">Admin Dashboard</NavLink>
          )}
        </div>

        {/* Right Side: Welcome & Logout */}
        <div style={{ ...sideColumn, justifyContent: 'flex-end' }}>
          <div className="user-profile" style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
            <div className="user-text" style={{ color: '#fff', whiteSpace: 'nowrap' }}>
              <span>Welcome, <strong>{user.name}</strong> </span>
              <span style={{ fontSize: '0.8em', opacity: 0.8 }}>({user.role})</span>
            </div>
            <button onClick={handleLogout} className="btn-light">
              Logout
            </button>
          </div>
        </div>

      </div>
    </nav>
  );
};

export default Navbar;
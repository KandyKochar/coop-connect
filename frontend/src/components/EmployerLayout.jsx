import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const EmployerLayout = ({ title, subtitle, actions, children }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="employer-shell">
      <aside className="employer-sidebar">
        <div className="employer-brand">
          <span className="auth-kicker">Employer Portal</span>
          <h1>Co-op Tracker</h1>
          <p>Publish roles, review candidates, and track hiring activity.</p>
        </div>

        <nav className="employer-nav">
          <NavLink to="/employer/dashboard" className="employer-nav-link" end>
            Overview
          </NavLink>
          <NavLink to="/employer/jobs/create" className="employer-nav-link">
            Create Job
          </NavLink>
          <NavLink to="/employer/jobs" className="employer-nav-link" end>
            Manage Jobs
          </NavLink>
          <NavLink to="/profile" className="employer-nav-link">
            Company Profile
          </NavLink>
        </nav>

        <div className="employer-sidebar-footer">
          <div className="employer-user-card">
            <strong>{user?.name}</strong>
            <span className="user-role">Employer</span>
          </div>
          <button onClick={handleLogout} className="btn-secondary">Logout</button>
        </div>
      </aside>

      <main className="employer-main">
        <header className="employer-page-header">
          <div>
            <h2>{title}</h2>
            {subtitle && <p>{subtitle}</p>}
          </div>
          {actions && <div className="page-header-actions">{actions}</div>}
        </header>

        <div className="employer-content">
          {children} 
        </div>
      </main>
    </div>
  );
};

export default EmployerLayout;
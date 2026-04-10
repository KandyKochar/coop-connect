import { useAuth } from '../context/AuthContext';
import { Navigate, useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  if (user?.role === 'EMPLOYER') {
    return <Navigate to="/employer/dashboard" replace />;
  }

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  // Determine the label for the applications button based on role
  const getApplicationsLabel = () => {
    if (user?.role === 'EMPLOYER') return 'Manage Applications';
    if (user?.role === 'ADMIN') return 'System Applications';
    return 'My Applications'; // Default for Students
  };

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <h1>Co-op Application Tracker</h1>
        <div className="user-info">
          <span>Welcome, {user?.name}</span>
          <span className="user-role">({user?.role})</span>
          <button onClick={handleLogout} className="btn-secondary">
            Logout
          </button>
        </div>
      </header>

      <div className="dashboard-content">
        <nav className="dashboard-nav">
          <button onClick={() => navigate('/jobs')} className="nav-btn">
            Job Postings
          </button>
          
          {/* Dynamic label based on user role  */}
          <button onClick={() => navigate('/applications')} className="nav-btn">
            {getApplicationsLabel()}
          </button>

          {/* Role-restricted button for Employers  */}
          {user?.role === 'EMPLOYER' && (
            <button onClick={() => navigate('/jobs/create')} className="nav-btn">
              Post a Job
            </button>
          )}
        </nav>

        <div className="dashboard-main">
          <h2>Dashboard</h2>
          <div className="stats-grid">
            <div className="stat-card">
              <h3>{user?.role === 'STUDENT' ? 'Student Portal' : 'Portal Overview'}</h3>
              <p>
                {user?.role === 'STUDENT'
                  ? 'Browse active jobs, apply to positions, and track your application progress.'
                  : 'Manage your account activity here.'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

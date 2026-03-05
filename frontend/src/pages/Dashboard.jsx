import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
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
          <button onClick={() => navigate('/applications')} className="nav-btn">
            My Applications
          </button>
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
              <h3>Quick Stats</h3>
              <p>View your activity summary here</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;


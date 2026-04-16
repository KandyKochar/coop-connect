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
      <div className="dashboard-content">
        <div className="dashboard-main">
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

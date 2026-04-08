import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import applicationService from '../services/applicationService';
import { useAuth } from '../context/AuthContext';

const Applications = () => {
  const [applications, setApplications] = useState([]);
  const [selectedHistory, setSelectedHistory] = useState([]);
  const [historyError, setHistoryError] = useState('');
  const [loading, setLoading] = useState(true);
  const [historyLoading, setHistoryLoading] = useState(false);
  const [error, setError] = useState('');
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    fetchApplications();
  }, []);

  const fetchApplications = async () => {
    try {
      const data = await applicationService.getAllApplications();
      setApplications(data);
    } catch (err) {
      setError(err.message || 'Failed to fetch applications');
    } finally {
      setLoading(false);
    }
  };

  const viewHistory = async (applicationId) => {
    setHistoryLoading(true);
    setHistoryError('');
    setSelectedHistory([]);

    try {
      const history = await applicationService.getApplicationHistory(applicationId);
      setSelectedHistory(history);
    } catch (err) {
      setHistoryError(err.message || 'Failed to fetch history');
    } finally {
      setHistoryLoading(false);
    }
  };

  const getStatusClass = (status) => `status ${status.toLowerCase()}`;

  if (loading) return <div className="loading">Loading applications...</div>;
  if (error) return <div className="error-message">{error}</div>;

  return (
    <div className="applications-container">
      <header className="page-header">
        <h1>{user?.role === 'STUDENT' ? 'My Applications' : 'Applications'}</h1>
        <button onClick={() => navigate('/dashboard')} className="btn-secondary">
          Back to Dashboard
        </button>
      </header>

      <div className="applications-list">
        {applications.length === 0 ? (
          <p>No applications found.</p>
        ) : (
          <table className="applications-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Job Title</th>
                {user?.role !== 'STUDENT' && <th>Student</th>}
                <th>Status</th>
                <th>Applied On</th>
                <th>History</th>
              </tr>
            </thead>
            <tbody>
              {applications.map((app) => (
                <tr key={app._id}>
                  <td>{app._id.slice(-6)}</td>
                  <td>{app.job_id?.title || 'N/A'}</td>
                  {user?.role !== 'STUDENT' && (
                    <td>{app.student_id?.name || app.student_id?.email || 'N/A'}</td>
                  )}
                  <td>
                    <span className={getStatusClass(app.status)}>
                      {app.status}
                    </span>
                  </td>
                  <td>{new Date(app.applied_at).toLocaleDateString()}</td>
                  <td>
                    <button
                      onClick={() => viewHistory(app._id)}
                      className="btn-secondary"
                    >
                      View History
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      <div style={{ marginTop: '30px' }}>
        <h2>Application Status History</h2>

        {historyLoading && <p>Loading history...</p>}
        {historyError && <div className="error-message">{historyError}</div>}

        {!historyLoading && selectedHistory.length > 0 && (
          <table className="applications-table">
            <thead>
              <tr>
                <th>Previous Status</th>
                <th>New Status</th>
                <th>Changed At</th>
              </tr>
            </thead>
            <tbody>
              {selectedHistory.map((item) => (
                <tr key={item._id}>
                  <td>{item.previous_status || 'None'}</td>
                  <td>{item.new_status}</td>
                  <td>{new Date(item.changed_at).toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        {!historyLoading && selectedHistory.length === 0 && !historyError && (
          <p>Select an application to view its history.</p>
        )}
      </div>
    </div>
  );
};

export default Applications;
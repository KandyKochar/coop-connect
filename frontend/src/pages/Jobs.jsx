import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import jobService from '../services/jobService';
import { useAuth } from '../context/AuthContext';

const Jobs = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    try {
      const data = await jobService.getAllJobs();
      setJobs(data);
    } catch (err) {
      setError(err.message || 'Failed to fetch jobs');
    } finally {
      setLoading(false);
    }
  };

  const handleApply = (jobId) => {
    navigate(`/jobs/${jobId}/apply`);
  };

  if (loading) return <div className="loading">Loading jobs...</div>;
  if (error) return <div className="error-message">{error}</div>;

  return (
    <div className="jobs-container">
      <header className="page-header">
        <h1>Job Postings</h1>
        <button onClick={() => navigate('/dashboard')} className="btn-secondary">
          Back to Dashboard
        </button>
      </header>

      <div className="jobs-list">
        {jobs.length === 0 ? (
          <p>No job postings available at the moment.</p>
        ) : (
          jobs.map((job) => (
            <div key={job.job_id} className="job-card">
              <h3>{job.title}</h3>
              <p className="job-type">{job.job_type}</p>
              <p className="job-description">{job.description}</p>
              <div className="job-details">
                <span>Positions: {job.positions_available}</span>
                <span>Deadline: {new Date(job.deadline).toLocaleDateString()}</span>
                <span className={`status ${job.status.toLowerCase()}`}>
                  {job.status}
                </span>
              </div>
              <div className="job-requirements">
                <strong>Requirements:</strong>
                <ul>
                  {job.requirements.map((req, index) => (
                    <li key={index}>{req}</li>
                  ))}
                </ul>
              </div>
              {user?.role === 'STUDENT' && job.status === 'ACTIVE' && (
                <button
                  onClick={() => handleApply(job.job_id)}
                  className="btn-primary"
                >
                  Apply Now
                </button>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Jobs;


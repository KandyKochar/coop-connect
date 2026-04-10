import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import EmployerLayout from '../components/EmployerLayout';
import jobService from '../services/jobService';

const nextStatuses = {
  DRAFT: 'ACTIVE',
  ACTIVE: 'CLOSED',
  CLOSED: 'ARCHIVED',
};

const ManageJobs = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [updatingJobId, setUpdatingJobId] = useState('');

  const loadJobs = async () => {
    try {
      const data = await jobService.getAllJobs();
      setJobs(data);
    } catch (err) {
      setError(err.message || 'Failed to load employer jobs');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadJobs();
  }, []);

  const handleStatusAdvance = async (jobId, nextStatus) => {
    setError('');
    setUpdatingJobId(jobId);

    try {
      const updatedJob = await jobService.updateJobStatus(jobId, nextStatus);
      setJobs((currentJobs) =>
        currentJobs.map((job) => (job._id === jobId ? updatedJob : job))
      );
    } catch (err) {
      setError(err.message || 'Failed to update job status');
    } finally {
      setUpdatingJobId('');
    }
  };

  return (
    <EmployerLayout
      title="Manage Jobs"
      subtitle="Review your postings, keep statuses current, and jump into each applicant list."
      actions={
        <Link to="/employer/jobs/create" className="btn-primary btn-inline">
          New Posting
        </Link>
      }
    >
      {error && <div className="error-message">{error}</div>}

      {loading ? (
        <div className="loading">Loading jobs...</div>
      ) : jobs.length === 0 ? (
        <div className="panel-card">
          <p className="empty-state">
            You do not have any job postings yet. Create one to start hiring students.
          </p>
        </div>
      ) : (
        <div className="jobs-list">
          {jobs.map((job) => (
            <article key={job._id} className="job-card employer-job-card">
              <div className="job-card-top">
                <div>
                  <h3>{job.title}</h3>
                  <p className="job-description">{job.description}</p>
                </div>
                <span className={`status ${job.status.toLowerCase()}`}>{job.status}</span>
              </div>

              <div className="job-details">
                <span>Deadline: {new Date(job.deadline).toLocaleDateString()}</span>
                <span>Requirements: {(job.requirements || []).length}</span>
                <span>Created: {new Date(job.createdAt).toLocaleDateString()}</span>
              </div>

              {(job.requirements || []).length > 0 && (
                <div className="job-requirements">
                  <strong>Requirements</strong>
                  <ul>
                    {job.requirements.map((requirement, index) => (
                      <li key={`${job._id}-${index}`}>{requirement}</li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="job-actions">
                <Link to={`/employer/jobs/${job._id}/edit`} className="btn-secondary">
                  Edit
                </Link>
                <Link to={`/employer/jobs/${job._id}/applicants`} className="btn-secondary">
                  View Applicants
                </Link>
                {nextStatuses[job.status] && (
                  <button
                    type="button"
                    className="btn-primary btn-inline"
                    disabled={updatingJobId === job._id}
                    onClick={() => handleStatusAdvance(job._id, nextStatuses[job.status])}
                  >
                    {updatingJobId === job._id
                      ? 'Updating...'
                      : `Mark as ${nextStatuses[job.status]}`}
                  </button>
                )}
              </div>
            </article>
          ))}
        </div>
      )}
    </EmployerLayout>
  );
};

export default ManageJobs;

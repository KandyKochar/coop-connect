import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import EmployerLayout from '../components/EmployerLayout';
import applicationService from '../services/applicationService';
import jobService from '../services/jobService';
import { getApplications } from "../api/api";

const statusOptions = {
  SUBMITTED: ['SHORTLISTED', 'REJECTED'],
  SHORTLISTED: ['INTERVIEW', 'REJECTED'],
  INTERVIEW: ['OFFER', 'REJECTED'],
  OFFER: ['ACCEPTED', 'REJECTED'],
  ACCEPTED: [],
  REJECTED: [],
};

const Applicants = () => {
  const { jobId } = useParams();
  const [job, setJob] = useState(null);
  const [applications, setApplications] = useState([]);
  const [selectedHistory, setSelectedHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [historyLoading, setHistoryLoading] = useState(false);
  const [error, setError] = useState('');
  const [updatingApplicationId, setUpdatingApplicationId] = useState('');

  useEffect(() => {
    const loadApplicants = async () => {
      try {
        const [jobData, applicationData] = await Promise.all([
          jobService.getJobById(jobId),
          applicationService.getAllApplications({ jobId }),
        ]);

        setJob(jobData);
        setApplications(applicationData);
      } catch (err) {
        setError(err.message || 'Failed to load applicants');
      } finally {
        setLoading(false);
      }
    };

    loadApplicants();
  }, [jobId]);

  const applicationCounts = useMemo(() => {
    return applications.reduce((counts, application) => {
      counts[application.status] = (counts[application.status] || 0) + 1;
      return counts;
    }, {});
  }, [applications]);

  const handleStatusChange = async (applicationId, nextStatus) => {
    setError('');
    setUpdatingApplicationId(applicationId);

    try {
      const updatedApplication = await applicationService.updateApplicationStatus(applicationId, {
        status: nextStatus,
      });

      setApplications((currentApplications) =>
        currentApplications.map((application) =>
          application._id === applicationId
            ? { ...application, status: updatedApplication.status }
            : application
        )
      );
    } catch (err) {
      setError(err.message || 'Failed to update application status');
    } finally {
      setUpdatingApplicationId('');
    }
  };

  const viewHistory = async (applicationId) => {
    setHistoryLoading(true);

    try {
      const history = await applicationService.getApplicationHistory(applicationId);
      setSelectedHistory(history);
    } catch (err) {
      setError(err.message || 'Failed to load application history');
    } finally {
      setHistoryLoading(false);
    }
  };

  return (
    <EmployerLayout
      title={job ? `Applicants for ${job.title}` : 'Applicants'}
      subtitle="Review candidates for this posting and move them through the hiring pipeline."
      actions={
        <Link to="/employer/jobs" className="btn-secondary">
          Back to Jobs
        </Link>
      }
    >
      {error && <div className="error-message">{error}</div>}

      {loading ? (
        <div className="loading">Loading applicants...</div>
      ) : (
        <>
          <section className="stats-grid employer-stats-grid">
            <article className="stat-card">
              <span className="stat-label">Total Applicants</span>
              <h3>{applications.length}</h3>
              <p>Students who applied for this posting.</p>
            </article>
            <article className="stat-card">
              <span className="stat-label">Shortlisted</span>
              <h3>{applicationCounts.SHORTLISTED || 0}</h3>
              <p>Candidates moved past the first screening step.</p>
            </article>
            <article className="stat-card">
              <span className="stat-label">Interview</span>
              <h3>{applicationCounts.INTERVIEW || 0}</h3>
              <p>Applicants currently in interview stage.</p>
            </article>
            <article className="stat-card">
              <span className="stat-label">Offers</span>
              <h3>{applicationCounts.OFFER || 0}</h3>
              <p>Offer-stage applications for this role.</p>
            </article>
          </section>

          <section className="panel-card">
            <div className="panel-card-header">
              <h3>Applicant List</h3>
            </div>

            {applications.length === 0 ? (
              <p className="empty-state">
                No students have applied for this job posting yet.
              </p>
            ) : (
              <div className="table-wrap">
                <table className="applications-table">
                  <thead>
                    <tr>
                      <th>Applicant</th>
                      <th>Email</th>
                      <th>Status</th>
                      <th>Applied On</th>
                      <th>Next Step</th>
                      <th>History</th>
                    </tr>
                  </thead>
                  <tbody>
                    {applications.map((application) => (
                      <tr key={application._id}>
                        <td>{application.student_id?.name || 'Student'}</td>
                        <td>{application.student_id?.email || 'Unavailable'}</td>
                        <td>
                          <span className={`status ${application.status.toLowerCase()}`}>
                            {application.status}
                          </span>
                        </td>
                        <td>{new Date(application.applied_at).toLocaleDateString()}</td>
                        <td>
                          {statusOptions[application.status]?.length > 0 ? (
                            <select
                              value=""
                              onChange={(event) => {
                                if (event.target.value) {
                                  handleStatusChange(application._id, event.target.value);
                                  event.target.value = '';
                                }
                              }}
                              disabled={updatingApplicationId === application._id}
                            >
                              <option value="">Update status</option>
                              {statusOptions[application.status].map((status) => (
                                <option key={`${application._id}-${status}`} value={status}>
                                  {status}
                                </option>
                              ))}
                            </select>
                          ) : (
                            <span className="muted-text">Final status</span>
                          )}
                        </td>
                        <td>
                          <button
                            type="button"
                            className="btn-link"
                            onClick={() => viewHistory(application._id)}
                          >
                            View History
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>

          <section className="panel-card">
            <div className="panel-card-header">
              <h3>Status History</h3>
            </div>
            {historyLoading ? (
              <p>Loading history...</p>
            ) : selectedHistory.length === 0 ? (
              <p className="empty-state">Select an applicant history entry to review status changes.</p>
            ) : (
              <div className="table-wrap">
                <table className="applications-table">
                  <thead>
                    <tr>
                      <th>Previous Status</th>
                      <th>New Status</th>
                      <th>Changed At</th>
                    </tr>
                  </thead>
                  <tbody>
                    {selectedHistory.map((historyItem) => (
                      <tr key={historyItem._id}>
                        <td>{historyItem.previous_status || 'Initial submission'}</td>
                        <td>{historyItem.new_status}</td>
                        <td>{new Date(historyItem.changed_at).toLocaleString()}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        </>
      )}
    </EmployerLayout>
  );
};

export default Applicants;

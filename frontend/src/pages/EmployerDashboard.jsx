import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import EmployerLayout from '../components/EmployerLayout';
import jobService from '../services/jobService';
import applicationService from '../services/applicationService';

const EmployerDashboard = () => {
  const [jobs, setJobs] = useState([]);
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadDashboard = async () => {
      try {
        const [jobData, applicationData] = await Promise.all([
          jobService.getAllJobs(),
          applicationService.getAllApplications(),
        ]);

        setJobs(jobData);
        setApplications(applicationData);
      } catch (err) {
        setError(err.message || 'Failed to load employer dashboard');
      } finally {
        setLoading(false);
      }
    };

    loadDashboard();
  }, []);

  const activeJobs = jobs.filter((job) => job.status === 'ACTIVE').length;
  const draftJobs = jobs.filter((job) => job.status === 'DRAFT').length;
  const totalApplicants = applications.length;
  const shortlistedApplicants = applications.filter(
    (application) => application.status === 'SHORTLISTED' || application.status === 'INTERVIEW'
  ).length;

  return (
    <EmployerLayout
      title="Employer Dashboard"
      subtitle="Track your postings, applicant volume, and the next hiring actions from one place."
      actions={
        <Link to="/employer/jobs/create" className="btn-primary btn-inline">
          Create New Job
        </Link>
      }
    >
      {loading && <div className="loading">Loading employer dashboard...</div>}
      {!loading && error && <div className="error-message">{error}</div>}

      {!loading && !error && (
        <>
          <section className="stats-grid employer-stats-grid">
            <article className="stat-card stat-card-accent">
              <span className="stat-label">Total Jobs</span>
              <h3>{jobs.length}</h3>
              <p>Your published and draft job postings.</p>
            </article>
            <article className="stat-card">
              <span className="stat-label">Active Jobs</span>
              <h3>{activeJobs}</h3>
              <p>Postings currently visible to students.</p>
            </article>
            <article className="stat-card">
              <span className="stat-label">Draft Jobs</span>
              <h3>{draftJobs}</h3>
              <p>Roles that still need review before going live.</p>
            </article>
            <article className="stat-card">
              <span className="stat-label">Applicants</span>
              <h3>{totalApplicants}</h3>
              <p>{shortlistedApplicants} are shortlisted or in interview stage.</p>
            </article>
          </section>

          <section className="content-grid">
            <div className="panel-card">
              <div className="panel-card-header">
                <h3>Recent Job Postings</h3>
                <Link to="/employer/jobs" className="btn-link">
                  Manage all jobs
                </Link>
              </div>
              {jobs.length === 0 ? (
                <p className="empty-state">
                  No jobs yet. Create your first posting to start receiving applications.
                </p>
              ) : (
                <div className="compact-list">
                  {jobs.slice(0, 5).map((job) => (
                    <div key={job._id} className="compact-list-item">
                      <div>
                        <strong>{job.title}</strong>
                        <p>Deadline: {new Date(job.deadline).toLocaleDateString()}</p>
                      </div>
                      <span className={`status ${job.status.toLowerCase()}`}>{job.status}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="panel-card">
              <div className="panel-card-header">
                <h3>Hiring Activity</h3>
              </div>
              {applications.length === 0 ? (
                <p className="empty-state">
                  Applicants will appear here once students begin applying to your postings.
                </p>
              ) : (
                <div className="compact-list">
                  {applications.slice(0, 5).map((application) => (
                    <div key={application._id} className="compact-list-item">
                      <div>
                        <strong>{application.job_id?.title || 'Job Posting'}</strong>
                        <p>{application.student_id?.name || application.student_id?.email || 'Student'}</p>
                      </div>
                      <span className={`status ${application.status.toLowerCase()}`}>
                        {application.status}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </section>
        </>
      )}
    </EmployerLayout>
  );
};

export default EmployerDashboard;

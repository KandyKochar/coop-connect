import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import jobService from '../services/jobService';
import applicationService from '../services/applicationService';

const ApplyJob = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const [job, setJob] = useState(null);
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    useEffect(() => {
        fetchJob();
    }, []);

    const fetchJob = async () => {
        try {
            const jobs = await jobService.getAllJobs();
            const selectedJob = jobs.find((job) => String(job._id) === String(id));

            if (!selectedJob) {
            setError('Job not found');
            } else {
            setJob(selectedJob);
            }
        } catch (err) {
            setError(err.message || 'Failed to load job details');
        } finally {
            setLoading(false);
        }
    };

    const handleApply = async () => {
        setSubmitting(true);
        setError('');
        setSuccess('');

        try {
            console.log('Submitting job id:', job._id);

            await applicationService.createApplication({ job_id: job._id });

            setSuccess('Application submitted successfully');

            setTimeout(() => {
                navigate('/applications');
            }, 1000);
        } catch (err) {
            console.error(err.response?.data || err);

            setError(
                err.response?.data?.message ||
                err.message ||
                'Failed to submit application'
            );
        } finally {
            setSubmitting(false);
        }
    };

    if (loading) return <div className="loading">Loading job details...</div>;
    if (error && !job) return <div className="error-message">{error}</div>;

    return (
        <div className="jobs-container">
        <header className="page-header">
            <h1>Apply to Job</h1>
            <button onClick={() => navigate('/jobs')} className="btn-secondary">
            Back to Jobs
            </button>
        </header>

        {job && (
            <div className="job-card">
            <h2>{job.title}</h2>
            <p className="job-description">{job.description}</p>

            <div className="job-details">
                <span>Deadline: {new Date(job.deadline).toLocaleDateString()}</span>
                <span className={`status ${job.status.toLowerCase()}`}>{job.status}</span>
            </div>

            <div className="job-requirements">
                <strong>Requirements:</strong>
                <ul>
                {job.requirements?.map((req, index) => (
                    <li key={index}>{req}</li>
                ))}
                </ul>
            </div>

            {error && <div className="error-message">{error}</div>}
            {success && <div className="success-message">{success}</div>}

            <button
                onClick={handleApply}
                className="btn-primary"
                disabled={submitting || job.status !== 'ACTIVE'}
            >
                {submitting ? 'Applying...' : 'Confirm Application'}
            </button>
            </div>
        )}
        </div>
    );
};

export default ApplyJob;
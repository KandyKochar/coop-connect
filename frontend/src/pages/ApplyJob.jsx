import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import jobService from '../services/jobService';
import applicationService from '../services/applicationService';
import documentService from '../services/documentService';

const ApplyJob = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const [job, setJob] = useState(null);
    const [documents, setDocuments] = useState([]);
    const [selectedResume, setSelectedResume] = useState('');
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    const containerStyle = {
        padding: '40px',
        boxSizing: 'border-box',
        width: '100%'
    };

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const [jobs, userDocs] = await Promise.all([
                jobService.getAllJobs(),
                documentService.getMyDocuments()
            ]);

            const selectedJob = jobs.find((job) => String(job._id) === String(id));

            if (!selectedJob) {
                setError('Job not found');
            } else {
                setJob(selectedJob);
            }
            setDocuments(userDocs);
        } catch (err) {
            setError(err.message || 'Failed to load details');
        } finally {
            setLoading(false);
        }
    };

    const handleApply = async () => {
        if (!selectedResume) {
            return setError('Please select a resume to submit with your application.');
        }

        setSubmitting(true);
        setError('');
        setSuccess('');

        try {
            await applicationService.createApplication({
                jobId: job._id,
                resumeId: selectedResume
            });
            setSuccess('Application submitted successfully!');
            setTimeout(() => navigate('/applications'), 2000);
        } catch (err) {
            setError(err.message || 'Failed to submit application');
        } finally {
            setSubmitting(false);
        }
    };

    if (loading) return <div className="loading" style={{ padding: '40px' }}>Loading...</div>;

    return (
        <div style={containerStyle}>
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

                    <div className="job-details" style={{ marginBottom: '20px' }}>
                        <span><strong>Deadline:</strong> {new Date(job.deadline).toLocaleDateString()}</span>
                        <span className={`status ${job.status.toLowerCase()}`}>{job.status}</span>
                    </div>

                    <div className="job-requirements" style={{ marginBottom: '30px' }}>
                        <strong>Requirements:</strong>
                        <ul>
                            {job.requirements?.map((req, index) => (
                                <li key={index}>{req}</li>
                            ))}
                        </ul>
                    </div>

                    {/* Resume Selection Section */}
                    <div className="profile-card" style={{ backgroundColor: '#f9f9f9', border: '1px solid #eee' }}>
                        <h3>Attach Your Resume</h3>
                        {documents.length === 0 ? (
                            <div className="error-message" style={{ marginTop: '10px' }}>
                                You haven't uploaded any resumes yet. 
                                <button 
                                    onClick={() => navigate('/documents')} 
                                    className="btn-secondary" 
                                    style={{ marginLeft: '10px', fontSize: '0.8em' }}
                                >
                                    Upload Now
                                </button>
                            </div>
                        ) : (
                            <div className="form-group" style={{ marginTop: '15px' }}>
                                <label>Select a document from your locker:</label>
                                <select 
                                    value={selectedResume} 
                                    onChange={(e) => setSelectedResume(e.target.value)}
                                    className="form-control"
                                    style={{ width: '100%', padding: '10px', borderRadius: '4px' }}
                                >
                                    <option value="">-- Choose a Resume --</option>
                                    {documents.map(doc => (
                                        <option key={doc._id} value={doc._id}>
                                            {doc.fileName} (Uploaded: {new Date(doc.uploadedAt).toLocaleDateString()})
                                        </option>
                                    ))}
                                </select>
                            </div>
                        )}
                    </div>

                    {error && <div className="error-message" style={{ marginTop: '20px' }}>{error}</div>}
                    {success && <div className="success-message" style={{ marginTop: '20px' }}>{success}</div>}

                    <button
                        onClick={handleApply}
                        className="btn-primary"
                        style={{ marginTop: '30px', width: '100%' }}
                        disabled={submitting || job.status !== 'ACTIVE' || documents.length === 0}
                    >
                        {submitting ? 'Submitting...' : 'Confirm Application'}
                    </button>
                </div>
            )}
        </div>
    );
};

export default ApplyJob;
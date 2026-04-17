import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import EmployerLayout from '../components/EmployerLayout';
import applicationService from '../services/applicationService';
import jobService from '../services/jobService';
import profileService from '../services/profileService';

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

  // Modal States
  const [showModal, setShowModal] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [modalLoading, setModalLoading] = useState(false);

  const API_URL = (import.meta.env.VITE_API_URL || "http://localhost:3000/api").replace('/api', '');

  useEffect(() => {
    loadApplicants();
  }, [jobId]);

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

  // helper function to fetch specific student profile
  const openStudentProfile = async (userId) => {
    setModalLoading(true);
    setShowModal(true);
    try {
      const profile = await profileService.getStudentProfile(userId);
      setSelectedStudent(profile);
    } catch (err) {
      setError('Could not load student profile details.');
    } finally {
      setModalLoading(false);
    }
  };

  const handleStatusChange = async (applicationId, newStatus) => {
    setUpdatingApplicationId(applicationId);
    try {
      await applicationService.updateApplicationStatus(applicationId, { status: newStatus });
      await loadApplicants();
    } catch (err) {
      setError(err.message || 'Failed to update status');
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
      setError('Failed to load history');
    } finally {
      setHistoryLoading(false);
    }
  };

  if (loading) return <EmployerLayout title="Loading..."><div className="loading">Fetching candidates...</div></EmployerLayout>;

  return (
    <EmployerLayout 
      title={`Applicants for ${job?.title}`} 
      subtitle={`${applications.length} total candidates have applied.`}
      actions={<Link to="/employer/jobs" className="btn-secondary">Back to Jobs</Link>}
    >
      <div style={{ padding: '0 40px 40px 40px' }}>
        {error && <div className="error-message">{error}</div>}

        <section className="panel-card" style={{ marginBottom: '30px' }}>
          <div className="table-wrap">
            <table className="applications-table">
              <thead>
                <tr>
                  <th>Candidate</th>
                  <th>Contact Email</th>
                  <th>Resume</th>
                  <th>Current Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {applications.length === 0 ? (
                  <tr><td colSpan="5" style={{ textAlign: 'center', padding: '20px' }}>No one has applied for this role yet.</td></tr>
                ) : applications.map((app) => (
                  <tr key={app._id}>
                    <td>
                      <button 
                        onClick={() => openStudentProfile(app.student_id?._id)}
                        className="link-button"
                        style={{ 
                          background: 'none', border: 'none', color: '#3498db', 
                          cursor: 'pointer', fontWeight: 'bold', padding: 0,
                          textAlign: 'left', fontSize: '1em'
                        }}
                      >
                        {app.student_id?.name || 'Unknown Student'}
                      </button>
                    </td>
                    <td>{app.student_id?.email}</td>
                    
                    <td>
                      {app.resume_id ? (
                        <a 
                          href={`${API_URL}/${app.resume_id.filePath}`} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="status submitted" 
                          style={{ textDecoration: 'none', cursor: 'pointer', fontSize: '0.85em' }}
                        >
                          View Resume
                        </a>
                      ) : (
                        <span className="muted-text">No File</span>
                      )}
                    </td>

                    <td><span className={`status ${app.status.toLowerCase()}`}>{app.status}</span></td>
                    <td>
                      <div style={{ display: 'flex', gap: '10px' }}>
                        <select 
                          onChange={(e) => handleStatusChange(app._id, e.target.value)}
                          disabled={updatingApplicationId === app._id || statusOptions[app.status].length === 0}
                          value={app.status}
                          className="form-control"
                          style={{ fontSize: '0.85em', padding: '5px' }}
                        >
                          <option value={app.status} disabled>Change Status...</option>
                          {statusOptions[app.status].map(opt => (
                            <option key={opt} value={opt}>{opt}</option>
                          ))}
                        </select>
                        <button onClick={() => viewHistory(app._id)} className="btn-secondary" style={{ padding: '5px 10px', fontSize: '0.85em' }}>
                          History
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Status History Table */}
        {selectedHistory.length > 0 && (
          <section className="panel-card">
            <h3>Lifecycle History</h3>
            <table className="applications-table">
              <thead>
                <tr>
                  <th>Previous</th>
                  <th>New Status</th>
                  <th>Timestamp</th>
                </tr>
              </thead>
              <tbody>
                {selectedHistory.map(h => (
                  <tr key={h._id}>
                    <td>{h.previous_status || 'Initial Submission'}</td>
                    <td><span className={`status ${h.new_status.toLowerCase()}`}>{h.new_status}</span></td>
                    <td>{new Date(h.changed_at).toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        )}

        {/* Profile Preview Modal */}
        {showModal && (
          <div style={{ 
            position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', 
            backgroundColor: 'rgba(0,0,0,0.6)', display: 'flex', 
            justifyContent: 'center', alignItems: 'center', zIndex: 2000 
          }}>
            <div style={{ 
              backgroundColor: 'white', padding: '30px', borderRadius: '8px', 
              maxWidth: '500px', width: '90%', boxShadow: '0 10px 25px rgba(0,0,0,0.3)' 
            }}>
              {modalLoading ? (
                <div style={{ textAlign: 'center', padding: '20px' }}>Loading Student Details...</div>
              ) : (
                <>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                    <h2 style={{ margin: 0, color: '#2c3e50' }}>{selectedStudent?.fullName}</h2>
                    <span className="status active" style={{ fontSize: '0.8em' }}>Student Profile</span>
                  </div>
                  
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', marginBottom: '20px' }}>
                    <div>
                      <label style={{ fontSize: '0.8em', color: '#7f8c8d', display: 'block' }}>Program</label>
                      <strong>{selectedStudent?.program || 'N/A'}</strong>
                    </div>
                    <div>
                      <label style={{ fontSize: '0.8em', color: '#7f8c8d', display: 'block' }}>GPA</label>
                      <strong style={{ color: '#27ae60' }}>{selectedStudent?.GPA || 'N/A'}</strong>
                    </div>
                  </div>

                  <div style={{ marginBottom: '20px' }}>
                    <label style={{ fontSize: '0.8em', color: '#7f8c8d', display: 'block', marginBottom: '5px' }}>Skills</label>
                    <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                      {selectedStudent?.skills && selectedStudent.skills.length > 0 ? (
                        selectedStudent.skills.map(skill => (
                          <span key={skill} style={{ backgroundColor: '#ecf0f1', padding: '4px 10px', borderRadius: '15px', fontSize: '0.85em', color: '#2c3e50' }}>
                            {skill}
                          </span>
                        ))
                      ) : 'No skills listed'}
                    </div>
                  </div>

                  <div style={{ marginBottom: '20px' }}>
                    <label style={{ fontSize: '0.8em', color: '#7f8c8d', display: 'block', marginBottom: '5px' }}>Bio</label>
                    <p style={{ margin: 0, lineHeight: '1.5', fontSize: '0.95em', color: '#34495e' }}>
                      {selectedStudent?.bio || 'This student has not provided a bio yet.'}
                    </p>
                  </div>

                  <button 
                    onClick={() => setShowModal(false)} 
                    className="btn-primary" 
                    style={{ width: '100%', marginTop: '10px' }}
                  >
                    Close Preview
                  </button>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </EmployerLayout>
  );
};

export default Applicants;
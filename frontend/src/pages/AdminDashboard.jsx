import { useEffect, useState } from "react";
import axios from "axios";

const AdminDashboard = () => {
  const [jobs, setJobs] = useState([]);
  const [applications, setApplications] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("users");

  const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:3000/api";

  useEffect(() => {
    fetchAdminData();
  }, []);

  const fetchAdminData = async () => {
    try {
      const token = localStorage.getItem('authToken'); 
      const config = { headers: { Authorization: `Bearer ${token}` } };

      const [uRes, jRes, aRes] = await Promise.all([
        axios.get(`${API_BASE}/admin/users`, config),
        axios.get(`${API_BASE}/admin/jobs`, config),
        axios.get(`${API_BASE}/admin/applications`, config)
      ]);

      setUsers(Array.isArray(uRes.data) ? uRes.data : []);
      setJobs(Array.isArray(jRes.data) ? jRes.data : []);
      setApplications(Array.isArray(aRes.data) ? aRes.data : []);

    } catch (err) {
      console.error("Critical Fetch Error:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleToggleStatus = async (userId) => {
    try {
      const token = localStorage.getItem('authToken');
      await axios.patch(`${API_BASE}/admin/users/${userId}/status`, {}, {
        headers: { Authorization: `Bearer ${token}` }
      });
      fetchAdminData(); 
    } catch (err) {
      alert("Failed to update user status");
    }
  };

  if (loading) return <div className="loading">Connecting to Admin Services...</div>;

  return (
    <div className="dashboard-container" style={{ padding: '40px' }}>
      <header className="page-header">
        <h1>Admin Control Center</h1>
        <p>Full-system visibility and account management.</p>
      </header>

      <section className="stats-grid" style={{ marginBottom: '30px' }}>
        <div className="stat-card">
          <h3>{users.length}</h3>
          <p>Users Registered</p>
        </div>
        <div className="stat-card">
          <h3>{jobs.length}</h3>
          <p>Total Job Postings</p>
        </div>
        <div className="stat-card">
          <h3>{applications.length}</h3>
          <p>Total Applications</p>
        </div>
      </section>

      <div className="dashboard-nav" style={{ marginBottom: '20px' }}>
        <button className={`nav-btn ${activeTab === 'users' ? 'active' : ''}`} onClick={() => setActiveTab('users')}>Users</button>
        <button className={`nav-btn ${activeTab === 'jobs' ? 'active' : ''}`} onClick={() => setActiveTab('jobs')}>Job Postings</button>
        <button className={`nav-btn ${activeTab === 'apps' ? 'active' : ''}`} onClick={() => setActiveTab('apps')}>Applications</button>
      </div>

      <div className="panel-card" style={{ padding: '40px', backgroundColor: '#fff', borderRadius: '8px' }}>
        {activeTab === "users" && (
          <table className="applications-table">
            <thead>
              <tr><th>Name</th><th>Role</th><th>Status</th><th>Actions</th></tr>
            </thead>
            <tbody>
              {users.map(u => (
                <tr key={u._id}>
                  <td>{u.name}</td>
                  <td><span className="user-badge">{u.role}</span></td>
                  <td><span className={`status ${u.is_active ? 'active' : 'rejected'}`}>{u.is_active ? 'Active' : 'Suspended'}</span></td>
                  <td><button className={u.is_active ? "btn-secondary" : "btn-primary"} onClick={() => handleToggleStatus(u._id)}>{u.is_active ? 'Suspend' : 'Activate'}</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        {activeTab === "jobs" && (
          <div className="compact-list">
            {jobs.length === 0 ? <p>No job postings found.</p> : jobs.map(job => (
              <div key={job._id} className="compact-list-item" style={{ padding: '15px' }}>
                <div><strong>{job.title}</strong><p>Employer: {job.employer_id?.name || 'System'}</p></div>
                <span className={`status ${job.status?.toLowerCase()}`}>{job.status}</span>
              </div>
            ))}
          </div>
        )}

        {activeTab === "apps" && (
          <table className="applications-table">
            <thead>
              <tr>
                <th>Student ID</th>
                <th>Student Name</th>
                <th>Employer</th>
                <th>Job Title</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {applications.length === 0 ? (
                <tr><td colSpan="5" style={{ textAlign: 'center', padding: '20px' }}>No system applications found.</td></tr>
              ) : applications.map(app => (
                <tr key={app._id}>
                  <td className="muted-text" style={{ fontSize: '0.85em', fontFamily: 'monospace' }}>
                    {app.student_id?._id?.toString().slice(-6) || app.student_id?.toString().slice(-6) || 'N/A'}
                  </td>
                  
                  <td>
                    {app.student_id?.name || <span className="muted-text italic">Profile Incomplete</span>}
                  </td>

                  <td>
                    {app.job_id?.employer_id?.name || <span className="muted-text">Managed by System</span>}
                  </td>

                  <td>
                    {app.job_id?.title || <span className="error-text" style={{ color: '#d9534f' }}>[Archived/Deleted Post]</span>}
                  </td>

                  <td>
                    <span className={`status ${app.status?.toLowerCase()}`}>
                      {app.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
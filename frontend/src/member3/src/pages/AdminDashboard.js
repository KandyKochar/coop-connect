import { useEffect, useState } from "react";
import axios from "axios";

const AdminDashboard = () => {
  const [jobs, setJobs] = useState([]);
  const [applications, setApplications] = useState([]);

  const token = localStorage.getItem("token");

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const jobsRes = await axios.get("/api/jobs", {
        headers: { Authorization: `Bearer ${token}` }
      });

      const appRes = await axios.get("/api/applications", {
        headers: { Authorization: `Bearer ${token}` }
      });

      setJobs(jobsRes.data);
      setApplications(appRes.data);

    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div>
      <h1>Admin Dashboard</h1>

      <h2>All Jobs</h2>
      {jobs.map(job => (
        <div key={job._id}>{job.title}</div>
      ))}

      <h2>All Applications</h2>
      {applications.map(app => (
        <div key={app._id}>{app.status}</div>
      ))}
    </div>
  );
};

export default AdminDashboard;
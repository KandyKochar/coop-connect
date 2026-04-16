import { Link } from "react-router-dom";

const Unauthorized = () => {
  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h1>403 - Access Denied</h1>
      <p>You do not have permission to view this page.</p>
      <Link to="/dashboard">Return to Dashboard</Link>
    </div>
  );
};

export default Unauthorized;
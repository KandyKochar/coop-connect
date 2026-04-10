import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Signup = ({ mode = 'default' }) => {
  const isEmployerMode = mode === 'employer';
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: isEmployerMode ? 'EMPLOYER' : 'STUDENT',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { signup } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await signup(formData);
      navigate(isEmployerMode ? '/employer/login' : '/login');
    } catch (err) {
      setError(err.message || 'Failed to sign up');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={`signup-container ${isEmployerMode ? 'employer-auth-page' : ''}`}>
      <div className="signup-card">
        <div className="auth-heading">
          <span className="auth-kicker">{isEmployerMode ? 'Employer Portal' : 'Co-op Tracker'}</span>
          <h2>{isEmployerMode ? 'Create employer account' : 'Create Account'}</h2>
          <p>
            {isEmployerMode
              ? 'Set up your employer account to publish roles and manage applicants.'
              : 'Create your account to start applying for co-op opportunities.'}
          </p>
        </div>
        {error && <div className="error-message">{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">Full Name</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              placeholder="Enter your full name"
            />
          </div>
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              placeholder="Enter your email"
            />
          </div>
          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
              placeholder="Enter your password"
            />
          </div>
          {!isEmployerMode && (
            <div className="form-group">
              <label htmlFor="role">Role</label>
              <select
                id="role"
                name="role"
                value={formData.role}
                onChange={handleChange}
                required
              >
                <option value="STUDENT">Student</option>
                <option value="EMPLOYER">Employer</option>
              </select>
            </div>
          )}
          <button type="submit" disabled={loading} className="btn-primary">
            {loading ? 'Creating Account...' : isEmployerMode ? 'Create Employer Account' : 'Sign Up'}
          </button>
        </form>
        <p className="login-link">
          Already have an account?{' '}
          <Link to={isEmployerMode ? '/employer/login' : '/login'}>Login</Link>
        </p>
        {isEmployerMode && (
          <p className="auth-alt-link">
            Need the student signup form? <Link to="/signup">Use the general signup page</Link>
          </p>
        )}
      </div>
    </div>
  );
};

export default Signup;

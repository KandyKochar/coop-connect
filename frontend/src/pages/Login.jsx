import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Login = ({ mode = 'default' }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { user, login, loginWithKeycloak } = useAuth(); 
  const navigate = useNavigate();
  const isEmployerMode = mode === 'employer';

  useEffect(() => {
    if (user) {
      navigate(user.role === 'EMPLOYER' ? '/employer/dashboard' : '/dashboard');
    }
  }, [user, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await login({ email, password });

      if (isEmployerMode && response.user?.role !== 'EMPLOYER') {
        localStorage.removeItem('authToken');
        localStorage.removeItem('user');
        throw new Error('This login page is for employer accounts only.');
      }
    } catch (err) {
      setError(err.message || 'Failed to login');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={`login-container ${isEmployerMode ? 'employer-auth-page' : ''}`}>
      <div className="login-card">
        <div className="auth-heading">
          <span className="auth-kicker">{isEmployerMode ? 'Employer Portal' : 'Co-op Tracker'}</span>
          <h2>{isEmployerMode ? 'Employer login' : 'Login to Co-op Tracker'}</h2>
          <p>
            {isEmployerMode
              ? 'Access your hiring dashboard, manage job postings, and review applicants.'
              : 'Sign in to browse jobs, apply for placements, and track your progress.'}
          </p>
        </div>
        {error && <div className="error-message">{error}</div>}
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              type="email" id="email" value={email}
              onChange={(e) => setEmail(e.target.value)}
              required placeholder="Enter your email"
            />
          </div>
          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password" id="password" value={password}
              onChange={(e) => setPassword(e.target.value)}
              required placeholder="Enter your password"
            />
          </div>
          <button type="submit" disabled={loading} className="btn-primary">
            {loading ? 'Logging in...' : isEmployerMode ? 'Login as Employer' : 'Login'}
          </button>
        </form>

        <div className="divider">
            <span>OR</span>
        </div>

        <button 
          onClick={loginWithKeycloak} 
          className="btn-secondary keycloak-btn"
        >
          Login with Student/Employer SSO
        </button>

        <p className="signup-link">
          Don't have an account?{' '}
          <Link to={isEmployerMode ? '/employer/signup' : '/signup'}>
            {isEmployerMode ? 'Create an employer account' : 'Sign up'}
          </Link>
        </p>

        {isEmployerMode && (
          <p className="auth-alt-link">
            Looking for student access? <Link to="/login">Go to the general login page</Link>
          </p>
        )}
      </div>
    </div>
  );
};

export default Login;

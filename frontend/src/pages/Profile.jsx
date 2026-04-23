import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import profileService from '../services/profileService';
import EmployerLayout from '../components/EmployerLayout';

const Profile = () => {
  const { user } = useAuth();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const containerPaddingStyle = {
    padding: '40px',
    boxSizing: 'border-box',
    width: '100%'
  };

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const data = await profileService.getProfile();
        setProfile(data);
      } catch (err) {
        setError(err.message || 'Failed to load profile');
      } finally {
        setLoading(false);
      }
    };
    loadProfile();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProfile(prev => ({ ...prev, [name]: value }));
  };

  const handleSkillsChange = (e) => {
    const skillsArray = e.target.value.split(',').map(s => s.trim());
    setProfile(prev => ({ ...prev, skills: skillsArray }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    setSuccess('');
    try {
      await profileService.updateProfile(profile);
      setSuccess('Profile updated successfully!');
    } catch (err) {
      setError(err.message || 'Failed to update profile');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    const loadingContent = <div className="loading">Loading profile...</div>;
    return user.role === 'EMPLOYER' ? (
      <EmployerLayout title="Company Profile">{loadingContent}</EmployerLayout>
    ) : (
      <div style={containerPaddingStyle}>{loadingContent}</div>
    );
  }

  const mainContent = (
    <div className="profile-card">
      {error && <div className="error-message">{error}</div>}
      {success && <div className="success-message">{success}</div>}
      
      <form onSubmit={handleSubmit} className="auth-form">
        {user.role === 'STUDENT' ? (
          <>
            <div className="form-group">
              <label>Full Name</label>
              <input name="fullName" value={profile?.fullName || ''} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>Program</label>
              <input name="program" value={profile?.program || ''} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>GPA</label>
              <input type="number" step="0.01" name="GPA" value={profile?.GPA || ''} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label>Skills (comma separated)</label>
              <input name="skills" value={profile?.skills?.join(', ') || ''} onChange={handleSkillsChange} />
            </div>
            <div className="form-group">
              <label>Bio</label>
              <textarea name="bio" value={profile?.bio || ''} onChange={handleChange} rows="4" />
            </div>
          </>
        ) : (
          <>
            <div className="form-group">
              <label>Company Name</label>
              <input name="companyName" value={profile?.companyName || ''} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>Industry</label>
              <input name="industry" value={profile?.industry || ''} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label>Location</label>
              <input name="location" value={profile?.location || ''} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label>Contact Email</label>
              <input type="email" name="contact_email" value={profile?.contact_email || ''} onChange={handleChange} />
            </div>
          </>
        )}
        <button type="submit" className="btn-primary" disabled={saving}>
          {saving ? 'Saving...' : 'Update Profile'}
        </button>
      </form>
    </div>
  );

  if (user.role === 'EMPLOYER') {
    return (
      <EmployerLayout title="Company Profile" subtitle="Manage your organization's public information">
        <div style={containerPaddingStyle}>
          {mainContent}
        </div>
      </EmployerLayout>
    );
  }

  return (
    <div className="dashboard-container" style={containerPaddingStyle}>
      <header className="page-header">
        <h1>My Profile</h1>
      </header>
      {mainContent}
    </div>
  );
};

export default Profile;

import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import EmployerLayout from '../components/EmployerLayout';
import jobService from '../services/jobService';

const emptyForm = {
  title: '',
  description: '',
  requirements: '',
  deadline: '',
  status: 'DRAFT',
};

const CreateJob = () => {
  const { jobId } = useParams();
  const navigate = useNavigate();
  const isEditMode = Boolean(jobId);
  const [formData, setFormData] = useState(emptyForm);
  const [loading, setLoading] = useState(isEditMode);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isEditMode) {
      return;
    }

    const loadJob = async () => {
      try {
        const job = await jobService.getJobById(jobId);
        setFormData({
          title: job.title || '',
          description: job.description || '',
          requirements: (job.requirements || []).join('\n'),
          deadline: job.deadline ? new Date(job.deadline).toISOString().slice(0, 10) : '',
          status: job.status || 'DRAFT',
        });
      } catch (err) {
        setError(err.message || 'Failed to load job details');
      } finally {
        setLoading(false);
      }
    };

    loadJob();
  }, [isEditMode, jobId]);

  const requirementCount = useMemo(
    () =>
      formData.requirements
        .split('\n')
        .map((item) => item.trim())
        .filter(Boolean).length,
    [formData.requirements]
  );

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setSaving(true);

    const payload = {
      title: formData.title.trim(),
      description: formData.description.trim(),
      requirements: formData.requirements
        .split('\n')
        .map((item) => item.trim())
        .filter(Boolean),
      deadline: formData.deadline,
      status: formData.status,
    };

    try {
      if (isEditMode) {
        await jobService.updateJob(jobId, payload);
      } else {
        await jobService.createJob(payload);
      }

      navigate('/employer/jobs');
    } catch (err) {
      setError(err.message || 'Failed to save job');
    } finally {
      setSaving(false);
    }
  };

  return (
    <EmployerLayout
      title={isEditMode ? 'Edit Job Posting' : 'Create Job Posting'}
      subtitle={
        isEditMode
          ? 'Update your posting details and keep the role information accurate for applicants.'
          : 'Add a new role with a clear description, deadline, and requirements.'
      }
      actions={
        <Link to="/employer/jobs" className="btn-secondary">
          Back to Jobs
        </Link>
      }
    >
      {loading ? (
        <div className="loading">Loading job details...</div>
      ) : (
        <div className="form-page-card">
          {error && <div className="error-message">{error}</div>}

          <form onSubmit={handleSubmit} className="job-form">
            <div className="form-group">
              <label htmlFor="title">Job Title</label>
              <input
                type="text"
                id="title"
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="Frontend Developer Intern"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="description">Job Description</label>
              <textarea
                id="description"
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows="7"
                placeholder="Describe the role, responsibilities, and learning opportunities."
                required
              />
            </div>

            <div className="job-form-grid">
              <div className="form-group">
                <label htmlFor="deadline">Application Deadline</label>
                <input
                  type="date"
                  id="deadline"
                  name="deadline"
                  value={formData.deadline}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="status">Posting Status</label>
                <select
                  id="status"
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                  required
                >
                  <option value="DRAFT">Draft</option>
                  <option value="ACTIVE">Active</option>
                  <option value="CLOSED">Closed</option>
                  <option value="ARCHIVED">Archived</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="requirements">Requirements</label>
              <textarea
                id="requirements"
                name="requirements"
                value={formData.requirements}
                onChange={handleChange}
                rows="6"
                placeholder={'React experience\nStrong communication skills\nResume and portfolio'}
              />
              <small className="helper-text">
                Add one requirement per line. Current count: {requirementCount}
              </small>
            </div>

            <div className="form-actions">
              <button type="submit" className="btn-primary btn-inline" disabled={saving}>
                {saving ? 'Saving...' : isEditMode ? 'Update Job' : 'Create Job'}
              </button>
              <Link to="/employer/jobs" className="btn-secondary">
                Cancel
              </Link>
            </div>
          </form>
        </div>
      )}
    </EmployerLayout>
  );
};

export default CreateJob;

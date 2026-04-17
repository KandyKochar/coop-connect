import { useEffect, useState } from 'react';
import documentService from '../services/documentService';

const ManageDocuments = () => {
  const [documents, setDocuments] = useState([]);
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const containerStyle = {
    padding: '40px',
    boxSizing: 'border-box',
    width: '100%'
  };

  useEffect(() => {
    loadDocuments();
  }, []);

  const loadDocuments = async () => {
    try {
      const data = await documentService.getMyDocuments();
      setDocuments(data);
    } catch (err) {
      setError('Failed to load documents');
    } finally {
      setLoading(false);
    }
  };

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
    setError('');
    setSuccess('');
  };

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!file) return setError('Please select a file first');

    setUploading(true);
    setError('');
    setSuccess('');

    try {
      await documentService.uploadDocument(file);
      setSuccess('Document uploaded successfully!');
      setFile(null);
      e.target.reset();
      loadDocuments(); 
    } catch (err) {
      setError(err.message || 'Upload failed');
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this document?')) return;

    try {
      await documentService.deleteDocument(id);
      setDocuments(documents.filter(doc => doc._id !== id));
      setSuccess('Document deleted.');
    } catch (err) {
      setError('Failed to delete document');
    }
  };

  return (
    <div style={containerStyle}>
      <header className="page-header">
        <h1>My Documents</h1>
        <p className="muted-text">Manage your resumes and cover letters for applications.</p>
      </header>

      <div className="profile-card" style={{ marginBottom: '30px' }}>
        <h3>Upload New Document</h3>
        <form onSubmit={handleUpload} className="auth-form" style={{ maxWidth: '500px', marginTop: '20px' }}>
          <div className="form-group">
            <label>Select File (PDF, DOC, DOCX)</label>
            <input 
              type="file" 
              onChange={handleFileChange} 
              accept=".pdf,.doc,.docx" 
              className="file-input"
            />
            <small className="helper-text">Maximum file size: 5MB</small>
          </div>
          <button type="submit" className="btn-primary" disabled={uploading || !file}>
            {uploading ? 'Uploading...' : 'Upload to Server'}
          </button>
        </form>
      </div>

      {error && <div className="error-message">{error}</div>}
      {success && <div className="success-message">{success}</div>}

      <div className="panel-card">
        <h3>Your Uploaded Files</h3>
        {loading ? (
          <p>Loading documents...</p>
        ) : (
          <div className="table-wrap">
            <table className="applications-table">
              <thead>
                <tr>
                  <th>File Name</th>
                  <th>Uploaded On</th>
                  <th style={{ textAlign: 'right' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {documents.length === 0 ? (
                  <tr>
                    <td colSpan="3" style={{ textAlign: 'center', padding: '20px' }}>
                      No documents found. Upload a resume to get started.
                    </td>
                  </tr>
                ) : (
                  documents.map(doc => (
                    <tr key={doc._id}>
                      <td>{doc.fileName}</td>
                      <td>{new Date(doc.uploadedAt).toLocaleDateString()}</td>
                      <td style={{ textAlign: 'right' }}>
                        <button 
                          onClick={() => handleDelete(doc._id)} 
                          className="btn-secondary"
                          style={{ color: '#d9534f', borderColor: '#d9534f' }}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default ManageDocuments;
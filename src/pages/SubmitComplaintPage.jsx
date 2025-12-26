import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './SubmitComplaintPage.css';
import { submitComplaint } from '../api/complaintApi';

const SubmitComplaintPage = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: '',
    category: '',
    description: '',
    isAnonymous: false,
    name: '',
    email: '',
    phone: '',
    attachments: []
  });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [referenceNumber, setReferenceNumber] = useState('');

  const categories = [
    'Academic Issues',
    'Administrative Services',
    'Infrastructure',
    'IT Services',
    'Library Services',
    'Other'
  ];

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value
    });
  };

  const handleFileChange = (e) => {
    const files = Array.from(e.target.files);
    setFormData({
      ...formData,
      attachments: files
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const fd = new FormData();
      fd.append('title', formData.title);
      fd.append('description', formData.description);
      fd.append('isAnonymous', formData.isAnonymous ? 'true' : 'false');
      
      // FIX: Using ID '1' as seen in your DB setup (image_c22cc5.png)
      fd.append('organizationalUnitId', '1'); 
      fd.append('categoryId', '1');

      // Attach the logged-in user id when not anonymous
      if (!formData.isAnonymous) {
        try {
          const storedUser = JSON.parse(localStorage.getItem('ucms_user') || 'null');
          if (storedUser && storedUser.id) {
            fd.append('userId', String(storedUser.id));
          }
        } catch (err) {
          console.warn('Could not read stored user for complaint submission', err);
        }
      }

      formData.attachments.forEach((file) => fd.append('files', file));

      const response = await submitComplaint(fd);
      
      if (response && (response.data || response.reference_number)) {
        // Handle different possible response structures
        const ref = response.data?.referenceNumber || response.reference_number || '';
        setReferenceNumber(ref);
        setSubmitted(true);
      } else {
        throw new Error('Unexpected response format from server');
      }
    } catch (err) {
      console.error('Submission Error:', err);
      // Display the specific error message from the backend (image_278b7d.png)
      const backendMessage = err.message || 'Unknown error';
      alert('Failed to submit complaint: ' + backendMessage);
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="submit-page">
        <div className="container">
          <div className="success-container">
            <div className="success-card">
              <div className="success-icon">
                <svg width="64" height="64" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12,2A10,10 0 0,1 22,12A10,10 0 0,1 12,22A10,10 0 0,1 2,12A10,10 0 0,1 12,2M11,16.5L18,9.5L16.59,8.09L11,13.67L7.91,10.59L6.5,12L11,16.5Z" />
                </svg>
              </div>
              <h1 className="success-title">Complaint Submitted Successfully!</h1>
              <p className="success-message">Your reference number is:</p>
              <div className="reference-number">{referenceNumber}</div>
              <div className="success-actions">
                <button className="btn btn-primary" onClick={() => navigate(`/track-complaint?ref=${referenceNumber}`)}>
                  Track This Complaint
                </button>
                <button className="btn btn-outline" onClick={() => setSubmitted(false)}>
                  Submit Another
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="submit-page">
      <div className="container">
        <div className="submit-container">
          <div className="submit-header">
            <h1 className="page-title">Submit a Complaint</h1>
            <p className="page-subtitle">Help us improve Bahir Dar University by reporting your concerns.</p>
          </div>

          <form className="complaint-form" onSubmit={handleSubmit}>
            <div className="form-section">
              <h2 className="section-title">Complaint Details</h2>
              <div className="form-group">
                <label className="form-label required">Title</label>
                <input type="text" name="title" className="form-input" value={formData.title} onChange={handleChange} required />
              </div>
              <div className="form-group">
                <label className="form-label required">Category</label>
                <select name="category" className="form-select" value={formData.category} onChange={handleChange} required>
                  <option value="">Select a category</option>
                  {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label className="form-label required">Description</label>
                <textarea name="description" className="form-textarea" value={formData.description} onChange={handleChange} rows="5" required />
              </div>
              <div className="form-group">
                <label className="form-label">Attachments</label>
                <input type="file" className="form-input" onChange={handleFileChange} multiple />
              </div>
            </div>

            <div className="form-section">
              <h2 className="section-title">Contact Information</h2>
              <div className="anonymous-option">
                <label className="checkbox-label">
                  <input type="checkbox" name="isAnonymous" checked={formData.isAnonymous} onChange={handleChange} />
                  Submit anonymously
                </label>
              </div>

              {!formData.isAnonymous && (
                <div className="contact-fields">
                  <div className="form-group">
                    <label className="form-label required">Full Name</label>
                    <input type="text" name="name" className="form-input" value={formData.name} onChange={handleChange} required />
                  </div>
                  <div className="form-row">
                    <div className="form-group">
                      <label className="form-label required">Email</label>
                      <input type="email" name="email" className="form-input" value={formData.email} onChange={handleChange} required />
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="form-actions">
              <button type="submit" className="btn btn-primary btn-large" disabled={loading}>
                {loading ? 'Submitting...' : 'Submit Complaint'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default SubmitComplaintPage;
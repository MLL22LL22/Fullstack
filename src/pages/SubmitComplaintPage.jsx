import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './SubmitComplaintPage.css';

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

  const generateReferenceNumber = () => {
    const prefix = 'UCMS';
    const timestamp = Date.now().toString().slice(-6);
    const random = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
    return `${prefix}-${timestamp}-${random}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    // Simulate API call
    setTimeout(() => {
      const refNumber = generateReferenceNumber();
      setReferenceNumber(refNumber);

      // Create complaint object
      const complaint = {
        id: refNumber, // Use refNumber as id for simplicity
        referenceNumber: refNumber,
        title: formData.title,
        category: formData.category,
        department: formData.category, // Map category to department
        description: formData.description,
        submittedDate: new Date().toISOString(),
        status: 'Submitted',
        isAnonymous: formData.isAnonymous,
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        attachments: formData.attachments.map(file => file.name), // Store only filenames
        timeline: [
          {
            status: 'Submitted',
            date: new Date().toLocaleDateString(),
            message: 'Complaint submitted successfully',
            officer: 'System'
          }
        ],
        comments: []
      };

      // Store in localStorage
      const stored = JSON.parse(localStorage.getItem('ucms_complaints') || '{}');
      stored[refNumber] = complaint;
      localStorage.setItem('ucms_complaints', JSON.stringify(stored));

      setSubmitted(true);
      setLoading(false);
    }, 2000);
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
              <p className="success-message">
                Your complaint has been received and assigned the reference number:
              </p>
              <div className="reference-number">
                {referenceNumber}
              </div>
              <p className="success-note">
                Please save this reference number to track your complaint status. 
                You will receive updates via email if you provided your contact information.
              </p>
              <div className="success-actions">
                <button 
                  className="btn btn-primary"
                  onClick={() => navigate(`/track-complaint?ref=${referenceNumber}`)}
                >
                  Track This Complaint
                </button>
                <button 
                  className="btn btn-outline"
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({
                      title: '',
                      category: '',
                      description: '',
                      isAnonymous: false,
                      name: '',
                      email: '',
                      phone: '',
                      attachments: []
                    });
                  }}
                >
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
            <p className="page-subtitle">
              Help us improve Bahir Dar University by reporting your concerns. 
              All complaints are taken seriously and will be addressed promptly.
            </p>
          </div>

          <form className="complaint-form" onSubmit={handleSubmit}>
            <div className="form-section">
              <h2 className="section-title">Complaint Details</h2>
              
              <div className="form-group">
                <label htmlFor="title" className="form-label required">
                  Complaint Title
                </label>
                <input
                  type="text"
                  id="title"
                  name="title"
                  className="form-input"
                  value={formData.title}
                  onChange={handleChange}
                  placeholder="Brief description of your complaint"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="category" className="form-label required">
                  Category
                </label>
                <select
                  id="category"
                  name="category"
                  className="form-select"
                  value={formData.category}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select a category</option>
                  {categories.map(category => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="description" className="form-label required">
                  Detailed Description
                </label>
                <textarea
                  id="description"
                  name="description"
                  className="form-textarea"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Please provide a detailed description of your complaint, including any relevant dates, locations, and circumstances..."
                  rows="6"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="attachments" className="form-label">
                  Attachments (Optional)
                </label>
                <input
                  type="file"
                  id="attachments"
                  name="attachments"
                  className="form-input file-input"
                  onChange={handleFileChange}
                  multiple
                  accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                />
                <div className="file-help">
                  Supported formats: PDF, DOC, DOCX, JPG, PNG (Max 5MB each)
                </div>
              </div>
            </div>

            <div className="form-section">
              <h2 className="section-title">Contact Information</h2>
              
              <div className="anonymous-option">
                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    name="isAnonymous"
                    checked={formData.isAnonymous}
                    onChange={handleChange}
                  />
                  <span className="checkbox-custom"></span>
                  Submit anonymously
                </label>
                <p className="anonymous-note">
                  Anonymous complaints will still be processed, but we won't be able to contact you for updates or clarifications.
                </p>
              </div>

              {!formData.isAnonymous && (
                <div className="contact-fields">
                  <div className="form-group">
                    <label htmlFor="name" className="form-label required">
                      Full Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      className="form-input"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Your full name"
                      required={!formData.isAnonymous}
                    />
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="email" className="form-label required">
                        Email Address
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        className="form-input"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="your.email@bdu.edu.et"
                        required={!formData.isAnonymous}
                      />
                    </div>

                    <div className="form-group">
                      <label htmlFor="phone" className="form-label">
                        Phone Number (Optional)
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        className="form-input"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+251 9XX XXX XXX"
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="form-actions">
              <button 
                type="submit" 
                className="btn btn-primary btn-large"
                disabled={loading}
              >
                {loading ? 'Submitting...' : 'Submit Complaint'}
              </button>
              <button 
                type="button" 
                className="btn btn-outline btn-large"
                onClick={() => navigate('/')}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default SubmitComplaintPage;
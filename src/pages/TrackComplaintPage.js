import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import './TrackComplaintPage.css';

const TrackComplaintPage = () => {
  const [searchParams] = useSearchParams();
  const [referenceNumber, setReferenceNumber] = useState(searchParams.get('ref') || '');
  const [complaint, setComplaint] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (searchParams.get('ref')) {
      setReferenceNumber(searchParams.get('ref'));
      handleSearch(searchParams.get('ref'));
    }
  }, []);

  const handleSearch = (ref) => {
    const lookupRef = (ref || referenceNumber || '').trim();
    if (!lookupRef) {
      setError('Please enter a reference number');
      return;
    }

    setLoading(true);
    setError('');

    setTimeout(() => {
      try {
        const stored = JSON.parse(localStorage.getItem('ucms_complaints') || '{}');
        const foundComplaint = stored[lookupRef] || null;
        if (foundComplaint) {
          setComplaint(foundComplaint);
          setError('');
        } else {
          setComplaint(null);
          setError('Complaint not found. Please check your reference number and try again.');
        }
      } catch (err) {
        setComplaint(null);
        setError('Error reading complaints data');
      }
      setLoading(false);
    }, 500);
  };

  const getStatusColor = (status) => {
    switch (status.toLowerCase()) {
      case 'submitted':
      case 'pending':
        return 'status-pending';
      case 'under review':
      case 'in progress':
        return 'status-progress';
      case 'resolved':
        return 'status-resolved';
      case 'rejected':
        return 'status-rejected';
      default:
        return 'status-pending';
    }
  };

  const getStatusBadge = (status) => {
    switch (status.toLowerCase()) {
      case 'submitted':
      case 'pending':
        return 'badge-pending';
      case 'under review':
      case 'in progress':
        return 'badge-progress';
      case 'resolved':
        return 'badge-resolved';
      case 'rejected':
        return 'badge-rejected';
      default:
        return 'badge-pending';
    }
  };

  return (
    <div className="track-page">
      <div className="container">
        <div className="track-header">
          <h1 className="page-title">Track Your Complaint</h1>
          <p className="page-subtitle">
            Enter your reference number to check the status and progress of your complaint.
          </p>
        </div>

        <div className="search-section">
          <div className="search-card">
            <div className="search-form">
              <div className="form-group">
                <label htmlFor="referenceNumber" className="form-label">
                  Reference Number
                </label>
                <div className="search-input-group">
                  <input
                    type="text"
                    id="referenceNumber"
                    className="form-input search-input"
                    value={referenceNumber}
                    onChange={(e) => setReferenceNumber(e.target.value)}
                    placeholder="Enter your reference number (e.g., UCMS-123456-001)"
                    onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                  />
                  <button 
                    className="btn btn-primary search-btn"
                    onClick={handleSearch}
                    disabled={loading}
                  >
                    {loading ? 'Searching...' : 'Track'}
                  </button>
                </div>
              </div>
            </div>

            {error && (
              <div className="error-message">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                  <path d="M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14zm0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16z"/>
                  <path d="M7.002 11a1 1 0 1 1 2 0 1 1 0 0 1-2 0zM7.1 4.995a.905.905 0 1 1 1.8 0l-.35 3.507a.552.552 0 0 1-1.1 0L7.1 4.995z"/>
                </svg>
                {error}
              </div>
            )}

            {/* demo references removed; use real complaints stored in localStorage */}
          </div>
        </div>

        {complaint && (
          <div className="complaint-details">
            <div className="complaint-header">
              <div className="complaint-info">
                <h2 className="complaint-title">{complaint.title}</h2>
                <div className="complaint-meta">
                  <span className="meta-item">
                    <strong>Reference:</strong> {complaint.referenceNumber}
                  </span>
                  <span className="meta-item">
                    <strong>Category:</strong> {complaint.category}
                  </span>
                  <span className="meta-item">
                    <strong>Department:</strong> {complaint.department}
                  </span>
                  <span className="meta-item">
                    <strong>Submitted:</strong> {new Date(complaint.submittedDate).toLocaleDateString()}
                  </span>
                </div>
              </div>
              <div className="complaint-status">
                <span className={`badge ${getStatusBadge(complaint.status)}`}>
                  {complaint.status}
                </span>
              </div>
            </div>

            <div className="complaint-content">
              <div className="complaint-description">
                <h3>Description</h3>
                <p>{complaint.description}</p>
              </div>

              <div className="complaint-timeline">
                <h3>Progress Timeline</h3>
                <div className="timeline">
                  {complaint.timeline.map((item, index) => (
                    <div key={index} className="timeline-item">
                      <div className={`timeline-marker ${getStatusColor(item.status)}`}>
                        <div className="timeline-dot"></div>
                      </div>
                      <div className="timeline-content">
                        <div className="timeline-header">
                          <span className={`timeline-status ${getStatusColor(item.status)}`}>
                            {item.status}
                          </span>
                          <span className="timeline-date">{item.date}</span>
                        </div>
                        <p className="timeline-message">{item.message}</p>
                        <span className="timeline-officer">By: {item.officer}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {complaint.comments && complaint.comments.length > 0 && (
                <div className="complaint-comments">
                  <h3>Officer Comments</h3>
                  <div className="comments-list">
                    {complaint.comments.map((comment, index) => (
                      <div key={index} className="comment-item">
                        <div className="comment-header">
                          <span className="comment-author">{comment.author}</span>
                          <span className="comment-date">{comment.date}</span>
                        </div>
                        <p className="comment-message">{comment.message}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default TrackComplaintPage;
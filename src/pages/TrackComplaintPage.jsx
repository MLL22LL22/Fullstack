import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import './TrackComplaintPage.css';
import { getComplaintByReference } from '../api/complaintApi';

const TrackComplaintPage = () => {
  const [searchParams] = useSearchParams();
  const [referenceNumber, setReferenceNumber] = useState(searchParams.get('ref') || '');
  const [complaint, setComplaint] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchByReference = React.useCallback(async (ref) => {
    const lookupRef = (ref || referenceNumber || '').trim();
    if (!lookupRef) {
      setError('Please enter a reference number');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const response = await getComplaintByReference(lookupRef);
      if (response && response.data) {
        setComplaint(response.data);
        setError('');
      } else {
        setComplaint(null);
        setError('Complaint not found. Please check your reference number.');
      }
    } catch (err) {
      console.error(err);
      setComplaint(null);
      setError('Error fetching complaint: ' + (err.message || 'Unknown error'));
    } finally {
      setLoading(false);
    }
  }, [referenceNumber]);

  useEffect(() => {
    const ref = searchParams.get('ref');
    if (ref) {
      setReferenceNumber(ref);
      fetchByReference(ref);
    }
  }, [searchParams, fetchByReference]);

  const handleSearch = () => fetchByReference();

  const getStatusColor = (status) => {
    if (!status) return 'status-pending';
    switch (status.toLowerCase()) {
      case 'submitted':
      case 'pending': return 'status-pending';
      case 'under review':
      case 'in progress': return 'status-progress';
      case 'resolved': return 'status-resolved';
      case 'rejected': return 'status-rejected';
      default: return 'status-pending';
    }
  };

  const getStatusBadge = (status) => {
    if (!status) return 'badge-pending';
    switch (status.toLowerCase()) {
      case 'submitted':
      case 'pending': return 'badge-pending';
      case 'under review':
      case 'in progress': return 'badge-progress';
      case 'resolved': return 'badge-resolved';
      case 'rejected': return 'badge-rejected';
      default: return 'badge-pending';
    }
  };

  return (
    <div className="track-page">
      <div className="container">
        <div className="track-header">
          <h1 className="page-title">Track Your Complaint</h1>
          <p className="page-subtitle">
            Enter your reference number to check the status of your complaint.
          </p>
        </div>

        <div className="search-section">
          <div className="search-card">
            <div className="search-form">
              <div className="form-group">
                <label htmlFor="referenceNumber" className="form-label">Reference Number</label>
                <div className="search-input-group">
                  <input
                    type="text"
                    id="referenceNumber"
                    className="form-input search-input"
                    value={referenceNumber}
                    onChange={(e) => setReferenceNumber(e.target.value)}
                    placeholder="e.g., UCMS-2025-001"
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
          </div>
        </div>

        {complaint && (
          <div className="complaint-details">
            <div className="complaint-header">
              <div className="complaint-info">
                <h2 className="complaint-title">{complaint.title}</h2>
                <div className="complaint-meta">
                  <span className="meta-item"><strong>Reference:</strong> {complaint.referenceNumber}</span>
                  <span className="meta-item"><strong>Category:</strong> {complaint.categoryName || complaint.category}</span>
                  <span className="meta-item">
                    <strong>Submitted:</strong> {complaint.createdAt ? new Date(complaint.createdAt).toLocaleDateString() : 'N/A'}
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
                  {complaint.timeline?.length > 0 ? (
                    complaint.timeline.map((item, index) => (
                      <div key={index} className="timeline-item">
                        <div className={`timeline-marker ${getStatusColor(item.status)}`}>
                          <div className="timeline-dot"></div>
                        </div>
                        <div className="timeline-content">
                          <div className="timeline-header">
                            <span className={`timeline-status ${getStatusColor(item.status)}`}>{item.status}</span>
                            <span className="timeline-date">{item.date}</span>
                          </div>
                          <p className="timeline-message">{item.message}</p>
                        </div>
                      </div>
                    ))
                  ) : (
                    <p className="no-data">No progress updates yet.</p>
                  )}
                </div>
              </div>

              {complaint.comments?.length > 0 && (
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
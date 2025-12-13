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
      handleSearch();
    }
  }, []);

  const mockComplaints = {
    'UCMS-123456-001': {
      id: 1,
      referenceNumber: 'UCMS-123456-001',
      title: 'Library WiFi Connection Issues',
      category: 'IT Services',
      department: 'IT Department',
      status: 'In Progress',
      submittedDate: '2024-12-10',
      lastUpdated: '2024-12-12',
      description: 'The WiFi connection in the main library is frequently dropping, making it difficult to access online resources for research.',
      isAnonymous: false,
      submitterName: 'John Doe',
      timeline: [
        {
          date: '2024-12-10 09:30',
          status: 'Submitted',
          message: 'Complaint received and assigned reference number',
          officer: 'System'
        },
        {
          date: '2024-12-10 14:15',
          status: 'Under Review',
          message: 'Complaint assigned to IT Department for investigation',
          officer: 'Admin Team'
        },
        {
          date: '2024-12-11 10:00',
          status: 'In Progress',
          message: 'IT team has identified the issue with network equipment. Replacement parts have been ordered.',
          officer: 'IT Support Team'
        }
      ],
      comments: [
        {
          date: '2024-12-11 10:00',
          author: 'IT Support Team',
          message: 'We have identified the issue with the main router in the library. New equipment has been ordered and should arrive by December 13th. We will schedule the replacement during off-peak hours to minimize disruption.'
        }
      ]
    },
    'UCMS-789012-002': {
      id: 2,
      referenceNumber: 'UCMS-789012-002',
      title: 'Cafeteria Food Quality Concerns',
      category: 'Administrative Services',
      department: 'Student Affairs',
      status: 'Resolved',
      submittedDate: '2024-12-08',
      lastUpdated: '2024-12-11',
      description: 'The food quality in the main cafeteria has declined recently. Several students have reported stomach issues after eating there.',
      isAnonymous: true,
      timeline: [
        {
          date: '2024-12-08 11:20',
          status: 'Submitted',
          message: 'Anonymous complaint received',
          officer: 'System'
        },
        {
          date: '2024-12-08 16:30',
          status: 'Under Review',
          message: 'Complaint forwarded to Student Affairs and Health Services',
          officer: 'Admin Team'
        },
        {
          date: '2024-12-09 09:00',
          status: 'In Progress',
          message: 'Health inspection conducted. Issues identified with food storage procedures.',
          officer: 'Health Inspector'
        },
        {
          date: '2024-12-11 15:00',
          status: 'Resolved',
          message: 'Cafeteria staff retrained on food safety protocols. New storage equipment installed.',
          officer: 'Student Affairs'
        }
      ],
      comments: [
        {
          date: '2024-12-09 14:30',
          author: 'Health Services',
          message: 'We have conducted a thorough inspection and found some issues with food storage temperatures. Working with cafeteria management to address these immediately.'
        },
        {
          date: '2024-12-11 15:00',
          author: 'Student Affairs',
          message: 'All issues have been resolved. New refrigeration equipment installed and all staff have completed food safety retraining. We will continue monitoring the situation closely.'
        }
      ]
    }
  };

  const handleSearch = () => {
    if (!referenceNumber.trim()) {
      setError('Please enter a reference number');
      return;
    }

    setLoading(true);
    setError('');

    // Simulate API call
    setTimeout(() => {
      const foundComplaint = mockComplaints[referenceNumber.trim()];
      if (foundComplaint) {
        setComplaint(foundComplaint);
        setError('');
      } else {
        setComplaint(null);
        setError('Complaint not found. Please check your reference number and try again.');
      }
      setLoading(false);
    }, 1000);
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

            <div className="demo-references">
              <h4>Try these demo reference numbers:</h4>
              <div className="demo-refs">
                <button 
                  className="demo-ref-btn"
                  onClick={() => setReferenceNumber('UCMS-123456-001')}
                >
                  UCMS-123456-001
                </button>
                <button 
                  className="demo-ref-btn"
                  onClick={() => setReferenceNumber('UCMS-789012-002')}
                >
                  UCMS-789012-002
                </button>
              </div>
            </div>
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
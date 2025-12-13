import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import './ComplaintDetailsPage.css';

const ComplaintDetailsPage = ({ user }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [complaint, setComplaint] = useState(null);
  const [loading, setLoading] = useState(true);
  const [newComment, setNewComment] = useState('');
  const [newStatus, setNewStatus] = useState('');
  const [showStatusModal, setShowStatusModal] = useState(false);

  useEffect(() => {
    // Simulate API call to fetch complaint details
    setTimeout(() => {
      const mockComplaint = {
        id: parseInt(id),
        referenceNumber: 'UCMS-123456-001',
        title: 'Library WiFi Connection Issues',
        category: 'IT Services',
        department: 'IT Department',
        status: 'In Progress',
        submittedDate: '2024-12-10T09:30:00',
        lastUpdated: '2024-12-12T14:15:00',
        description: 'The WiFi connection in the main library is frequently dropping, making it difficult to access online resources for research. This has been an ongoing issue for the past week, affecting multiple students and faculty members. The connection drops every 10-15 minutes, requiring users to reconnect repeatedly.',
        isAnonymous: false,
        submitterName: 'John Doe',
        submitterEmail: 'john.doe@bdu.edu.et',
        submitterId: 1,
        assignedOfficer: 'IT Support Team',
        priority: 'High',
        attachments: [
          { name: 'wifi_error_screenshot.png', size: '2.3 MB', type: 'image' },
          { name: 'network_log.txt', size: '1.1 MB', type: 'document' }
        ],
        timeline: [
          {
            id: 1,
            date: '2024-12-10T09:30:00',
            status: 'Submitted',
            message: 'Complaint received and assigned reference number UCMS-123456-001',
            officer: 'System',
            type: 'status'
          },
          {
            id: 2,
            date: '2024-12-10T14:15:00',
            status: 'Under Review',
            message: 'Complaint assigned to IT Department for investigation',
            officer: 'Admin Team',
            type: 'status'
          },
          {
            id: 3,
            date: '2024-12-11T10:00:00',
            status: 'In Progress',
            message: 'IT team has identified the issue with network equipment. Replacement parts have been ordered.',
            officer: 'IT Support Team',
            type: 'status'
          },
          {
            id: 4,
            date: '2024-12-11T10:05:00',
            message: 'We have identified the issue with the main router in the library. New equipment has been ordered and should arrive by December 13th. We will schedule the replacement during off-peak hours to minimize disruption.',
            officer: 'IT Support Team',
            type: 'comment'
          }
        ]
      };
      
      setComplaint(mockComplaint);
      setNewStatus(mockComplaint.status);
      setLoading(false);
    }, 1000);
  }, [id]);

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

  const canManageComplaint = () => {
    return user && (user.role === 'officer' || user.role === 'admin');
  };

  const handleAddComment = () => {
    if (!newComment.trim()) return;

    const comment = {
      id: complaint.timeline.length + 1,
      date: new Date().toISOString(),
      message: newComment,
      officer: user.name,
      type: 'comment'
    };

    setComplaint(prev => ({
      ...prev,
      timeline: [...prev.timeline, comment],
      lastUpdated: new Date().toISOString()
    }));

    setNewComment('');
  };

  const handleStatusUpdate = () => {
    if (newStatus === complaint.status) {
      setShowStatusModal(false);
      return;
    }

    const statusUpdate = {
      id: complaint.timeline.length + 1,
      date: new Date().toISOString(),
      status: newStatus,
      message: `Status updated to ${newStatus}`,
      officer: user.name,
      type: 'status'
    };

    setComplaint(prev => ({
      ...prev,
      status: newStatus,
      timeline: [...prev.timeline, statusUpdate],
      lastUpdated: new Date().toISOString()
    }));

    setShowStatusModal(false);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString();
  };

  const getFileIcon = (type) => {
    switch (type) {
      case 'image':
        return (
          <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
            <path d="M6.002 5.5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0z"/>
            <path d="M2.002 1a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V3a2 2 0 0 0-2-2h-12zm12 1a1 1 0 0 1 1 1v6.5l-3.777-1.947a.5.5 0 0 0-.577.093l-3.71 3.71-2.66-1.772a.5.5 0 0 0-.63.062L1.002 12V3a1 1 0 0 1 1-1h12z"/>
          </svg>
        );
      default:
        return (
          <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
            <path d="M14 4.5V14a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V2a2 2 0 0 1 2-2h5.5L14 4.5zm-3 0A1.5 1.5 0 0 1 9.5 3V1H4a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1V4.5h-2z"/>
          </svg>
        );
    }
  };

  if (loading) {
    return (
      <div className="details-page">
        <div className="container">
          <div className="loading-state">
            <div className="loading-spinner"></div>
            <p>Loading complaint details...</p>
          </div>
        </div>
      </div>
    );
  }

  if (!complaint) {
    return (
      <div className="details-page">
        <div className="container">
          <div className="error-state">
            <h2>Complaint Not Found</h2>
            <p>The complaint you're looking for doesn't exist or you don't have permission to view it.</p>
            <button className="btn btn-primary" onClick={() => navigate(-1)}>
              Go Back
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="details-page">
      <div className="container">
        <div className="details-header">
          <button className="back-button" onClick={() => navigate(-1)}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
              <path fillRule="evenodd" d="M15 8a.5.5 0 0 0-.5-.5H2.707l3.147-3.146a.5.5 0 1 0-.708-.708l-4 4a.5.5 0 0 0 0 .708l4 4a.5.5 0 0 0 .708-.708L2.707 8.5H14.5A.5.5 0 0 0 15 8z"/>
            </svg>
            Back
          </button>
          <div className="header-info">
            <h1 className="complaint-title">{complaint.title}</h1>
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
            </div>
          </div>
          <div className="header-status">
            <span className={`badge ${getStatusBadge(complaint.status)} badge-large`}>
              {complaint.status}
            </span>
            {canManageComplaint() && (
              <button 
                className="btn btn-outline btn-small"
                onClick={() => setShowStatusModal(true)}
              >
                Update Status
              </button>
            )}
          </div>
        </div>

        <div className="details-content">
          <div className="main-content">
            <div className="complaint-info-card">
              <h3>Complaint Details</h3>
              <div className="info-grid">
                <div className="info-item">
                  <label>Submitted By:</label>
                  <span>{complaint.isAnonymous ? 'Anonymous' : complaint.submitterName}</span>
                </div>
                <div className="info-item">
                  <label>Submitted Date:</label>
                  <span>{formatDate(complaint.submittedDate)}</span>
                </div>
                <div className="info-item">
                  <label>Last Updated:</label>
                  <span>{formatDate(complaint.lastUpdated)}</span>
                </div>
                <div className="info-item">
                  <label>Assigned Officer:</label>
                  <span>{complaint.assignedOfficer}</span>
                </div>
              </div>
              
              <div className="description-section">
                <h4>Description</h4>
                <p className="description-text">{complaint.description}</p>
              </div>

              {complaint.attachments && complaint.attachments.length > 0 && (
                <div className="attachments-section">
                  <h4>Attachments</h4>
                  <div className="attachments-list">
                    {complaint.attachments.map((file, index) => (
                      <div key={index} className="attachment-item">
                        <div className="attachment-icon">
                          {getFileIcon(file.type)}
                        </div>
                        <div className="attachment-info">
                          <span className="attachment-name">{file.name}</span>
                          <span className="attachment-size">{file.size}</span>
                        </div>
                        <button className="attachment-download">
                          <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor">
                            <path d="M.5 9.9a.5.5 0 0 1 .5.5v2.5a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-2.5a.5.5 0 0 1 1 0v2.5a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2v-2.5a.5.5 0 0 1 .5-.5z"/>
                            <path d="M7.646 11.854a.5.5 0 0 0 .708 0l3-3a.5.5 0 0 0-.708-.708L8.5 10.293V1.5a.5.5 0 0 0-1 0v8.793L5.354 8.146a.5.5 0 1 0-.708.708l3 3z"/>
                          </svg>
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="timeline-card">
              <h3>Timeline & Comments</h3>
              <div className="timeline">
                {complaint.timeline.map((item) => (
                  <div key={item.id} className={`timeline-item ${item.type}`}>
                    <div className={`timeline-marker ${item.status ? getStatusColor(item.status) : 'comment'}`}>
                      <div className="timeline-dot"></div>
                    </div>
                    <div className="timeline-content">
                      <div className="timeline-header">
                        {item.status && (
                          <span className={`timeline-status ${getStatusColor(item.status)}`}>
                            {item.status}
                          </span>
                        )}
                        <span className="timeline-date">{formatDate(item.date)}</span>
                      </div>
                      <p className="timeline-message">{item.message}</p>
                      <span className="timeline-officer">By: {item.officer}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {canManageComplaint() && (
              <div className="add-comment-card">
                <h3>Add Comment</h3>
                <div className="comment-form">
                  <textarea
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                    placeholder="Add a comment or update for the complainant..."
                    className="comment-textarea"
                    rows="4"
                  />
                  <div className="comment-actions">
                    <button 
                      className="btn btn-primary"
                      onClick={handleAddComment}
                      disabled={!newComment.trim()}
                    >
                      Add Comment
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Status Update Modal */}
        {showStatusModal && (
          <div className="modal-overlay" onClick={() => setShowStatusModal(false)}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <div className="modal-header">
                <h3>Update Status</h3>
                <button 
                  className="modal-close"
                  onClick={() => setShowStatusModal(false)}
                >
                  ×
                </button>
              </div>
              <div className="modal-body">
                <div className="form-group">
                  <label className="form-label">New Status</label>
                  <select
                    value={newStatus}
                    onChange={(e) => setNewStatus(e.target.value)}
                    className="form-select"
                  >
                    <option value="Pending">Pending</option>
                    <option value="Under Review">Under Review</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Resolved">Resolved</option>
                    <option value="Rejected">Rejected</option>
                  </select>
                </div>
              </div>
              <div className="modal-actions">
                <button 
                  className="btn btn-outline"
                  onClick={() => setShowStatusModal(false)}
                >
                  Cancel
                </button>
                <button 
                  className="btn btn-primary"
                  onClick={handleStatusUpdate}
                >
                  Update Status
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ComplaintDetailsPage;
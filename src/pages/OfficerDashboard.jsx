import React, { useState, useEffect } from 'react';
import SummaryCards from '../components/SummaryCards.jsx';
import ComplaintTable from '../components/ComplaintTable.jsx';
import './OfficerDashboard.css';

const OfficerDashboard = ({ user }) => {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate API call to fetch complaints for officer's category
    setTimeout(() => {
      const mockComplaints = [];
      
      // Filter complaints for officer's category
      const filteredComplaints = mockComplaints.filter(
        complaint => complaint.category === user.category
      );
      
      setComplaints(filteredComplaints);
      setLoading(false);
    }, 1000);
  }, [user]);

  const getStats = () => {
    return {
      total: complaints.length,
      pending: complaints.filter(c => c.status.toLowerCase() === 'pending').length,
      inProgress: complaints.filter(c => c.status.toLowerCase() === 'in progress').length,
      resolved: complaints.filter(c => c.status.toLowerCase() === 'resolved').length,
      closed: complaints.filter(c => c.status.toLowerCase() === 'closed').length
    };
  };

  const getNewComplaintsCount = () => {
    const now = new Date();
    return complaints.filter(complaint => {
      const complaintDate = new Date(complaint.submittedDate);
      const diffTime = Math.abs(now - complaintDate);
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      return diffDays <= 2;
    }).length;
  };

  const getStatusStats = () => {
    const statuses = {};
    complaints.forEach(complaint => {
      if (statuses[complaint.status]) {
        statuses[complaint.status]++;
      } else {
        statuses[complaint.status] = 1;
      }
    });
    const result = Object.entries(statuses).map(([status, count]) => ({
      status,
      count
    })).sort((a, b) => b.count - a.count);
    
    console.log('Status Stats:', result); // Debug log
    return result;
  };

  if (loading) {
    return (
      <div className="dashboard-page">
        <div className="container">
          <div className="loading-state">
            <div className="loading-spinner"></div>
            <p>Loading complaints...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard-page officer-dashboard">
      <div className="container">
        <div className="dashboard-header">
          <div className="header-content">
            <h1 className="dashboard-title">Officer Dashboard</h1>
            <p className="dashboard-subtitle">
              Welcome back, {user.name}! Managing complaints for <strong>{user.category}</strong> category.
            </p>
          </div>
          <div className="header-stats">
            <div className="stat-badge">
              <span className="stat-number">{getNewComplaintsCount()}</span>
              <span className="stat-label">New Complaints</span>
            </div>
          </div>
        </div>

        <SummaryCards stats={getStats()} />

        <div className="dashboard-content">
          <div className="main-content">
            <div className="complaints-section">
              <div className="section-header">
                <h2 className="section-title">All Complaints - {user.category}</h2>
                <p className="section-subtitle">
                  Manage and respond to complaints in your assigned category
                </p>
              </div>

              {complaints.length === 0 ? (
                <div className="empty-state">
                  <div className="empty-state-content">
                    <svg width="64" height="64" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12,2A10,10 0 0,1 22,12A10,10 0 0,1 12,22A10,10 0 0,1 2,12A10,10 0 0,1 12,2M12,17A1.5,1.5 0 0,1 10.5,15.5A1.5,1.5 0 0,1 12,14A1.5,1.5 0 0,1 13.5,15.5A1.5,1.5 0 0,1 12,17M12,10.5C12.8,10.5 13.5,9.8 13.5,9C13.5,8.2 12.8,7.5 12,7.5C11.2,7.5 10.5,8.2 10.5,9C10.5,9.8 11.2,10.5 12,10.5Z" />
                    </svg>
                    <h3>No Complaints Assigned</h3>
                    <p>There are currently no complaints assigned to your category. Check back later for new submissions.</p>
                  </div>
                </div>
              ) : (
                <ComplaintTable 
                  complaints={complaints}
                  userRole="officer"
                  showFilters={true}
                  showSearch={true}
                />
              )}
            </div>
          </div>

          <div className="sidebar">
            <div className="status-breakdown-card">
              <h3>Status Breakdown</h3>
              <p className="card-subtitle">Distribution of complaints by current status</p>
              
              <div className="status-stats">
                {complaints.length === 0 ? (
                  <div className="no-data-status">
                    <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12,2A10,10 0 0,1 22,12A10,10 0 0,1 12,22A10,10 0 0,1 2,12A10,10 0 0,1 12,2M12,17A1.5,1.5 0 0,1 10.5,15.5A1.5,1.5 0 0,1 12,14A1.5,1.5 0 0,1 13.5,15.5A1.5,1.5 0 0,1 12,17M12,10.5C12.8,10.5 13.5,9.8 13.5,9C13.5,8.2 12.8,7.5 12,7.5C11.2,7.5 10.5,8.2 10.5,9C10.5,9.8 11.2,10.5 12,10.5Z" />
                    </svg>
                    <p>No complaints assigned yet</p>
                  </div>
                ) : (
                  getStatusStats().map(({ status, count }) => (
                    <div key={status} className="status-item">
                      <div className="status-info">
                        <span className="status-name">{status}</span>
                        <span className="status-count">{count}</span>
                      </div>
                      <div className="status-bar">
                        <div 
                          className="status-fill"
                          style={{ width: `${(count / complaints.length) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OfficerDashboard;
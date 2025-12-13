import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import SummaryCards from '../components/SummaryCards';
import ComplaintTable from '../components/ComplaintTable';
import './ComplainantDashboard.css';

const ComplainantDashboard = ({ user }) => {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate API call to fetch user's complaints
    setTimeout(() => {
      const mockComplaints = [
        {
          id: 1,
          title: 'Library WiFi Connection Issues',
          category: 'IT Services',
          department: 'IT Department',
          status: 'In Progress',
          submittedDate: '2024-12-10',
          lastUpdated: '2024-12-12',
          description: 'The WiFi connection in the main library is frequently dropping.',
          isAnonymous: false,
          submitterName: user.name,
          submitterId: user.id
        },
        {
          id: 2,
          title: 'Course Registration System Error',
          category: 'Academic Issues',
          department: 'Registrar Office',
          status: 'Resolved',
          submittedDate: '2024-12-05',
          lastUpdated: '2024-12-08',
          description: 'Unable to register for required courses due to system error.',
          isAnonymous: false,
          submitterName: user.name,
          submitterId: user.id
        },
        {
          id: 3,
          title: 'Cafeteria Food Quality',
          category: 'Administrative Services',
          department: 'Student Affairs',
          status: 'Under Review',
          submittedDate: '2024-12-08',
          lastUpdated: '2024-12-09',
          description: 'Concerns about food quality and hygiene in the main cafeteria.',
          isAnonymous: true,
          submitterId: user.id
        },
        {
          id: 4,
          title: 'Broken Air Conditioning in Lecture Hall',
          category: 'Infrastructure',
          department: 'Facilities Management',
          status: 'Pending',
          submittedDate: '2024-12-12',
          lastUpdated: '2024-12-12',
          description: 'Air conditioning unit in Lecture Hall B is not working properly.',
          isAnonymous: false,
          submitterName: user.name,
          submitterId: user.id
        }
      ];
      
      setComplaints(mockComplaints);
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

  if (loading) {
    return (
      <div className="dashboard-page">
        <div className="container">
          <div className="loading-state">
            <div className="loading-spinner"></div>
            <p>Loading your complaints...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard-page complainant-dashboard">
      <div className="container">
        <div className="dashboard-header">
          <div className="header-content">
            <h1 className="dashboard-title">My Complaints</h1>
            <p className="dashboard-subtitle">
              Welcome back, {user.name}! Here's an overview of your submitted complaints.
            </p>
          </div>
          <div className="header-actions">
            <Link to="/submit-complaint" className="btn btn-primary">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                <path d="M8 4a.5.5 0 0 1 .5.5v3h3a.5.5 0 0 1 0 1h-3v3a.5.5 0 0 1-1 0v-3h-3a.5.5 0 0 1 0-1h3v-3A.5.5 0 0 1 8 4z"/>
              </svg>
              Submit New Complaint
            </Link>
            <Link to="/track-complaint" className="btn btn-outline">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                <path d="M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001c.03.04.062.078.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1.007 1.007 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0z"/>
              </svg>
              Track Complaint
            </Link>
          </div>
        </div>

        <SummaryCards stats={getStats()} />

        <div className="dashboard-content">
          <div className="complaints-section">
            <div className="section-header">
              <h2 className="section-title">Your Complaints</h2>
              <p className="section-subtitle">
                Track the progress of all your submitted complaints
              </p>
            </div>

            {complaints.length === 0 ? (
              <div className="empty-state">
                <div className="empty-state-content">
                  <svg width="64" height="64" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M14,2H6A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8L14,2M18,20H6V4H13V9H18V20Z" />
                  </svg>
                  <h3>No Complaints Yet</h3>
                  <p>You haven't submitted any complaints yet. Click the button below to submit your first complaint.</p>
                  <Link to="/submit-complaint" className="btn btn-primary">
                    Submit Your First Complaint
                  </Link>
                </div>
              </div>
            ) : (
              <ComplaintTable 
                complaints={complaints}
                userRole="complainant"
                showFilters={true}
                showSearch={true}
              />
            )}
          </div>

          <div className="quick-actions">
            <div className="quick-actions-card">
              <h3>Quick Actions</h3>
              <div className="action-buttons">
                <Link to="/submit-complaint" className="action-button">
                  <div className="action-icon">
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
                      <path d="M10 5a1 1 0 011 1v3h3a1 1 0 110 2h-3v3a1 1 0 11-2 0v-3H6a1 1 0 110-2h3V6a1 1 0 011-1z"/>
                    </svg>
                  </div>
                  <div className="action-content">
                    <div className="action-title">Submit New Complaint</div>
                    <div className="action-description">Report a new issue or concern</div>
                  </div>
                </Link>

                <Link to="/track-complaint" className="action-button">
                  <div className="action-icon">
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
                      <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                    </svg>
                  </div>
                  <div className="action-content">
                    <div className="action-title">Track by Reference</div>
                    <div className="action-description">Check status with reference number</div>
                  </div>
                </Link>
              </div>
            </div>

            <div className="tips-card">
              <h3>Tips for Better Complaints</h3>
              <ul className="tips-list">
                <li>Provide detailed descriptions of the issue</li>
                <li>Include relevant dates and locations</li>
                <li>Attach supporting documents when possible</li>
                <li>Choose the most appropriate category</li>
                <li>Check your email for updates regularly</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ComplainantDashboard;
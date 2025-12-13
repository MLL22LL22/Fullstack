import React, { useState, useEffect } from 'react';
import SummaryCards from '../components/SummaryCards';
import ComplaintTable from '../components/ComplaintTable';
import './OfficerDashboard.css';

const OfficerDashboard = ({ user }) => {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate API call to fetch complaints for officer's category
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
          submitterName: 'John Doe',
          submitterId: 1,
          assignedOfficer: user.id
        },
        {
          id: 5,
          title: 'Computer Lab Software Issues',
          category: 'IT Services',
          department: 'IT Department',
          status: 'Pending',
          submittedDate: '2024-12-12',
          lastUpdated: '2024-12-12',
          description: 'Several computers in Lab A have outdated software that needs updating.',
          isAnonymous: false,
          submitterName: 'Sarah Wilson',
          submitterId: 5,
          assignedOfficer: user.id
        },
        {
          id: 6,
          title: 'Network Printer Not Working',
          category: 'IT Services',
          department: 'IT Department',
          status: 'Under Review',
          submittedDate: '2024-12-11',
          lastUpdated: '2024-12-11',
          description: 'The network printer in the faculty office is not responding.',
          isAnonymous: true,
          assignedOfficer: user.id
        },
        {
          id: 7,
          title: 'Email System Slow Performance',
          category: 'IT Services',
          department: 'IT Department',
          status: 'Resolved',
          submittedDate: '2024-12-08',
          lastUpdated: '2024-12-10',
          description: 'University email system is running very slowly.',
          isAnonymous: false,
          submitterName: 'Dr. Michael Brown',
          submitterId: 7,
          assignedOfficer: user.id
        },
        {
          id: 8,
          title: 'Campus Website Loading Issues',
          category: 'IT Services',
          department: 'IT Department',
          status: 'In Progress',
          submittedDate: '2024-12-09',
          lastUpdated: '2024-12-11',
          description: 'The main university website is loading very slowly or not at all.',
          isAnonymous: false,
          submitterName: 'Lisa Anderson',
          submitterId: 8,
          assignedOfficer: user.id
        },
        {
          id: 9,
          title: 'Student Portal Login Issues',
          category: 'IT Services',
          department: 'IT Department',
          status: 'Pending',
          submittedDate: '2024-12-12',
          lastUpdated: '2024-12-12',
          description: 'Students cannot log into the student portal to access their grades.',
          isAnonymous: false,
          submitterName: 'Ahmed Hassan',
          submitterId: 9,
          assignedOfficer: user.id
        },
        {
          id: 10,
          title: 'Database Server Maintenance',
          category: 'IT Services',
          department: 'IT Department',
          status: 'Resolved',
          submittedDate: '2024-12-06',
          lastUpdated: '2024-12-08',
          description: 'Database server needs scheduled maintenance for performance optimization.',
          isAnonymous: false,
          submitterName: 'IT Admin',
          submitterId: 10,
          assignedOfficer: user.id
        },
        {
          id: 11,
          title: 'Video Conferencing System Down',
          category: 'IT Services',
          department: 'IT Department',
          status: 'Under Review',
          submittedDate: '2024-12-11',
          lastUpdated: '2024-12-11',
          description: 'The video conferencing system is not working for online classes.',
          isAnonymous: false,
          submitterName: 'Prof. Maria Garcia',
          submitterId: 11,
          assignedOfficer: user.id
        },
        {
          id: 12,
          title: 'Backup System Failure',
          category: 'IT Services',
          department: 'IT Department',
          status: 'Pending',
          submittedDate: '2024-12-12',
          lastUpdated: '2024-12-12',
          description: 'The automated backup system failed last night.',
          isAnonymous: true,
          assignedOfficer: user.id
        },
        {
          id: 13,
          title: 'Software License Renewal',
          category: 'IT Services',
          department: 'IT Department',
          status: 'Resolved',
          submittedDate: '2024-12-05',
          lastUpdated: '2024-12-07',
          description: 'Need to renew software licenses for the computer labs.',
          isAnonymous: false,
          submitterName: 'Lab Manager',
          submitterId: 13,
          assignedOfficer: user.id
        },
        {
          id: 14,
          title: 'Network Security Update',
          category: 'IT Services',
          department: 'IT Department',
          status: 'In Progress',
          submittedDate: '2024-12-10',
          lastUpdated: '2024-12-12',
          description: 'Security patches need to be applied to all network devices.',
          isAnonymous: false,
          submitterName: 'Security Team',
          submitterId: 14,
          assignedOfficer: user.id
        },
        {
          id: 15,
          title: 'Mobile App Crashes',
          category: 'IT Services',
          department: 'IT Department',
          status: 'Under Review',
          submittedDate: '2024-12-11',
          lastUpdated: '2024-12-11',
          description: 'The university mobile app keeps crashing on Android devices.',
          isAnonymous: false,
          submitterName: 'Student Representative',
          submitterId: 15,
          assignedOfficer: user.id
        }
      ];
      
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
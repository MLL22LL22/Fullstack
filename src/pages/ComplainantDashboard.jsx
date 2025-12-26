import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios'; // አክሲዮስን መጫንና መጥራት ያስፈልጋል
import SummaryCards from '../components/SummaryCards.jsx';
import ComplaintTable from '../components/ComplaintTable.jsx';
import './ComplainantDashboard.css';

const ComplainantDashboard = ({ user }) => {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchComplaints = async () => {
      try {
        setLoading(true);
        // 1. ባክኤንድህ ላይ የሰራነውን API አድራሻ ይጠራል
        // ማሳሰቢያ፡ Login ስታደርግ Token ካለህ እሱን መጠቀም አለብህ
        const token = localStorage.getItem('token'); 
        
        const response = await axios.get('http://localhost:8080/api/v1/compliant/', {
          headers: {
            'Authorization': `Bearer ${token}` // ሴኪውሪቲ ካለህ ይህ ያስፈልጋል
          }
        });

        // 2. ባክኤንድህ የሚመልሰው ዳታ {"success":true, "data": [...]} ስለሆነ
        // በ .data.data አድርገን ዝርዝሩን እንቀበላለን
        if (response.data && response.data.success) {
          setComplaints(response.data.data);
        }
      } catch (err) {
        console.error("ዳታ ለማምጣት አልተቻለም:", err);
        setError("Complaints ማምጣት አልተቻለም። እባክህ ባክኤንድህ መስራቱን አረጋግጥ።");
      } finally {
        setLoading(false);
      }
    };

    if (user) {
      fetchComplaints();
    }
  }, [user]);

  const getStats = () => {
    return {
      total: complaints.length,
      pending: complaints.filter(c => c.status?.toLowerCase() === 'pending').length,
      inProgress: complaints.filter(c => c.status?.toLowerCase() === 'in progress').length,
      resolved: complaints.filter(c => c.status?.toLowerCase() === 'resolved').length,
      closed: complaints.filter(c => c.status?.toLowerCase() === 'closed').length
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
        {error && <div className="alert alert-danger">{error}</div>}
        
        <div className="dashboard-header">
          <div className="header-content">
            <h1 className="dashboard-title">My Complaints</h1>
            <h1 className="dashboard-subtitle">
              Welcome back, {user?.name || 'User'}! Here's an overview of your submitted complaints.
            </h1>
          </div>
          <div className="header-actions">
            <Link to="/submit-complaint" className="btn btn-primary">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                <path d="M8 4a.5.5 0 0 1 .5.5v3h3a.5.5 0 0 1 0 1h-3v3a.5.5 0 0 1-1 0v-3h-3a.5.5 0 0 1 0-1h3v-3A.5.5 0 0 1 8 4z"/>
              </svg>
              Submit New Complaint
            </Link>
          </div>
        </div>

        <SummaryCards stats={getStats()} />

        <div className="dashboard-content">
          <div className="complaints-section">
            {complaints.length === 0 ? (
              <div className="empty-state">
                <div className="empty-state-content">
                  <h3>No Complaints Yet</h3>
                  <p>You haven't submitted any complaints yet.</p>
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
        </div>
      </div>
    </div>
  );
};

export default ComplainantDashboard;
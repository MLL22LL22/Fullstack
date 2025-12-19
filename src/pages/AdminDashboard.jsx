import React, { useState, useEffect } from 'react';
import SummaryCards from '../components/SummaryCards.jsx';
import ComplaintTable from '../components/ComplaintTable.jsx';
import './AdminDashboard.css';

const AdminDashboard = ({ user }) => {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate API call to fetch all complaints
    setTimeout(() => {
      const mockComplaints = [];
      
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

  const getCategoryStats = () => {
    const categories = {};
    complaints.forEach(complaint => {
      if (categories[complaint.category]) {
        categories[complaint.category]++;
      } else {
        categories[complaint.category] = 1;
      }
    });
    return Object.entries(categories).map(([category, count]) => ({
      category,
      count
    })).sort((a, b) => b.count - a.count);
  };

  const getDepartmentStats = () => {
    const departments = {};
    complaints.forEach(complaint => {
      if (departments[complaint.department]) {
        departments[complaint.department]++;
      } else {
        departments[complaint.department] = 1;
      }
    });
    return Object.entries(departments).map(([department, count]) => ({
      department,
      count
    })).sort((a, b) => b.count - a.count);
  };



  if (loading) {
    return (
      <div className="dashboard-page">
        <div className="container">
          <div className="loading-state">
            <div className="loading-spinner"></div>
            <p>Loading system overview...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard-page admin-dashboard">
      <div className="container">
        <div className="dashboard-header">
          <div className="header-content">
            <h1 className="dashboard-title">Admin Dashboard</h1>
            <p className="dashboard-subtitle">
              Welcome back, {user.name}! System-wide complaint management and oversight.
            </p>
          </div>

        </div>

        <SummaryCards stats={getStats()} />

        <div className="dashboard-content">
          <div className="main-content">
            <div className="complaints-section">
              <div className="section-header">
                <h2 className="section-title">All Complaints</h2>
                <p className="section-subtitle">
                  System-wide complaint management and monitoring
                </p>
              </div>

              <ComplaintTable 
                complaints={complaints}
                userRole="admin"
                showFilters={true}
                showSearch={true}
              />
            </div>
          </div>

          <div className="sidebar">
            <div className="analytics-card">
              <h3>Category Breakdown</h3>
              <div className="category-stats">
                {getCategoryStats().map(({ category, count }) => (
                  <div key={category} className="category-item">
                    <div className="category-info">
                      <span className="category-name">{category}</span>
                      <span className="category-count">{count}</span>
                    </div>
                    <div className="category-bar">
                      <div 
                        className="category-fill"
                        style={{ width: `${(count / complaints.length) * 100}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="department-card">
              <h3>Department Workload</h3>
              <div className="department-stats">
                {getDepartmentStats().slice(0, 5).map(({ department, count }) => (
                  <div key={department} className="department-item">
                    <span className="department-name">{department}</span>
                    <span className="department-count">{count}</span>
                  </div>
                ))}
              </div>
            </div>




          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
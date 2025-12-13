import React, { useState, useEffect } from 'react';
import SummaryCards from '../components/SummaryCards';
import ComplaintTable from '../components/ComplaintTable';
import './AdminDashboard.css';

const AdminDashboard = ({ user }) => {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate API call to fetch all complaints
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
          submitterId: 1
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
          submitterName: 'Jane Smith',
          submitterId: 2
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
          isAnonymous: true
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
          submitterName: 'Mike Johnson',
          submitterId: 4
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
          submitterId: 5
        },
        {
          id: 6,
          title: 'Library Book Shortage',
          category: 'Library Services',
          department: 'Library',
          status: 'In Progress',
          submittedDate: '2024-12-11',
          lastUpdated: '2024-12-11',
          description: 'Not enough copies of required textbooks available for students.',
          isAnonymous: false,
          submitterName: 'Dr. Emily Davis',
          submitterId: 6
        },
        {
          id: 7,
          title: 'Parking Space Issues',
          category: 'Infrastructure',
          department: 'Facilities Management',
          status: 'Under Review',
          submittedDate: '2024-12-09',
          lastUpdated: '2024-12-10',
          description: 'Insufficient parking spaces for faculty and staff.',
          isAnonymous: false,
          submitterName: 'Prof. Robert Lee',
          submitterId: 7
        },
        {
          id: 8,
          title: 'Student ID Card System Down',
          category: 'Administrative Services',
          department: 'Student Affairs',
          status: 'Resolved',
          submittedDate: '2024-12-07',
          lastUpdated: '2024-12-09',
          description: 'Unable to print new student ID cards due to system failure.',
          isAnonymous: false,
          submitterName: 'Lisa Anderson',
          submitterId: 8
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
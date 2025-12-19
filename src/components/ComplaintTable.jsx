import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './ComplaintTable.css';

const ComplaintTable = ({ 
  complaints, 
  userRole, 
  showFilters = true, 
  showSearch = true,
  onStatusFilter,
  onCategoryFilter 
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');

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

  const isNewComplaint = (date) => {
    const complaintDate = new Date(date);
    const now = new Date();
    const diffTime = Math.abs(now - complaintDate);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays <= 2; // Consider complaints from last 2 days as "new"
  };

  const filteredComplaints = complaints.filter(complaint => {
    const matchesSearch = complaint.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         complaint.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         (complaint.submitterName && complaint.submitterName.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesStatus = !statusFilter || complaint.status.toLowerCase() === statusFilter.toLowerCase();
    const matchesCategory = !categoryFilter || complaint.category === categoryFilter;
    
    return matchesSearch && matchesStatus && matchesCategory;
  });

  const handleStatusFilterChange = (status) => {
    setStatusFilter(status);
    if (onStatusFilter) onStatusFilter(status);
  };

  const handleCategoryFilterChange = (category) => {
    setCategoryFilter(category);
    if (onCategoryFilter) onCategoryFilter(category);
  };

  const categories = [...new Set(complaints.map(c => c.category))];
  const statuses = [...new Set(complaints.map(c => c.status))];

  const getTableColumns = () => {
    const baseColumns = ['Title', 'Category', 'Status', 'Date', 'Actions'];
    
    if (userRole === 'admin') {
      return ['Title', 'User', 'Category', 'Department', 'Status', 'Date', 'Actions'];
    } else if (userRole === 'officer') {
      return ['Title', 'User', 'Status', 'Date', 'Actions'];
    }
    
    return baseColumns;
  };

  return (
    <div className="complaint-table-container">
      {(showSearch || showFilters) && (
        <div className="table-controls">
          {showSearch && (
            <div className="search-control">
              <div className="search-input-wrapper">
                <svg className="search-icon" width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                  <path d="M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001c.03.04.062.078.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1.007 1.007 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0z"/>
                </svg>
                <input
                  type="text"
                  placeholder="Search complaints..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="search-input"
                />
              </div>
            </div>
          )}
          
          {showFilters && (
            <div className="filter-controls">
              <select
                value={statusFilter}
                onChange={(e) => handleStatusFilterChange(e.target.value)}
                className="filter-select"
              >
                <option value="">All Statuses</option>
                {statuses.map(status => (
                  <option key={status} value={status}>{status}</option>
                ))}
              </select>
              
              {userRole === 'admin' && (
                <select
                  value={categoryFilter}
                  onChange={(e) => handleCategoryFilterChange(e.target.value)}
                  className="filter-select"
                >
                  <option value="">All Categories</option>
                  {categories.map(category => (
                    <option key={category} value={category}>{category}</option>
                  ))}
                </select>
              )}
            </div>
          )}
        </div>
      )}

      <div className="table-wrapper">
        <table className="table complaint-table">
          <thead>
            <tr>
              {getTableColumns().map(column => (
                <th key={column}>{column}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filteredComplaints.length === 0 ? (
              <tr>
                <td colSpan={getTableColumns().length} className="no-data">
                  <div className="no-data-content">
                    <svg width="48" height="48" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,17A1.5,1.5 0 0,1 10.5,15.5A1.5,1.5 0 0,1 12,14A1.5,1.5 0 0,1 13.5,15.5A1.5,1.5 0 0,1 12,17M12,10.5C12.8,10.5 13.5,9.8 13.5,9C13.5,8.2 12.8,7.5 12,7.5C11.2,7.5 10.5,8.2 10.5,9C10.5,9.8 11.2,10.5 12,10.5Z" />
                    </svg>
                    <p>No complaints found</p>
                  </div>
                </td>
              </tr>
            ) : (
              filteredComplaints.map(complaint => (
                <tr 
                  key={complaint.id} 
                  className={isNewComplaint(complaint.submittedDate) ? 'table-row-new' : ''}
                >
                  <td>
                    <div className="complaint-title-cell">
                      <span className="complaint-title-text">{complaint.title}</span>
                      {isNewComplaint(complaint.submittedDate) && (
                        <span className="badge badge-new">New</span>
                      )}
                    </div>
                  </td>
                  
                  {(userRole === 'admin' || userRole === 'officer') && (
                    <td>
                      {complaint.isAnonymous ? (
                        <span className="anonymous-user">Anonymous</span>
                      ) : (
                        complaint.submitterName || 'N/A'
                      )}
                    </td>
                  )}
                  
                  <td>{complaint.category}</td>
                  
                  {userRole === 'admin' && (
                    <td>{complaint.department}</td>
                  )}
                  
                  <td>
                    <span className={`badge ${getStatusBadge(complaint.status)}`}>
                      {complaint.status}
                    </span>
                  </td>
                  
                  <td>{new Date(complaint.submittedDate).toLocaleDateString()}</td>
                  
                  <td>
                    <Link 
                      to={`/complaint/${complaint.id}`}
                      className="btn btn-outline btn-small"
                    >
                      View Details
                    </Link>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {filteredComplaints.length > 0 && (
        <div className="table-footer">
          <span className="results-count">
            Showing {filteredComplaints.length} of {complaints.length} complaints
          </span>
        </div>
      )}
    </div>
  );
};

export default ComplaintTable;
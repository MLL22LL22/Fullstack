import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import ProfileDropdown from './ProfileDropdown';
import './Navbar.css';

const Navbar = ({ user, onLogout }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    onLogout();
    navigate('/');
  };

  const getNavItems = () => {
    if (!user) {
      return (
        <>
          <Link to="/submit-complaint" className="nav-link">Submit Complaint</Link>
          <Link to="/track-complaint" className="nav-link">Track Complaint</Link>
          <Link to="/login" className="nav-link">Login</Link>
        </>
      );
    }

    switch (user.role) {
      case 'complainant':
        return (
          <>
            <Link to="/submit-complaint" className="nav-link">Submit Complaint</Link>
            <Link to="/track-complaint" className="nav-link">Track Complaint</Link>
            <Link to="/complainant-dashboard" className="nav-link">My Complaints</Link>
            <ProfileDropdown user={user} onLogout={handleLogout} />
          </>
        );
      case 'officer':
        return (
          <>
            <Link to="/officer-dashboard" className="nav-link">My Complaints</Link>
            <ProfileDropdown user={user} onLogout={handleLogout} />
          </>
        );
      case 'admin':
        return (
          <>
            <Link to="/admin-dashboard" className="nav-link">All Complaints</Link>
            <ProfileDropdown user={user} onLogout={handleLogout} />
          </>
        );
      default:
        return null;
    }
  };

  return (
    <nav className="navbar">
      <div className="container">
        <div className="navbar-content">
          <div className="navbar-left">
            <Link to="/" className="navbar-brand">
              <div className="brand-content">
                <div className="brand-logo">BDU</div>
                <div className="brand-text">
                  <div className="brand-title">UCMS</div>
                  <div className="brand-subtitle">Bahir Dar University</div>
                </div>
              </div>
            </Link>
            {user && user.role === 'officer' && (
              <div className="role-badge">Officer - {user.category}</div>
            )}
          </div>
          
          <div className="navbar-nav">
            <Link to="/" className="nav-link">Home</Link>
            {getNavItems()}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
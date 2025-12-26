import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import ProfileDropdown from './ProfileDropdown.jsx';
import './Navbar.css';

const Navbar = ({ user, onLogout, onToggleProfile, onToggleSettings }) => {
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    onLogout();
    navigate('/');
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  const getNavItems = () => {
    if (!user) {
      return (
        <>
          <Link to="/submit-complaint" className="nav-link">Submit Complaint</Link>
          <Link to="/track-complaint" className="nav-link">Track Complaint</Link>
          <Link to="/login" className="nav-link">Sign In</Link>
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
            <ProfileDropdown user={user} onLogout={handleLogout} onToggleProfile={onToggleProfile} onToggleSettings={onToggleSettings} />
          </>
        );
      case 'officer':
        return (
          <>
            <Link to="/officer-dashboard" className="nav-link">Review Complaints</Link>
            <ProfileDropdown user={user} onLogout={handleLogout} onToggleProfile={onToggleProfile} onToggleSettings={onToggleSettings} />
          </>
        );
      case 'admin':
        return (
          <>
            <Link to="/admin-dashboard" className="nav-link">All Complaints</Link>
            <Link to="/admin/users" className="nav-link">Manage Users</Link>
            <ProfileDropdown user={user} onLogout={handleLogout} onToggleProfile={onToggleProfile} onToggleSettings={onToggleSettings} />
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
          <button 
            className={`hamburger-menu ${isMobileMenuOpen ? 'active' : ''}`}
            onClick={toggleMobileMenu}
            aria-label="Toggle menu"
          >
            <span className="hamburger-line"></span>
            <span className="hamburger-line"></span>
            <span className="hamburger-line"></span>
          </button>
          
          <div className="navbar-left">
            <Link to="/" className="navbar-brand" onClick={closeMobileMenu}>
              <div className="brand-content">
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
          
          <div className={`navbar-nav ${isMobileMenuOpen ? 'mobile-open' : ''}`}>
            <Link to="/" className="nav-link" onClick={closeMobileMenu}>Home</Link>
            {getNavItems()}
          </div>
        </div>
        
        <div 
          className={`mobile-menu-overlay ${isMobileMenuOpen ? 'active' : ''}`}
          onClick={closeMobileMenu}
        ></div>
      </div>
    </nav>
  );
};

export default Navbar;
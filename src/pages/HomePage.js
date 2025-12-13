import React from 'react';
import { Link } from 'react-router-dom';
import './HomePage.css';

const HomePage = () => {
  return (
    <div className="home-page">
      <div className="hero-section">
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title">University Complaint Management System</h1>
            <p className="hero-subtitle">
              Bahir Dar University's platform for submitting, tracking, and managing complaints efficiently and transparently.
            </p>
            <div className="hero-actions">
              <Link to="/submit-complaint" className="btn btn-primary btn-large">
                Submit Complaint
              </Link>
              <Link to="/track-complaint" className="btn btn-outline btn-large">
                Track Complaint
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="features-section">
        <div className="container">
          <h2 className="section-title">How It Works</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon submit-icon">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M14,2H6A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8L14,2M18,20H6V4H13V9H18V20Z" />
                </svg>
              </div>
              <h3 className="feature-title">Submit Complaint</h3>
              <p className="feature-description">
                Submit your complaint anonymously or with your details. Choose from various categories and provide detailed information.
              </p>
              <Link to="/submit-complaint" className="feature-link">
                Get Started →
              </Link>
            </div>

            <div className="feature-card">
              <div className="feature-icon track-icon">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,4A8,8 0 0,1 20,12A8,8 0 0,1 12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4M12,6A6,6 0 0,0 6,12A6,6 0 0,0 12,18A6,6 0 0,0 18,12A6,6 0 0,0 12,6M12,8A4,4 0 0,1 16,12A4,4 0 0,1 12,16A4,4 0 0,1 8,12A4,4 0 0,1 12,8Z" />
                </svg>
              </div>
              <h3 className="feature-title">Track Progress</h3>
              <p className="feature-description">
                Use your reference number to track the status of your complaint and see real-time updates from officers.
              </p>
              <Link to="/track-complaint" className="feature-link">
                Track Now →
              </Link>
            </div>

            <div className="feature-card">
              <div className="feature-icon login-icon">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12,4A4,4 0 0,1 16,8A4,4 0 0,1 12,12A4,4 0 0,1 8,8A4,4 0 0,1 12,4M12,14C16.42,14 20,15.79 20,18V20H4V18C4,15.79 7.58,14 12,14Z" />
                </svg>
              </div>
              <h3 className="feature-title">Manage Account</h3>
              <p className="feature-description">
                Login to access your dashboard, view all your complaints, and manage your account settings.
              </p>
              <Link to="/login" className="feature-link">
                Login →
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="categories-section">
        <div className="container">
          <h2 className="section-title">Complaint Categories</h2>
          <div className="categories-grid">
            <div className="category-card">
              <h4>Academic Issues</h4>
              <p>Course registration, grading, academic misconduct, curriculum concerns</p>
            </div>
            <div className="category-card">
              <h4>Administrative Services</h4>
              <p>Student services, registration office, financial aid, documentation</p>
            </div>
            <div className="category-card">
              <h4>Infrastructure</h4>
              <p>Facilities, maintenance, safety, accessibility, campus resources</p>
            </div>
            <div className="category-card">
              <h4>IT Services</h4>
              <p>Network issues, system access, technical support, online services</p>
            </div>
            <div className="category-card">
              <h4>Library Services</h4>
              <p>Book availability, study spaces, research support, digital resources</p>
            </div>
            <div className="category-card">
              <h4>Other</h4>
              <p>General concerns, suggestions, feedback not covered by other categories</p>
            </div>
          </div>
        </div>
      </div>

      <div className="info-section">
        <div className="container">
          <div className="info-content">
            <h2 className="section-title">About UCMS</h2>
            <p className="info-text">
              The University Complaint Management System (UCMS) is designed to provide a transparent, 
              efficient, and user-friendly platform for the Bahir Dar University community to voice 
              their concerns and track their resolution. Our system ensures that every complaint is 
              properly categorized, assigned to the appropriate department, and resolved in a timely manner.
            </p>
            <div className="info-stats">
              <div className="stat-item">
                <div className="stat-number">24/7</div>
                <div className="stat-label">Available</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">Fast</div>
                <div className="stat-label">Response</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">100%</div>
                <div className="stat-label">Transparent</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
import React from "react";
import { Link } from "react-router-dom";
import "./HomePage.css";

const HomePage = () => {
  return (
    <div className="home-page">

      {/* ================= HERO SECTION ================= */}
      <div className="hero-section">
        <div className="container">
          <div className="hero-logo">
            <div
              className="logo-circle"
              style={{ backgroundImage: "url(/bdu-logo.jpg)" }}
            />
          </div>

          <div className="hero-content">
            <h1 className="hero-title">
              University Complaint Management System
            </h1>
            <p className="hero-subtitle">
              Bahir Dar University's platform for submitting, tracking, and managing
              complaints efficiently and transparently.
            </p>
          </div>
        </div>
      </div>

      {/* ================= INFO / ABOUT SECTION ================= */}
      <div className="info-section">
        <div className="info-content">

          {/* LEFT IMAGE */}
          <div className="about-sidebar">
            <img
              src="/about_university.jpg"
              alt="Bahir Dar University"
              className="about-image"
            />
          </div>

          {/* RIGHT TEXT + STATS */}
          <div className="about-main">
            <h2 className="section-title">About UCMS</h2>

            <p className="info-text">
              The University Complaint Management System (UCMS) is designed to provide
              a transparent, efficient, and user-friendly platform for the Bahir Dar
              University community to voice their concerns and track their resolution.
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

      {/* ================= FEATURES SECTION ================= */}
      <div className="features-section">
        <div className="container">
          <h2 className="section-title">How It Works</h2>

          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon submit-icon">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M14,2H6A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8L14,2Z" />
                </svg>
              </div>
              <h3 className="feature-title">Submit Complaint</h3>
              <p className="feature-description">
                Submit complaints anonymously or with your details and attach
                supporting information.
              </p>
              <Link to="/submit-complaint" className="feature-link">
                Get Started →
              </Link>
            </div>

            <div className="feature-card">
              <div className="feature-icon track-icon">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12,2A10,10 0 1,0 22,12A10,10 0 0,0 12,2Z" />
                </svg>
              </div>
              <h3 className="feature-title">Track Progress</h3>
              <p className="feature-description">
                Track complaint status in real-time using your unique reference number.
              </p>
              <Link to="/track-complaint" className="feature-link">
                Track Now →
              </Link>
            </div>

            <div className="feature-card">
              <div className="feature-icon login-icon">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12,4A4,4 0 1,1 8,8A4,4 0 0,1 12,4ZM12,14C16.42,14 20,15.79 20,18V20H4V18C4,15.79 7.58,14 12,14Z" />
                </svg>
              </div>
              <h3 className="feature-title">Manage Account</h3>
              <p className="feature-description">
                Login to view your complaints, responses, and manage your profile.
              </p>
              <Link to="/login" className="feature-link">
                Login →
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* ================= CATEGORIES / TRANSPARENCY ================= */}
      <div className="categories-section">
        <div className="container">
          <h2 className="section-title">Users Categories</h2>

          <div className="categories-grid">
            <div className="category-card">
              <h4>Real-time Tracking</h4>
              <p>Monitor complaint progress with clear status updates.</p>
            </div>

            <div className="category-card">
              <h4>Public Dashboard</h4>
              <p>View statistics and resolution rates for accountability.</p>
            </div>

            <div className="category-card">
              <h4>Officer Accountability</h4>
              <p>All actions are logged with timestamps and officer details.</p>
            </div>

            <div className="category-card">
              <h4>Anonymous Complaints</h4>
              <p>Submit complaints anonymously without losing tracking ability.</p>
            </div>

            <div className="category-card">
              <h4>Feedback System</h4>
              <p>Rate and review resolutions to improve service quality.</p>
            </div>

            <div className="category-card">
              <h4>Open Communication</h4>
              <p>Direct messaging with assigned officers when needed.</p>
            </div>
          </div>
        </div>
      </div>

      {/* ================= FOOTER ================= */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-section">
              <div className="footer-logo">
                <img src="/bdu-logo.jpg" alt="BDU Logo" className="footer-logo-img" />
                <h3 className="footer-website-name">UCMS - University Complaint Management System</h3>
              </div>
            </div>

            <div className="footer-section">
              <h4 className="footer-subtitle">Menu</h4>
              <ul className="footer-links">
                <li><Link to="/submit-complaint">Submit Complaint</Link></li>
                <li><Link to="/track-complaint">Track Complaint</Link></li>
                <li><Link to="/login">Login</Link></li>
                <li><Link to="/">Home</Link></li>
              </ul>
            </div>

            <div className="footer-section">
              <h4 className="footer-subtitle">Contact</h4>
              <div className="contact-content">
                <p className="footer-text">
                  Bahir Dar University<br />
                  Bahir Dar, Ethiopia<br />
                  Email: complaints@bdu.edu.et<br />
                  Phone: +251 582 226 652
                </p>
                <div className="follow-us">
                  <h5 className="follow-us-title">Follow Us</h5>
                  <div className="social-links">
                    <a href="https://t.me/bducomplaints" className="social-link" target="_blank" rel="noopener noreferrer">
                      <i className="fab fa-telegram-plane"></i> Telegram
                    </a>
                    <a href="https://instagram.com/bducomplaints" className="social-link" target="_blank" rel="noopener noreferrer">
                      <i className="fab fa-instagram"></i> Instagram
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="footer-bottom">
            <p className="footer-copyright">
              &copy; 2025 Bahir Dar University. All rights reserved. | Developed by UCMS Team
            </p>
          </div>
        </div>
      </footer>

    </div>
  );
};

export default HomePage;

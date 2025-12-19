import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './LoginPage.css';

const LoginPage = ({ onLogin }) => {
  const [formData, setFormData] = useState({
    username: '',
    password: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    // Simulate API call
    setTimeout(() => {
      try {
        // Load users from localStorage with defaults
        let storedUsers = {};
        try {
          const storedData = localStorage.getItem('ucms_users');
          storedUsers = storedData ? JSON.parse(storedData) : {};
        } catch (parseError) {
          console.error('Error parsing stored users:', parseError);
          storedUsers = {};
        }
        
        // Use only stored users (no default demo accounts)
        const allUsers = storedUsers;

        console.log('Available users:', Object.keys(allUsers));
        console.log('Stored users:', storedUsers);
        console.log('Looking for user:', formData.username);

        // Check for role indicators in username and normalize lookup
        let rawUsername = (formData.username || '').trim();
        let detectedRole = 'complainant';

        if (rawUsername.endsWith('##')) {
          rawUsername = rawUsername.slice(0, -2).trim(); // Remove ##
          detectedRole = 'admin';
        } else if (rawUsername.endsWith('#')) {
          rawUsername = rawUsername.slice(0, -1).trim(); // Remove #
          detectedRole = 'officer';
        }

        const actualUsername = rawUsername;
        console.log('Actual username:', actualUsername, 'Detected role:', detectedRole);

        // Case-insensitive lookup: try exact key, lowercase key, then search values
        let user = allUsers[actualUsername] || allUsers[actualUsername.toLowerCase()];
        if (!user) {
          user = Object.values(allUsers).find(u => u.firstName && u.firstName.toLowerCase() === actualUsername.toLowerCase());
        }

        if (user && user.password === formData.password) {
          // Override role if detected from username suffix
          const finalRole = detectedRole;
          
          onLogin({
            id: user.id,
            name: user.name,
            firstName: user.firstName,
            lastName: user.lastName,
            email: user.email,
            role: finalRole,
            description: user.description || '',
            photo: user.photo || null,
            ...(user.category && { category: user.category })
          });
        } else {
          setError('Invalid first name or password. Remember to add # for officers and ## for admins.');
          console.log('Login failed for user:', formData.username, 'Actual username:', actualUsername, 'User found:', !!user);
        }
      } catch (err) {
        console.error('Login error:', err);
        setError('Login failed. Please try again.');
      }
      
      setLoading(false);
    }, 1000);
  };

  return (
    <div className="login-page">
      <div className="container">
        <div className="login-container">
          <div className="login-card">
            <div className="login-header">
              <div className="login-logo">
                <div className="brand-logo" style={{ backgroundImage: 'url(/bdu-logo.jpg)' }}></div>
              </div>
              <h1 className="login-title">Welcome Back</h1>
              <p className="login-subtitle">Sign in to your UCMS account</p>
            </div>

            <form className="login-form" onSubmit={handleSubmit}>
              {error && (
                <div className="error-message">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                    <path d="M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14zm0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16z"/>
                    <path d="M7.002 11a1 1 0 1 1 2 0 1 1 0 0 1-2 0zM7.1 4.995a.905.905 0 1 1 1.8 0l-.35 3.507a.552.552 0 0 1-1.1 0L7.1 4.995z"/>
                  </svg>
                  {error}
                </div>
              )}

              <div className="form-group">
                <label htmlFor="username" className="form-label">
                  First Name
                </label>
                <input
                  type="text"
                  id="username"
                  name="username"
                  className="form-input"
                  value={formData.username}
                  onChange={handleChange}
                  placeholder="Enter your first name"
                  required
                />
                <div className="form-hint">
                  <small>
                    <strong>How to Login:</strong><br/>
                    • Sign up first to create an account<br/>
                    • Enter your first name (from signup)<br/>
                    • Add # for officers, ## for admins<br/>
                    • Example: John, Jane#, Admin##
                  </small>
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="password" className="form-label">
                  Password
                </label>
                <input
                  type="password"
                  id="password"
                  name="password"
                  className="form-input"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Enter your password"
                  required
                />
              </div>

              <button 
                type="submit" 
                className="btn btn-primary btn-full"
                disabled={loading}
              >
                {loading ? 'Signing In...' : 'Sign In'}
              </button>

              <div className="login-footer">
                <Link to="/forgot-password" className="forgot-link">
                  Forgot your password?
                </Link>
                <p className="signup-prompt">
                  Don't have an account? <Link to="/signup" className="signup-link">Sign Up</Link>
                </p>
              </div>
            </form>

            {/* Demo accounts removed */}
          </div>

          <div className="login-info">
            <h2>University Complaint Management System</h2>
            <p>
              Access your dashboard to manage complaints, track progress, and communicate 
              with the appropriate departments at Bahir Dar University.
            </p>
            <div className="info-features">
              <div className="info-feature">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                Secure and confidential
              </div>
              <div className="info-feature">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                Real-time tracking
              </div>
              <div className="info-feature">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                Professional support
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
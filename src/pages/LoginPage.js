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
      // Mock authentication logic
      const mockUsers = {
        'complainant@bdu.edu.et': {
          id: 1,
          name: 'John Doe',
          email: 'complainant@bdu.edu.et',
          role: 'complainant'
        },
        'officer@bdu.edu.et': {
          id: 2,
          name: 'Jane Smith',
          email: 'officer@bdu.edu.et',
          role: 'officer',
          category: 'Academic Issues'
        },
        'admin@bdu.edu.et': {
          id: 3,
          name: 'Admin User',
          email: 'admin@bdu.edu.et',
          role: 'admin'
        }
      };

      const user = mockUsers[formData.username];
      
      if (user && formData.password === 'password123') {
        onLogin(user);
      } else {
        setError('Invalid username or password');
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
                <div className="brand-logo">BDU</div>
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
                  Username / Email
                </label>
                <input
                  type="text"
                  id="username"
                  name="username"
                  className="form-input"
                  value={formData.username}
                  onChange={handleChange}
                  placeholder="Enter your username or email"
                  required
                />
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
              </div>
            </form>

            <div className="demo-accounts">
              <h3>Demo Accounts</h3>
              <div className="demo-list">
                <div className="demo-item">
                  <strong>Complainant:</strong> complainant@bdu.edu.et / password123
                </div>
                <div className="demo-item">
                  <strong>Officer:</strong> officer@bdu.edu.et / password123
                </div>
                <div className="demo-item">
                  <strong>Admin:</strong> admin@bdu.edu.et / password123
                </div>
              </div>
            </div>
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
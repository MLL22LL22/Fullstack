import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './AuthPage.css';

const AuthPage = ({ onLogin }) => {
  const [activeTab, setActiveTab] = useState('login'); // 'login' or 'signup'
  const [loginData, setLoginData] = useState({
    username: '',
    password: ''
  });
  const [signupData, setSignupData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [userOptions, setUserOptions] = useState([]);

  useEffect(() => {
    // Load existing user first names for autocomplete
    try {
      const storedData = localStorage.getItem('ucms_users');
      const users = storedData ? JSON.parse(storedData) : {};
      const firstNames = Object.keys(users);
      setUserOptions(firstNames);
    } catch (err) {
      console.error('Error loading user options:', err);
      setUserOptions([]);
    }
  }, []);

  const handleLoginChange = (e) => {
    setLoginData({
      ...loginData,
      [e.target.name]: e.target.value
    });
    setError('');
  };

  const handleSignupChange = (e) => {
    setSignupData({
      ...signupData,
      [e.target.name]: e.target.value
    });
    setError('');
  };

  const validateSignup = () => {
    if (!signupData.firstName || !signupData.lastName || !signupData.email || !signupData.password || !signupData.confirmPassword) {
      setError('All fields are required');
      return false;
    }

    if (signupData.password !== signupData.confirmPassword) {
      setError('Passwords do not match');
      return false;
    }

    if (signupData.password.length < 6) {
      setError('Password must be at least 6 characters long');
      return false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(signupData.email)) {
      setError('Please enter a valid email address');
      return false;
    }

    return true;
  };

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const username = (loginData.username || '').trim();
      const password = loginData.password;

      // If user entered an email, call backend login
      if (username.includes('@')) {
        try {
          await backendLogin(username, password);
        } catch (err) {
          console.error('Login failed:', err);
          setError(err.message || 'Login failed');
        } finally {
          setLoading(false);
        }
        return;
      }

      // Legacy localStorage-based login (fallback for first-name login)
      setTimeout(() => {
        try {
          let storedUsers = {};
          try {
            const storedData = localStorage.getItem('ucms_users');
            storedUsers = storedData ? JSON.parse(storedData) : {};
          } catch (parseError) {
            console.error('Error parsing stored users:', parseError);
            storedUsers = {};
          }

          const allUsers = storedUsers;

          let rawUsername = username;
          let detectedRole = 'complainant';

          if (rawUsername.endsWith('##')) {
            rawUsername = rawUsername.slice(0, -2).trim();
            detectedRole = 'admin';
          } else if (rawUsername.endsWith('#')) {
            rawUsername = rawUsername.slice(0, -1).trim();
            detectedRole = 'officer';
          }

          const actualUsername = rawUsername;
          console.log('Actual username:', actualUsername, 'Detected role:', detectedRole);

          let user = allUsers[actualUsername] || allUsers[actualUsername.toLowerCase()];
          if (!user) {
            user = Object.values(allUsers).find(u => u.firstName && u.firstName.toLowerCase() === actualUsername.toLowerCase());
          }

          if (user && user.password === password) {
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
          }
        } catch (err) {
          console.error('Login error:', err);
          setError('Login failed. Please try again.');
        }

        setLoading(false);
      }, 500);
    } catch (err) {
      console.error('Login error:', err);
      setError('Login failed. Please try again.');
      setLoading(false);
    }
  };

  const mapRoleName = (roleName) => {
    if (!roleName) return 'complainant';
    switch (roleName.toUpperCase()) {
      case 'ADMIN': return 'admin';
      case 'STAFF': return 'officer';
      case 'USER': return 'complainant';
      default: return 'complainant';
    }
  };

  const backendLogin = async (email, password) => {
    try {
      const res = await fetch(`${process.env.REACT_APP_API_URL || 'http://localhost:8080'}/api/v1/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const json = await res.json().catch(() => null);
      if (!res.ok || (json && json.success === false)) {
        const msg = (json && json.message) || 'Login failed';
        throw new Error(msg);
      }

      const auth = (json && json.data) || json; // ApiResponse wraps data
      if (!auth || !auth.token || !auth.user) throw new Error('Invalid login response');

      // Store JWT for later API calls
      localStorage.setItem('token', auth.token);

      const userDto = auth.user;
      const userObj = {
        id: userDto.id,
        name: `${userDto.firstName} ${userDto.lastName}`,
        firstName: userDto.firstName,
        lastName: userDto.lastName,
        email: userDto.email,
        role: mapRoleName(userDto.roleName),
        description: '',
        photo: null,
        // keep backend DTO fields for convenience
        ...userDto
      };

      // Persist small session
      localStorage.setItem('ucms_user', JSON.stringify(userObj));
      onLogin(userObj);

      return userObj;
    } catch (err) {
      throw err;
    }
  };

  const handleSignupSubmit = async (e) => {
    e.preventDefault();
    if (!validateSignup()) return;

    setLoading(true);
    setError('');

    try {
      const payload = {
        firstName: signupData.firstName,
        lastName: signupData.lastName,
        email: signupData.email,
        password: signupData.password
      };

      const res = await fetch(`${process.env.REACT_APP_API_URL || 'http://localhost:8080'}/api/v1/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      const json = await res.json().catch(() => null);

      if (!res.ok || (json && json.success === false)) {
        // Prefer field validation errors if present
        if (json && json.data && typeof json.data === 'object') {
          const firstErr = Object.values(json.data)[0];
          setError(firstErr || json.message || 'Registration failed');
        } else {
          setError((json && json.message) || 'Registration failed');
        }
        return;
      }

      // Success: auto-login using the provided credentials
      try {
        await backendLogin(signupData.email, signupData.password);
        // backendLogin calls onLogin and persists session
      } catch (loginErr) {
        // If auto-login fails, fall back to showing success and asking user to login
        console.error('Auto-login failed:', loginErr);
        setActiveTab('login');
        setError('Account created successfully! Please log in.');
        return;
      }

    } catch (err) {
      console.error('Signup error:', err);
      setError('Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };


  return (
    <div className="auth-page">
      <div className="container">
        <div className="auth-container">
          <div className="auth-card">
            <div className="auth-header">
              <div className="auth-logo">
                <div className="brand-logo" style={{ backgroundImage: 'url(/bdu-logo.jpg)' }}></div>
              </div>
              <h1 className="auth-title">Welcome to UCMS</h1>
              <p className="auth-subtitle">Bahir Dar University's Complaint Management System</p>
            </div>

            <div className="auth-tabs">
              <button
                className={`tab-button ${activeTab === 'login' ? 'active' : ''}`}
                onClick={() => setActiveTab('login')}
              >
                Sign In
              </button>
              <button
                className={`tab-button ${activeTab === 'signup' ? 'active' : ''}`}
                onClick={() => setActiveTab('signup')}
              >
                Sign Up
              </button>
            </div>

            {error && (
              <div className="error-message" style={{ display: 'none' }}>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                  <path d="M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14zm0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16z"/>
                  <path d="M7.002 11a1 1 0 1 1 2 0 1 1 0 0 1-2 0zM7.1 4.995a.905.905 0 1 1 1.8 0l-.35 3.507a.552.552 0 0 1-1.1 0L7.1 4.995z"/>
                </svg>
                {error}
              </div>
            )}

            {activeTab === 'login' && (
              <form className="auth-form" onSubmit={handleLoginSubmit}>
                <div className="form-group">
                  <label htmlFor="username" className="form-label">
                    First Name
                  </label>
                  <input
                    type="text"
                    id="username"
                    name="username"
                    className="form-input"
                    value={loginData.username}
                    onChange={handleLoginChange}
                    placeholder="Enter your first name"
                    list="usernames"
                    required
                  />
                  <datalist id="usernames">
                    {userOptions.map(name => (
                      <option key={name} value={name} />
                    ))}
                  </datalist>
                  <div className="form-hint" style={{ display: 'none' }}>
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
                    value={loginData.password}
                    onChange={handleLoginChange}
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
              </form>
            )}

            {activeTab === 'signup' && (
              <form className="auth-form" onSubmit={handleSignupSubmit}>
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="firstName" className="form-label">
                      First Name
                    </label>
                    <input
                      type="text"
                      id="firstName"
                      name="firstName"
                      className="form-input"
                      value={signupData.firstName}
                      onChange={handleSignupChange}
                      placeholder="Enter your first name"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="lastName" className="form-label">
                      Last Name
                    </label>
                    <input
                      type="text"
                      id="lastName"
                      name="lastName"
                      className="form-input"
                      value={signupData.lastName}
                      onChange={handleSignupChange}
                      placeholder="Enter your last name"
                      required
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="email" className="form-label">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    className="form-input"
                    value={signupData.email}
                    onChange={handleSignupChange}
                    placeholder="Enter your email address"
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
                    value={signupData.password}
                    onChange={handleSignupChange}
                    placeholder="Create a password"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="confirmPassword" className="form-label">
                    Confirm Password
                  </label>
                  <input
                    type="password"
                    id="confirmPassword"
                    name="confirmPassword"
                    className="form-input"
                    value={signupData.confirmPassword}
                    onChange={handleSignupChange}
                    placeholder="Confirm your password"
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="btn btn-primary btn-full"
                  disabled={loading}
                >
                  {loading ? 'Creating Account...' : 'Create Account'}
                </button>
              </form>
            )}
          </div>

          <div className="auth-info">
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

export default AuthPage;
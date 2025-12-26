import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios'; // አክሲዮስን መጥራት ያስፈልጋል
import './SignupPage.css';

const SignupPage = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
    phoneNumber: '', // DTO ውስጥ ስላለ ተጨምሯል
    studentId: ''    // DTO ውስጥ ስላለ ተጨምሯል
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

  const validateForm = () => {
    if (!formData.firstName || !formData.lastName || !formData.email || !formData.password || !formData.confirmPassword) {
      setError('All fields are required');
      return false;
    }
    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return false;
    }
    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters long');
      return false;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setError('Please enter a valid email address');
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setLoading(true);
    setError('');

    try {
    
      const registerData = {
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        password: formData.password,
        phoneNumber: formData.phoneNumber || null,
        studentId: formData.studentId || null
      };

      const response = await axios.post('http://localhost:8080/api/v1/auth/register', registerData);

      if (response.status === 200 || response.status === 201) {
        console.log('User registered in DB successfully:', response.data);
        navigate('/login'); // ምዝገባው ሲሳካ ወደ Login ገጽ ይወስደዋል
      }
    } catch (err) {
      console.error('Signup error:', err);
      // ሰርቨሩ የሚመልሰውን ስህተት ለማሳየት
      const serverMessage = err.response?.data?.message || 'Registration failed. Check if Backend is running.';
      setError(serverMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="signup-page">
      <div className="container">
        <div className="signup-container">
          <div className="signup-card">
            <div className="signup-header">
              <div className="signup-logo">
                <div className="brand-logo" style={{ backgroundImage: 'url(/bdu-logo.jpg)' }}></div>
              </div>
              <h1 className="signup-title">Create Account</h1>
              <p className="signup-subtitle">Join the UCMS community</p>
            </div>

            <form className="signup-form" onSubmit={handleSubmit}>
              {error && (
                <div className="error-message">
                  <span>{error}</span>
                </div>
              )}

              <div className="form-row" style={{ display: 'flex', gap: '10px' }}>
                <div className="form-group">
                  <label className="form-label">First Name</label>
                  <input
                    type="text"
                    name="firstName"
                    className="form-input"
                    value={formData.firstName}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Last Name</label>
                  <input
                    type="text"
                    name="lastName"
                    className="form-input"
                    value={formData.lastName}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Email Address</label>
                <input
                  type="email"
                  name="email"
                  className="form-input"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Password</label>
                <input
                  type="password"
                  name="password"
                  className="form-input"
                  value={formData.password}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Confirm Password</label>
                <input
                  type="password"
                  name="confirmPassword"
                  className="form-input"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  required
                />
              </div>

              <button type="submit" className="btn btn-primary btn-full" disabled={loading}>
                {loading ? 'Creating Account...' : 'Create Account'}
              </button>
            </form>

            <div className="signup-footer">
              <p>Already have an account? <Link to="/login" className="signup-link">Sign In</Link></p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignupPage;
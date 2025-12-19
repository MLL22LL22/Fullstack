import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './ProfilePage.css';

const ProfilePage = ({ user, onUpdateUser }) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    firstName: user.firstName || '',
    lastName: user.lastName || '',
    email: user.email || '',
    description: user.description || ''
  });
  const [photo, setPhoto] = useState(user.photo || null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setPhoto(e.target.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      // Get existing users
      let existingUsers = {};
      try {
        const storedData = localStorage.getItem('ucms_users');
        existingUsers = storedData ? JSON.parse(storedData) : {};
      } catch (parseError) {
        console.error('Error parsing stored users:', parseError);
        existingUsers = {};
      }

      // Check if new firstName conflicts with others (excluding current user)
      if (formData.firstName !== user.firstName && existingUsers[formData.firstName]) {
        setMessage('A user with this first name already exists');
        setLoading(false);
        return;
      }

      // Update user data
      const updatedUser = {
        ...user,
        name: `${formData.firstName} ${formData.lastName}`,
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        description: formData.description,
        photo: photo
      };

      // Update in localStorage
      if (formData.firstName !== user.firstName) {
        // If firstName changed, remove old key and add new
        delete existingUsers[user.firstName];
        existingUsers[formData.firstName] = updatedUser;
      } else {
        existingUsers[user.firstName] = updatedUser;
      }

      localStorage.setItem('ucms_users', JSON.stringify(existingUsers));

      // Update current user session
      onUpdateUser(updatedUser);

      setMessage('Profile updated successfully!');

      // If firstName changed, redirect to login
      if (formData.firstName !== user.firstName) {
        setTimeout(() => {
          navigate('/login');
        }, 2000);
      }
    } catch (err) {
      setMessage('Failed to update profile. Please try again.');
    }
    setLoading(false);
  };

  return (
    <div className="profile-page">
      <div className="container">
        <div className="profile-card">
          <div className="profile-header">
            <h1 className="profile-title">My Profile</h1>
            <p className="profile-subtitle">Manage your account information</p>
          </div>

          <form className="profile-form" onSubmit={handleSubmit}>
            {message && (
              <div className={`message ${message.includes('success') ? 'success' : 'error'}`}>
                {message}
              </div>
            )}

            <div className="profile-photo-section">
              <div className="photo-upload">
                <div className="photo-preview">
                  {photo ? (
                    <img src={photo} alt="Profile" className="profile-image" />
                  ) : (
                    <div className="photo-placeholder">
                      <svg width="64" height="64" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
                      </svg>
                    </div>
                  )}
                </div>
                <label htmlFor="photo" className="photo-upload-btn">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M14,2H6A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8L14,2M18,20H6V4H13V9H18V20Z" />
                  </svg>
                  Upload Photo
                </label>
                <input
                  type="file"
                  id="photo"
                  accept="image/*"
                  onChange={handlePhotoChange}
                  style={{ display: 'none' }}
                />
              </div>
            </div>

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
                  value={formData.firstName}
                  onChange={handleChange}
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
                  value={formData.lastName}
                  onChange={handleChange}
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
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="description" className="form-label">
                Description
              </label>
              <textarea
                id="description"
                name="description"
                className="form-textarea"
                value={formData.description}
                onChange={handleChange}
                placeholder="Tell us about yourself..."
                rows="4"
              />
            </div>

            <div className="form-actions">
              <button
                type="submit"
                className="btn btn-primary"
                disabled={loading}
              >
                {loading ? 'Updating...' : 'Update Profile'}
              </button>
              <button
                type="button"
                className="btn btn-outline"
                onClick={() => navigate(-1)}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
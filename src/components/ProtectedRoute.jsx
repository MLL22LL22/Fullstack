import React from 'react';
import { Navigate } from 'react-router-dom';

// allowedRoles: array of 'admin'|'officer'|'complainant'
const ProtectedRoute = ({ allowedRoles = [], children }) => {
  const stored = localStorage.getItem('ucms_user');
  const user = stored ? JSON.parse(stored) : null;

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles.length === 0) return children; // no restriction

  if (!allowedRoles.includes(user.role)) {
    // unauthorized - redirect to login or home
    return <Navigate to="/" replace />;
  }

  return children;
};

export default ProtectedRoute;
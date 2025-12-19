import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import ProfileSidebar from './components/ProfileSidebar';
import SettingsSidebar from './components/SettingsSidebar';
import HomePage from './pages/HomePage';
import AuthPage from './pages/AuthPage';
import ComplainantDashboard from './pages/ComplainantDashboard';
import OfficerDashboard from './pages/OfficerDashboard';
import AdminDashboard from './pages/AdminDashboard';
import SubmitComplaintPage from './pages/SubmitComplaintPage';
import TrackComplaintPage from './pages/TrackComplaintPage';
import ComplaintDetailsPage from './pages/ComplaintDetailsPage';

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showProfileSidebar, setShowProfileSidebar] = useState(false);
  const [showSettingsSidebar, setShowSettingsSidebar] = useState(false);

  useEffect(() => {
    // Simulate checking for existing session
    const savedUser = localStorage.getItem('ucms_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    
    // Initialize theme
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
    
    setLoading(false);
  }, []);

  const login = (userData) => {
    setUser(userData);
    localStorage.setItem('ucms_user', JSON.stringify(userData));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('ucms_user');
  };

  if (loading) {
    return (
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        height: '100vh',
        fontSize: '18px',
        color: '#1A5276'
      }}>
        Loading UCMS...
      </div>
    );
  }

  return (
    <Router>
      <div className="App">
        <Navbar 
          user={user} 
          onLogout={logout} 
          onToggleProfile={() => setShowProfileSidebar(true)} 
          onToggleSettings={() => setShowSettingsSidebar(true)} 
        />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={
            user ? <Navigate to={getDashboardRoute(user.role)} /> : <AuthPage onLogin={login} />
          } />
          <Route path="/signup" element={
            user ? <Navigate to={getDashboardRoute(user.role)} /> : <AuthPage onLogin={login} />
          } />
          <Route path="/submit-complaint" element={<SubmitComplaintPage />} />
          <Route path="/track-complaint" element={<TrackComplaintPage />} />
          <Route path="/complaint/:id" element={<ComplaintDetailsPage user={user} />} />
          
          {/* Protected Routes */}
          <Route path="/complainant-dashboard" element={
            user && user.role === 'complainant' ? 
            <ComplainantDashboard user={user} /> : 
            <Navigate to="/login" />
          } />
          <Route path="/officer-dashboard" element={
            user && user.role === 'officer' ? 
            <OfficerDashboard user={user} /> : 
            <Navigate to="/login" />
          } />
          <Route path="/admin-dashboard" element={
            user && user.role === 'admin' ? 
            <AdminDashboard user={user} /> : 
            <Navigate to="/login" />
          } />
        </Routes>
        
        {showProfileSidebar && user && (
          <>
            <div 
              className="sidebar-backdrop" 
              onClick={() => setShowProfileSidebar(false)}
            />
            <ProfileSidebar 
              user={user} 
              onUpdateUser={setUser} 
              onClose={() => setShowProfileSidebar(false)} 
            />
          </>
        )}
        
        {showSettingsSidebar && user && (
          <>
            <div 
              className="sidebar-backdrop" 
              onClick={() => setShowSettingsSidebar(false)}
            />
            <SettingsSidebar 
              user={user} 
              onUpdateUser={setUser} 
              onClose={() => setShowSettingsSidebar(false)} 
            />
          </>
        )}
      </div>
    </Router>
  );
}

function getDashboardRoute(role) {
  switch (role) {
    case 'complainant':
      return '/complainant-dashboard';
    case 'officer':
      return '/officer-dashboard';
    case 'admin':
      return '/admin-dashboard';
    default:
      return '/';
  }
}

export default App;
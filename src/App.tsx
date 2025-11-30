import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, Outlet } from 'react-router-dom';

import LandingPage from './pages/LandingPage';
import HealthProfile from './pages/HealthProfile';
import Dashboard from './pages/Dashboard';
import Auth from './pages/Auth';
import Admin from './pages/Admin';
import Dash from './AdminPanel/pages/Dashboard';
import StreamVideoProvider from './providers/StreamProvider';

// PrivateRoute protects routes from unauthenticated users
function PrivateRoute({ children }: { children: React.ReactNode }) {
  const token = localStorage.getItem('authToken');
  if (!token) {
    return <Navigate to="/login" replace />;
  }
  return <>{children}</>;
}

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-50">
        <Routes>
          {/* Public routes */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<Auth />} />
          <Route path="/register" element={<Auth />} />


          <Route element={
            <StreamVideoProvider>
              <Outlet />
            </StreamVideoProvider>
          }>

            {/* Protected routes */}
            <Route
              path="/profile"
              element={
                <PrivateRoute>
                  <HealthProfile />
                </PrivateRoute>
              }
            />
            <Route
              path="/dashboard"
              element={
                <PrivateRoute>
                  <Dashboard />
                </PrivateRoute>
              }
            />
            <Route
              path="/admin"
              element={
                <PrivateRoute>
                  <Admin />
                </PrivateRoute>
              }
            />
            <Route
              path="/admindashboard"
              element={
                <PrivateRoute>
                  <Dash />
                </PrivateRoute>
              }
            />

          </Route>

          {/* Catch‑all: redirect unknown URLs back home */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;

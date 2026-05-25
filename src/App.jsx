// src/App.jsx
// Module 5-6: React Router SPA routing
// Module 7-8: Protected routes via ProtectedRoute wrapper

import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { GlobalProvider } from './context/GlobalContext';
import ProtectedRoute from './components/shared/ProtectedRoute';

import LandingPage        from './pages/LandingPage';
import StudentDashboard   from './pages/StudentDashboard';
import CanteenDashboard   from './pages/CanteenDashboard';
import DemoPage           from './pages/DemoPage';

export default function App() {
  return (
    /* GlobalProvider wraps everything — Module 9-10 */
    <GlobalProvider>
      <BrowserRouter>
        <Routes>
          {/* Public routes */}
          <Route path="/"      element={<LandingPage />} />
          <Route path="/demo"  element={<DemoPage />} />

          {/* Protected — student only */}
          <Route
            path="/student"
            element={
              <ProtectedRoute requiredRole="student">
                <StudentDashboard />
              </ProtectedRoute>
            }
          />

          {/* Protected — canteen only */}
          <Route
            path="/canteen"
            element={
              <ProtectedRoute requiredRole="canteen">
                <CanteenDashboard />
              </ProtectedRoute>
            }
          />

          {/* Catch-all */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </GlobalProvider>
  );
}

// src/components/shared/ProtectedRoute.jsx
// Module 7-8: Wrapper Component / HOC for route protection.
// Reads the mock JWT from localStorage, validates role, and redirects if unauth.

import React from 'react';
import { Navigate } from 'react-router-dom';
import { decodeToken } from '../../utils/auth';

/**
 * ProtectedRoute wraps any page component.
 * @param {string}  requiredRole - 'student' | 'canteen'
 * @param {ReactNode} children
 */
export default function ProtectedRoute({ requiredRole, children }) {
  const decoded = decodeToken();

  // No token → redirect to landing
  if (!decoded) {
    return <Navigate to="/" replace />;
  }

  // Wrong role → redirect to landing
  if (requiredRole && decoded.role !== requiredRole) {
    return <Navigate to="/" replace />;
  }

  // Authorised — render the wrapped page
  return children;
}

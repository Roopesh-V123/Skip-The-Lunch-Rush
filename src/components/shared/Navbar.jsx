// src/components/shared/Navbar.jsx
// Module 1-3: Functional component with conditional rendering based on role

import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useGlobal } from '../../context/GlobalContext';

export default function Navbar({ compact = false }) {
  const { user, logout } = useGlobal();
  const navigate = useNavigate();
  const location = useLocation();
  const isDemo = location.pathname === '/demo';

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  // Element variable (Module 3) — role badge rendered conditionally
  let roleBadge = null;
  if (user?.role === 'student') {
    roleBadge = <span className="badge badge-cyan">Student</span>;
  } else if (user?.role === 'canteen') {
    roleBadge = <span className="badge badge-violet">Canteen Staff</span>;
  }

  if (compact) {
    return (
      <nav className="flex items-center justify-between px-4 py-2 bg-white border-b border-gray-100 shadow-sm">
        <div className="flex items-center gap-2">
          <span className="text-lg font-black text-gray-900">Aurora</span>
          <span className="text-gray-500 font-medium text-xs">Canteen</span>
        </div>
        {user && (
          <div className="flex items-center gap-2">
            {roleBadge}
            <span className="text-gray-600 font-medium text-xs truncate max-w-[100px]">{user.name}</span>
          </div>
        )}
      </nav>
    );
  }

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Brand */}
        <button
          onClick={() => navigate('/')}
          className="flex items-center gap-3 group"
          id="nav-brand"
        >
          <div className="w-9 h-9 rounded-xl bg-brand-500 flex items-center justify-center shadow-sm">
            <span className="text-white text-base font-black">A</span>
          </div>
          <div>
            <span className="text-gray-900 font-black text-lg tracking-tight">Aurora</span>
            <span className="text-gray-500 font-medium text-sm ml-1">Canteen</span>
          </div>
        </button>

        {/* Demo mode label */}
        {isDemo && (
          <div className="hidden sm:flex items-center gap-2 px-3 py-1 rounded-lg bg-amber-500/10 border border-amber-500/20">
            <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
            <span className="text-amber-300 text-xs font-semibold tracking-wide">DEMO MODE</span>
          </div>
        )}

        {/* Right side — conditional rendering (Module 3) */}
        <div className="flex items-center gap-3">
          {user ? (
            <>
              {roleBadge}
              <div className="hidden sm:flex flex-col items-end">
                <span className="text-gray-900 text-sm font-bold">{user.name}</span>
                {user.studentId && (
                  <span className="text-gray-500 text-xs font-medium">{user.studentId}</span>
                )}
              </div>
              <button
                id="btn-logout"
                onClick={handleLogout}
                className="btn-ghost text-sm px-4 py-2"
              >
                Sign Out
              </button>
            </>
          ) : (
            <button
              id="btn-nav-login"
              onClick={() => navigate('/')}
              className="btn-primary text-sm px-4 py-2"
            >
              Sign In
            </button>
          )}
        </div>
      </div>
    </nav>
  );
}

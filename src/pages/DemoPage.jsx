// src/pages/DemoPage.jsx
// Split-screen demo — both panels share the SAME GlobalContext.
// No auth required. Perfect for live presentations.

import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGlobal } from '../context/GlobalContext';
import StudentDashboard from './StudentDashboard';
import CanteenDashboard from './CanteenDashboard';

export default function DemoPage() {
  const { login, user } = useGlobal();
  const navigate = useNavigate();

  // Auto-inject a demo student session so StudentDashboard renders correctly.
  // We set this in GlobalContext state only (not localStorage) to avoid
  // polluting real auth flow.
  useEffect(() => {
    if (!user) {
      // Temporarily log in as the demo student (context-only, no localStorage write)
      login({ name: 'V. Roopesh', studentId: '252U1R1249', role: 'student' });
    }
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      {/* Demo top bar */}
      <header className="z-50 flex items-center justify-between px-6 h-14 bg-white border-b border-gray-100 shadow-sm flex-shrink-0">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-brand-500 flex items-center justify-center shadow-sm">
            <span className="text-white font-black text-sm">A</span>
          </div>
          <span className="text-gray-900 font-black text-lg ml-1">Aurora Canteen</span>
          <span className="bg-brand-100 text-brand-600 px-2 py-0.5 rounded-full text-[10px] font-bold ml-2 tracking-wider">DEMO</span>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-gray-500 font-medium text-xs hidden sm:block">
            ← Student UI &nbsp;|&nbsp; Canteen UI →
          </span>
          <button
            id="btn-exit-demo"
            onClick={() => navigate('/')}
            className="btn-ghost text-xs px-4 py-1.5"
          >
            Exit Demo
          </button>
        </div>
      </header>

      {/* Split-screen body */}
      <div className="flex flex-1 overflow-hidden min-h-0">
        {/* LEFT — Student Panel */}
        <div className="flex-1 border-r border-gray-200 overflow-y-auto relative">
          {/* Panel label */}
          <div className="sticky top-0 z-20 flex items-center gap-2 px-4 py-2 bg-white/90 border-b border-gray-100 backdrop-blur shadow-sm">
            <span className="w-2 h-2 rounded-full bg-brand-500 animate-pulse" />
            <span className="text-gray-700 text-xs font-bold tracking-wider">STUDENT VIEW</span>
          </div>
          <StudentDashboard compact />
        </div>

        {/* RIGHT — Canteen Panel */}
        <div className="flex-1 overflow-y-auto relative bg-gray-50">
          <div className="sticky top-0 z-20 flex items-center gap-2 px-4 py-2 bg-white/90 border-b border-gray-100 backdrop-blur shadow-sm">
            <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
            <span className="text-gray-700 text-xs font-bold tracking-wider">CANTEEN VIEW</span>
          </div>
          <CanteenDashboard compact />
        </div>
      </div>

      {/* Demo hint footer */}
      <footer className="flex-shrink-0 px-6 py-3 bg-white border-t border-gray-200 flex items-center justify-center gap-6 text-gray-500 font-medium text-xs">
        <span>💡 Add items to cart → Place order on the left → Watch it appear on the right instantly</span>
      </footer>
    </div>
  );
}

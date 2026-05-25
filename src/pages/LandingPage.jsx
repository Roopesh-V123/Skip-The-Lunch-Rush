// src/pages/LandingPage.jsx
// Module 1-3: useState for tab switching, conditional rendering
// Module 7-8: Triggers auth flow via login forms

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import StudentLoginForm from '../components/auth/StudentLoginForm';
import CanteenLoginForm from '../components/auth/CanteenLoginForm';

const TABS = [
  { id: 'student', label: '🎓 Student / Faculty', color: 'cyan'   },
  { id: 'canteen', label: '🍴 Canteen Team',       color: 'violet' },
];

export default function LandingPage() {
  const [activeTab, setActiveTab] = useState('student');
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-aurora relative overflow-hidden flex flex-col">
      {/* Background orbs */}
      <div className="orb orb-cyan"    aria-hidden />
      <div className="orb orb-violet"  aria-hidden />

      {/* Top bar */}
      <header className="relative z-10 px-6 pt-6 pb-2 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-brand-500 flex items-center justify-center shadow-md">
            <span className="text-white font-black text-lg">A</span>
          </div>
          <div>
            <span className="text-gray-900 font-bold text-xl tracking-tight">Aurora</span>
            <span className="text-gray-500 text-sm ml-1.5 font-medium">Canteen</span>
          </div>
        </div>
        <button
          id="btn-demo-mode"
          onClick={() => navigate('/demo')}
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-orange-50 border border-brand-200 text-brand-600 text-sm font-semibold hover:bg-brand-100 transition-all shadow-sm"
        >
          <span className="w-2 h-2 rounded-full bg-brand-500 animate-pulse" />
          Split-Screen Demo
        </button>
      </header>

      {/* Main */}
      <main className="relative z-10 flex flex-1 items-center justify-center px-4 py-10">
        <div className="w-full max-w-md animate-slide-up">

          {/* Hero text */}
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-orange-50 border border-brand-200 mb-5 shadow-sm">
              <span className="w-2 h-2 rounded-full bg-brand-500 animate-pulse" />
              <span className="text-brand-600 text-xs font-bold tracking-wider uppercase">
                Smart Queue System
              </span>
            </div>
            <h1 className="text-4xl sm:text-5xl font-black text-gray-900 leading-tight mb-3">
              Skip the<br />
              <span className="text-brand-500">Lunch Rush</span>
            </h1>
            <p className="text-gray-500 text-base leading-relaxed font-medium">
              Pre-order from Aurora Canteen.<br />
              Know your wait time. Pick up when ready.
            </p>
          </div>

          {/* Login card */}
          <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-float">
            {/* Tab switcher */}
            <div className="flex gap-2 mb-6 p-1 rounded-xl bg-gray-50 border border-gray-200">
              {TABS.map(tab => (
                <button
                  key={tab.id}
                  id={`tab-${tab.id}`}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex-1 py-2.5 rounded-lg text-sm font-bold transition-all
                    ${activeTab === tab.id
                      ? 'bg-white text-brand-600 shadow-sm border border-gray-100'
                      : 'text-gray-500 hover:text-gray-700'
                    }
                  `}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Conditional form render — Module 3 */}
            {activeTab === 'student'
              ? <StudentLoginForm />
              : <CanteenLoginForm />
            }
          </div>

          {/* Footer note */}
          <p className="text-center text-slate-600 text-xs mt-6">
            Aurora University · TERM 3 React Project · V. Roopesh (252U1R1249)
          </p>
        </div>
      </main>
    </div>
  );
}

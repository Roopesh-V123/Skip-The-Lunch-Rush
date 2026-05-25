// src/components/auth/CanteenLoginForm.jsx
// Module 1-3: useState, conditional rendering
// Module 7-8: Password validation + mock JWT

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGlobal } from '../../context/GlobalContext';
import { validateCanteenPassword } from '../../utils/auth';

export default function CanteenLoginForm({ embedded = false }) {
  const { login } = useGlobal();
  const navigate = useNavigate();

  const [password, setPassword]     = useState('');
  const [showPw, setShowPw]         = useState(false);
  const [error, setError]           = useState('');
  const [loading, setLoading]       = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!validateCanteenPassword(password)) {
      setError('Incorrect canteen access password.');
      return;
    }

    setLoading(true);
    await new Promise(r => setTimeout(r, 700));

    login({ name: 'Canteen Team', role: 'canteen' });
    setLoading(false);

    if (!embedded) navigate('/canteen');
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5" id="canteen-login-form">
      <div className="flex flex-col gap-1.5">
        <label className="text-gray-700 text-sm font-bold" htmlFor="canteen-password">
          Canteen Access Password
        </label>

        <div className="relative">
          <input
            id="canteen-password"
            type={showPw ? 'text' : 'password'}
            className="input-dark pr-12 font-mono tracking-widest"
            placeholder="••••••••••••••"
            value={password}
            onChange={e => { setPassword(e.target.value); setError(''); }}
            autoComplete="current-password"
          />
          {/* Show/hide toggle */}
          <button
            type="button"
            onClick={() => setShowPw(v => !v)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700 transition-colors text-lg"
            aria-label="Toggle password visibility"
          >
            {showPw ? '🙈' : '👁'}
          </button>
        </div>

        <p className="text-gray-500 text-xs font-medium">
          Hint: AURORA@CANTEEN
        </p>
      </div>

      {/* Error (Module 3 — conditional rendering) */}
      {error && (
        <div className="flex items-start gap-2 px-3 py-2.5 rounded-lg bg-red-50 border border-red-200 animate-fade-in shadow-sm">
          <span className="text-red-500 text-base">⚠</span>
          <p className="text-red-700 text-sm font-medium">{error}</p>
        </div>
      )}

      <button
        id="btn-canteen-login"
        type="submit"
        className="w-full py-3.5 text-base font-bold bg-gray-900 text-white rounded-xl shadow-float hover:bg-black transition-all"
        disabled={loading}
      >
        {loading ? (
          <span className="flex items-center justify-center gap-2">
            <span className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
            Authenticating…
          </span>
        ) : (
          'Sign In as Canteen Staff'
        )}
      </button>
    </form>
  );
}

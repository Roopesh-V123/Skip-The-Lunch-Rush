// src/components/auth/StudentLoginForm.jsx
// Module 1-3: useState, conditional rendering, props
// Module 7-8: ID validation + mock JWT on success

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGlobal } from '../../context/GlobalContext';
import { validateStudentId } from '../../utils/auth';

export default function StudentLoginForm({ embedded = false }) {
  const { login } = useGlobal();
  const navigate = useNavigate();

  // Local state — Module 1-3
  const [name, setName]         = useState('');
  const [studentId, setStudentId] = useState('');
  const [error, setError]       = useState('');
  const [loading, setLoading]   = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    // Validation (Module 3 — conditional)
    if (!name.trim()) {
      setError('Please enter your full name.');
      return;
    }
    if (!validateStudentId(studentId)) {
      setError('Student ID must be in range 252U1R1001 – 252U1R1500.');
      return;
    }

    setLoading(true);
    // Simulate async auth (Module 5 — useEffect-like async pattern)
    await new Promise(r => setTimeout(r, 700));

    login({ name: name.trim(), studentId: studentId.trim().toUpperCase(), role: 'student' });
    setLoading(false);

    if (!embedded) navigate('/student');
  };

  const fillDemo = () => {
    setName('V. Roopesh');
    setStudentId('252U1R1249');
    setError('');
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5" id="student-login-form">
      {/* Name */}
      <div className="flex flex-col gap-1.5">
        <label className="text-gray-700 text-sm font-bold" htmlFor="student-name">
          Full Name
        </label>
        <input
          id="student-name"
          type="text"
          className="input-dark"
          placeholder="e.g. V. Roopesh"
          value={name}
          onChange={e => { setName(e.target.value); setError(''); }}
          autoComplete="name"
        />
      </div>

      {/* Student ID */}
      <div className="flex flex-col gap-1.5">
        <label className="text-gray-700 text-sm font-bold" htmlFor="student-id">
          Student ID
        </label>
        <input
          id="student-id"
          type="text"
          className="input-dark font-mono"
          placeholder="252U1R1249"
          value={studentId}
          onChange={e => { setStudentId(e.target.value); setError(''); }}
          autoComplete="username"
        />
        <p className="text-gray-500 text-xs font-medium">Range: 252U1R1001 – 252U1R1500</p>
      </div>

      {/* Error — conditional rendering (Module 3) */}
      {error && (
        <div className="flex items-start gap-2 px-3 py-2.5 rounded-lg bg-red-50 border border-red-200 animate-fade-in shadow-sm">
          <span className="text-red-500 text-base leading-none">⚠</span>
          <p className="text-red-700 text-sm font-medium">{error}</p>
        </div>
      )}

      {/* Actions */}
      <div className="flex flex-col gap-2">
        <button
          id="btn-student-login"
          type="submit"
          className="btn-primary w-full py-3 text-base"
          disabled={loading}
        >
          {loading ? (
            <span className="flex items-center justify-center gap-2">
              <span className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
              Signing in…
            </span>
          ) : (
            'Sign In as Student'
          )}
        </button>

        <button
          id="btn-fill-demo"
          type="button"
          onClick={fillDemo}
          className="btn-ghost w-full py-2.5 text-sm"
        >
          Fill Demo Credentials
        </button>
      </div>
    </form>
  );
}

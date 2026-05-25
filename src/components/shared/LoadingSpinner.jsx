// src/components/shared/LoadingSpinner.jsx
// Module 1-3: Simple functional component with props

import React from 'react';

export default function LoadingSpinner({ message = 'Loading...' }) {
  return (
    <div className="flex flex-col items-center justify-center gap-4 py-16">
      {/* Animated ring */}
      <div className="relative w-14 h-14">
        <div className="absolute inset-0 rounded-full border-2 border-gray-100" />
        <div
          className="absolute inset-0 rounded-full border-2 border-transparent border-t-brand-500 animate-spin"
          style={{ animationDuration: '0.8s' }}
        />
        <div
          className="absolute inset-2 rounded-full border-2 border-transparent border-t-brand-300 animate-spin"
          style={{ animationDuration: '1.2s', animationDirection: 'reverse' }}
        />
      </div>
      <p className="text-gray-500 text-sm font-medium tracking-wide">{message}</p>
    </div>
  );
}

// src/components/student/QueueStatus.jsx
// Live queue status banner at the top of the student dashboard

import React from 'react';
import { useGlobal } from '../../context/GlobalContext';

export default function QueueStatus() {
  const { orders } = useGlobal();

  const active   = orders.filter(o => o.status !== 'ready');
  const newCount = orders.filter(o => o.status === 'new').length;
  const prepCount = orders.filter(o => o.status === 'preparing').length;
  const readyCount = orders.filter(o => o.status === 'ready').length;

  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 animate-fade-in">
      {/* Total active */}
      <div className="bg-white border border-gray-100 shadow-sm rounded-xl p-4 text-center">
        <p className="text-gray-500 text-xs font-semibold uppercase tracking-wider mb-1">Queue Depth</p>
        <p className="text-gray-900 font-bold text-3xl">{active.length}</p>
        <p className="text-gray-400 text-xs mt-0.5">active orders</p>
      </div>

      {/* New */}
      <div className="bg-white border border-red-100 shadow-sm rounded-xl p-4 text-center">
        <p className="text-red-500 text-xs font-semibold mb-1">🔴 New</p>
        <p className="text-red-600 font-bold text-3xl">{newCount}</p>
        <p className="text-gray-400 text-xs mt-0.5">awaiting prep</p>
      </div>

      {/* Preparing */}
      <div className="bg-white border border-orange-100 shadow-sm rounded-xl p-4 text-center">
        <p className="text-brand-500 text-xs font-semibold mb-1">🟡 Preparing</p>
        <p className="text-brand-600 font-bold text-3xl">{prepCount}</p>
        <p className="text-gray-400 text-xs mt-0.5">in kitchen</p>
      </div>

      {/* Ready */}
      <div className="bg-white border border-emerald-100 shadow-sm rounded-xl p-4 text-center">
        <p className="text-emerald-500 text-xs font-semibold mb-1">🟢 Ready</p>
        <p className="text-emerald-600 font-bold text-3xl">{readyCount}</p>
        <p className="text-gray-400 text-xs mt-0.5">for pickup</p>
      </div>
    </div>
  );
}

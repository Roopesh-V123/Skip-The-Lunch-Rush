// src/components/canteen/OrderCard.jsx
// Module 1-3: Functional component, props, conditional rendering

import React from 'react';
import { useGlobal } from '../../context/GlobalContext';
import { formatWaitTime } from '../../utils/queueUtils';

const STATUS_CONFIG = {
  new:       { label: 'New Order',        color: 'rose',    next: 'preparing', nextLabel: 'Start Preparing →' },
  preparing: { label: 'Preparing',        color: 'amber',   next: 'ready',     nextLabel: 'Mark Ready →' },
  ready:     { label: 'Ready for Pickup', color: 'emerald', next: null,        nextLabel: null },
};

export default function OrderCard({ order }) {
  const { moveOrderStatus, markOrderCollected } = useGlobal();
  const cfg = STATUS_CONFIG[order.status];

  const placedAt = new Date(order.placedAt);
  const timeStr  = placedAt.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });

  // Elapsed time since order was placed
  const elapsed = Math.floor((Date.now() - placedAt.getTime()) / 60000);
  const elapsedStr = elapsed < 1 ? 'just now' : `${elapsed}m ago`;

  // Status border color map
  const borderMap = {
    rose:    'border-rose-500/30',
    amber:   'border-amber-500/30',
    emerald: 'border-emerald-500/30',
  };
  const glowMap = {
    rose:    'shadow-glow-rose',
    amber:   'shadow-glow-amber',
    emerald: 'shadow-glow-emerald',
  };

  return (
    <div
      id={`order-card-${order.id}`}
      className={`kanban-card bg-white shadow-sm rounded-xl p-4 flex flex-col gap-3 border ${borderMap[cfg.color]}`}
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-2">
        <div>
          <p className="text-gray-900 font-bold text-sm">{order.studentName}</p>
          <p className="text-gray-500 text-xs font-mono">{order.studentId}</p>
        </div>
        <div className="text-right flex flex-col items-end gap-1">
          <span className={`badge badge-${cfg.color === 'rose' ? 'rose' : cfg.color === 'amber' ? 'amber' : 'emerald'}`}>
            {cfg.label}
          </span>
          <span className="text-gray-500 text-xs">{timeStr} · {elapsedStr}</span>
        </div>
      </div>

      {/* Items list — Module 4: map with key */}
      <div className="flex flex-col gap-1.5">
        {order.items.map(item => (
          <div key={item.itemId} className="flex items-center justify-between text-sm">
            <span className="text-gray-800 font-medium">
              {item.emoji} {item.name}
              <span className="text-gray-500 ml-1">×{item.qty}</span>
            </span>
            <span className="text-gray-600 font-medium">₹{item.price * item.qty}</span>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between pt-2 mt-1 border-t border-gray-100">
        <div className="flex items-center gap-1.5 text-xs font-medium text-gray-500">
          <span>⏱</span>
          <span>Prep: {formatWaitTime(order.totalPrepTime)}</span>
        </div>
        <div className="text-right">
          <span className="text-gray-900 font-black text-sm">
            ₹{order.items.reduce((a, i) => a + i.price * i.qty, 0)}
          </span>
        </div>
      </div>

      {/* Advance button — conditional rendering (Module 3) */}
      {cfg.next && (
        <button
          id={`btn-advance-${order.id}`}
          onClick={() => moveOrderStatus(order.id)}
          className={`
            w-full py-2 rounded-lg text-xs font-bold transition-all
            ${cfg.color === 'rose'
              ? 'bg-amber-50 text-amber-600 border border-amber-200 hover:bg-amber-100'
              : 'bg-emerald-50 text-emerald-600 border border-emerald-200 hover:bg-emerald-100'
            }
          `}
        >
          {cfg.nextLabel}
        </button>
      )}

      {/* Terminal "ready" archive button */}
      {order.status === 'ready' && (
        <button
          onClick={() => markOrderCollected(order.id)}
          className="w-full py-2 rounded-lg text-xs font-bold transition-all bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100 hover:border-emerald-300 flex items-center justify-center gap-2 mt-1 shadow-sm"
        >
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          Mark Collected
        </button>
      )}
    </div>
  );
}

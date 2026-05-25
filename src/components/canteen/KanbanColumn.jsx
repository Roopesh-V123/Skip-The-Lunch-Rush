// src/components/canteen/KanbanColumn.jsx
// Module 1-3: Functional component, props, conditional rendering
// Module 4: map() with keys for order cards

import React from 'react';
import OrderCard from './OrderCard';

const COLUMN_CONFIG = {
  new: {
    title:   'New Orders',
    icon:    '🔴',
    accent:  'rose',
    border:  'border-rose-500/20',
    header:  'bg-rose-500/10',
    empty:   'No new orders yet.',
  },
  preparing: {
    title:   'Preparing',
    icon:    '🟡',
    accent:  'amber',
    border:  'border-amber-500/20',
    header:  'bg-amber-500/10',
    empty:   'Nothing being prepared.',
  },
  ready: {
    title:   'Ready for Pickup',
    icon:    '🟢',
    accent:  'emerald',
    border:  'border-emerald-500/20',
    header:  'bg-emerald-500/10',
    empty:   'No orders ready yet.',
  },
};

export default function KanbanColumn({ status, orders }) {
  const cfg = COLUMN_CONFIG[status];

  return (
    <div
      className={`flex flex-col gap-3 min-h-[300px] bg-gray-50 rounded-2xl p-1 border ${cfg.border} shadow-inner`}
      id={`kanban-col-${status}`}
    >
      {/* Column header */}
      <div className={`flex items-center gap-2 px-4 py-3 rounded-xl ${cfg.header} sticky top-0`}>
        <span className="text-base">{cfg.icon}</span>
        <span className={`text-${cfg.accent}-700 font-bold text-sm tracking-wide`}>
          {cfg.title}
        </span>
        {/* Count badge */}
        <span className={`ml-auto badge badge-${cfg.accent === 'rose' ? 'rose' : cfg.accent === 'amber' ? 'amber' : 'emerald'}`}>
          {orders.length}
        </span>
      </div>

      {/* Cards — Module 4: map() with uuid keys */}
      <div className="flex flex-col gap-3 px-2 pb-2 overflow-y-auto">
        {orders.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-10 gap-2 opacity-40 grayscale">
            <span className="text-3xl">{cfg.icon}</span>
            <p className="text-gray-500 font-medium text-xs text-center">{cfg.empty}</p>
          </div>
        ) : (
          orders.map(order => (
            <OrderCard key={order.id} order={order} />
          ))
        )}
      </div>
    </div>
  );
}

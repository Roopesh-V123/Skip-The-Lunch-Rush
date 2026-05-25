// src/components/canteen/KanbanBoard.jsx
// Module 9-10: useContext via useGlobal, derives per-column order lists

import React from 'react';
import { useGlobal } from '../../context/GlobalContext';
import KanbanColumn from './KanbanColumn';

export default function KanbanBoard() {
  const { orders } = useGlobal();

  // Derive per-column arrays — immutable filter (Module 4)
  const newOrders      = orders.filter(o => o.status === 'new');
  const preparingOrders = orders.filter(o => o.status === 'preparing');
  const readyOrders    = orders.filter(o => o.status === 'ready');

  return (
    <div className="flex flex-col gap-4" id="kanban-board">
      {/* Board header */}
      <div className="flex items-center justify-between">
        <h2 className="text-gray-900 font-black text-xl">Order Queue</h2>
        <div className="flex items-center gap-2 text-gray-500 font-medium text-sm">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          Live — {orders.length} total orders
        </div>
      </div>

      {/* 3 columns */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <KanbanColumn status="new"       orders={newOrders} />
        <KanbanColumn status="preparing" orders={preparingOrders} />
        <KanbanColumn status="ready"     orders={readyOrders} />
      </div>
    </div>
  );
}

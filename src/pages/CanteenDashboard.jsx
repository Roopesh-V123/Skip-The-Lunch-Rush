// src/pages/CanteenDashboard.jsx
// Module 5-6: useEffect for live queue ticker
// Module 9-10: useGlobal — Context Consumer

import React, { useState, useEffect } from 'react';
import { useGlobal } from '../context/GlobalContext';
import Navbar from '../components/shared/Navbar';
import KanbanBoard from '../components/canteen/KanbanBoard';
import MenuManager from '../components/canteen/MenuManager';

const TABS = [
  { id: 'kanban',  label: '📋 Order Queue' },
  { id: 'menu',    label: '🍽️ Menu Stock'  },
];

export default function CanteenDashboard({ compact = false }) {
  const { orders, menuItems } = useGlobal();
  const [activeTab, setActiveTab] = useState('kanban');
  // Module 5-6: useEffect — live clock ticker
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const ticker = setInterval(() => setNow(new Date()), 30_000);
    return () => clearInterval(ticker); // cleanup on unmount (Module 5)
  }, []);

  // Derived stats
  const newCount      = orders.filter(o => o.status === 'new').length;
  const preparingCount = orders.filter(o => o.status === 'preparing').length;
  const readyCount    = orders.filter(o => o.status === 'ready').length;
  const outOfStock    = menuItems.filter(i => !i.inStock).length;

  const timeStr = now.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });

  return (
    <div className="min-h-screen flex flex-col bg-aurora relative">
      {!compact && (
        <>
          <div className="orb orb-cyan"   aria-hidden />
          <div className="orb orb-violet" aria-hidden />
        </>
      )}

      {compact ? <Navbar compact /> : <Navbar />}

      <div className="relative z-10 flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 py-6 flex flex-col gap-6">

        {/* Header */}
        {!compact && (
          <div className="glass rounded-2xl px-6 py-4 flex items-center justify-between animate-fade-in">
            <div>
              <h1 className="text-white font-bold text-2xl">
                <span className="gradient-text-violet">Canteen</span> Dashboard
              </h1>
              <p className="text-slate-400 text-sm mt-0.5">Manage orders and inventory in real-time.</p>
            </div>
            <div className="flex flex-col items-end gap-1">
              <span className="text-slate-200 font-mono text-lg font-bold">{timeStr}</span>
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-emerald-400 text-xs font-semibold">Live</span>
              </div>
            </div>
          </div>
        )}

        {/* Stats strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 animate-fade-in">
          <div className="glass-light rounded-xl p-4 text-center border border-rose-500/15">
            <p className="text-rose-300 text-xs mb-1">🔴 New</p>
            <p className="text-rose-400 font-black text-3xl">{newCount}</p>
          </div>
          <div className="glass-light rounded-xl p-4 text-center border border-amber-500/15">
            <p className="text-amber-300 text-xs mb-1">🟡 Preparing</p>
            <p className="text-amber-400 font-black text-3xl">{preparingCount}</p>
          </div>
          <div className="glass-light rounded-xl p-4 text-center border border-emerald-500/15">
            <p className="text-emerald-300 text-xs mb-1">🟢 Ready</p>
            <p className="text-emerald-400 font-black text-3xl">{readyCount}</p>
          </div>
          <div className="glass-light rounded-xl p-4 text-center border border-slate-500/15">
            <p className="text-slate-300 text-xs mb-1">📦 Out of Stock</p>
            <p className="text-slate-400 font-black text-3xl">{outOfStock}</p>
          </div>
        </div>

        {/* Tab switcher */}
        <div className="flex gap-2 p-1 rounded-xl bg-white/3 border border-white/5 w-fit">
          {TABS.map(tab => (
            <button
              key={tab.id}
              id={`canteen-tab-${tab.id}`}
              onClick={() => setActiveTab(tab.id)}
              className={`px-5 py-2.5 rounded-lg text-sm font-semibold transition-all
                ${activeTab === tab.id
                  ? 'bg-violet-500/20 text-violet-300 border border-violet-500/30'
                  : 'text-slate-400 hover:text-slate-200'
                }
              `}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab content — conditional rendering (Module 3) */}
        {activeTab === 'kanban'
          ? <KanbanBoard />
          : <MenuManager />
        }
      </div>
    </div>
  );
}

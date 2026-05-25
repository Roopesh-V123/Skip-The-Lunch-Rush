// src/pages/StudentDashboard.jsx
// Module 5-6: useEffect for menu loading state
// Module 9-10: useGlobal — Context Consumer pattern

import React, { useState, useEffect } from 'react';
import { useGlobal } from '../context/GlobalContext';
import { CATEGORIES } from '../data/menuData';
import Navbar from '../components/shared/Navbar';
import LoadingSpinner from '../components/shared/LoadingSpinner';
import MenuCategory from '../components/student/MenuCategory';
import CartSidebar from '../components/student/CartSidebar';
import QueueStatus from '../components/student/QueueStatus';

export default function StudentDashboard({ compact = false }) {
  const { menuItems, menuLoading, user, cart, orders, deleteOrder } = useGlobal();
  const [search, setSearch] = useState('');
  const [cartOpen, setCartOpen] = useState(false);
  const [collectedOrder, setCollectedOrder] = useState(null);

  // Detect when a new collected order is present and update state
  useEffect(() => {
    if (!user) return;
    const myCollected = orders.find(o => o.studentId === user.studentId && o.status === 'collected');
    if (myCollected && !collectedOrder) {
      setCollectedOrder(myCollected);
    }
  }, [orders, user, collectedOrder]);

  // Handle auto-dismiss timer for collectedOrder
  useEffect(() => {
    if (!collectedOrder) return;
    const timer = setTimeout(() => {
      deleteOrder(collectedOrder.id);
      setCollectedOrder(null);
    }, 4000);
    return () => clearTimeout(timer);
  }, [collectedOrder, deleteOrder]);

  const handleDismissCollected = () => {
    if (collectedOrder) {
      deleteOrder(collectedOrder.id);
      setCollectedOrder(null);
    }
  };

  const cartCount = cart.reduce((a, c) => a + c.qty, 0);

  // Filter menu by search
  const filteredBySearch = search.trim()
    ? menuItems.filter(item =>
        item.name.toLowerCase().includes(search.toLowerCase()) ||
        item.category.toLowerCase().includes(search.toLowerCase())
      )
    : menuItems;

  // Group by category
  const grouped = CATEGORIES.map(cat => ({
    category: cat,
    items: filteredBySearch.filter(i => i.category === cat),
  })).filter(g => g.items.length > 0);

  return (
    <div className="min-h-screen flex flex-col bg-aurora relative">
      {/* Background orbs */}
      {!compact && <><div className="orb orb-cyan" aria-hidden /><div className="orb orb-violet" aria-hidden /></>}

      {/* Navbar */}
      {compact
        ? <Navbar compact />
        : <Navbar />
      }

      <div className="relative z-10 flex flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 py-6 gap-6">
        {/* ── Left: Menu ──────────────────────────────── */}
        <div className="flex-1 flex flex-col gap-6 min-w-0">
          {/* Welcome banner */}
          {!compact && (
            <div className="glass rounded-2xl px-6 py-4 flex items-center justify-between animate-fade-in">
              <div>
                <h1 className="text-white font-bold text-2xl">
                  Hello, <span className="gradient-text-cyan">{user?.name?.split(' ')[0]} 👋</span>
                </h1>
                <p className="text-slate-400 text-sm mt-0.5">What would you like today?</p>
              </div>
              <div className="hidden sm:flex flex-col items-end">
                <span className="text-slate-300 text-sm font-mono">{user?.studentId}</span>
                <span className="badge badge-cyan mt-1">Student</span>
              </div>
            </div>
          )}

          {/* Queue status strip */}
          <QueueStatus />

          {/* Search bar */}
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-sm">🔍</span>
            <input
              id="menu-search"
              type="text"
              className="input-dark pl-10"
              placeholder="Search menu items or categories…"
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>

          {/* Menu content — conditional (Module 3) */}
          {menuLoading ? (
            <LoadingSpinner message="Loading today's menu…" />
          ) : grouped.length === 0 ? (
            <div className="text-center py-10 text-slate-500">No items found.</div>
          ) : (
            <div className="flex flex-col gap-2 animate-fade-in">
              {grouped.map(({ category, items }) => (
                <MenuCategory key={category} category={category} items={items} />
              ))}
            </div>
          )}
        </div>

        {/* ── Right: Cart (desktop) ────────────────────── */}
        <aside className="hidden lg:flex flex-col w-80 xl:w-96">
          <div className="glass rounded-2xl p-5 sticky top-20 shadow-card animate-slide-up">
            <CartSidebar />
          </div>
        </aside>
      </div>

      {/* ── Mobile floating cart button ──────────────── */}
      <div className="lg:hidden fixed bottom-6 right-6 z-50">
        <button
          id="btn-mobile-cart"
          onClick={() => setCartOpen(v => !v)}
          className="relative w-14 h-14 rounded-2xl bg-gradient-to-br from-cyan-500 to-cyan-600 shadow-glow-cyan flex items-center justify-center text-xl text-white"
        >
          🛒
          {cartCount > 0 && (
            <span className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-rose-500 text-white text-xs font-bold flex items-center justify-center">
              {cartCount}
            </span>
          )}
        </button>
      </div>

      {/* ── Mobile cart drawer ────────────────────────── */}
      {cartOpen && (
        <div className="lg:hidden fixed inset-0 z-40 flex flex-col justify-end">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setCartOpen(false)} />
          <div className="relative glass rounded-t-3xl p-5 max-h-[80vh] overflow-y-auto animate-slide-up">
            <CartSidebar onOrderPlaced={() => setCartOpen(false)} />
          </div>
        </div>
      )}

      {/* ── Order Collected Modal ──────────────────────── */}
      {collectedOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fade-in">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={handleDismissCollected} />
          <div className="relative bg-white rounded-3xl p-8 max-w-sm w-full text-center animate-slide-up shadow-glow-emerald border border-emerald-500/30">
            {/* Close Button */}
            <button
              onClick={handleDismissCollected}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors p-1.5 rounded-full hover:bg-gray-100 focus:outline-none"
              aria-label="Close dialog"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            <div className="text-6xl mb-4 animate-float">🍔</div>
            <h3 className="text-emerald-600 font-black text-2xl mb-2 drop-shadow-sm">Order Received!</h3>
            <p className="text-gray-500 font-medium">Enjoy your meal.</p>
            <div className="mt-6 w-full h-1 bg-gray-100 rounded-full overflow-hidden">
              <div className="h-full bg-emerald-500" style={{ animation: 'progress 4s linear forwards' }} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

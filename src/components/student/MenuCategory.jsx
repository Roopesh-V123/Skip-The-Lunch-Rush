// src/components/student/MenuCategory.jsx
// Module 4: Renders a list using map() with unique keys

import React, { useState } from 'react';
import MenuItem from './MenuItem';

export default function MenuCategory({ category, items }) {
  const [collapsed, setCollapsed] = useState(false);

  const inStockCount = items.filter(i => i.inStock).length;

  return (
    <section className="animate-slide-up" id={`category-${category.replace(/\s+/g, '-').toLowerCase()}`}>
      {/* Category header */}
      <button
        onClick={() => setCollapsed(v => !v)}
        className="w-full flex items-center gap-3 mb-4 group"
        aria-expanded={!collapsed}
      >
        <div className="flex items-center gap-3 flex-1">
          <h2 className="text-gray-900 font-black text-xl tracking-tight">{category}</h2>
          <span className="bg-gray-100 text-gray-500 text-xs font-bold px-2 py-0.5 rounded-full">{inStockCount}/{items.length}</span>
        </div>
        <span className={`text-gray-400 text-sm transition-transform ${collapsed ? '' : 'rotate-180'}`}>
          ▾
        </span>
      </button>

      {/* Module 4: map() with unique key from item.id (uuid) */}
      {!collapsed && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {items.map(item => (
            <MenuItem key={item.id} item={item} />
          ))}
        </div>
      )}

      <div className="divider mt-6" />
    </section>
  );
}

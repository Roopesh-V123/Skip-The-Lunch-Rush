// src/components/student/MenuItem.jsx
// Module 1-3: Functional component with props, conditional rendering
// Module 4: Used via map() in MenuCategory

import React from 'react';
import { useGlobal } from '../../context/GlobalContext';

export default function MenuItem({ item }) {
  const { cart, addToCart } = useGlobal();

  const cartEntry = cart.find(c => c.itemId === item.id);
  const qty = cartEntry ? cartEntry.qty : 0;

  const handleClick = () => {
    if (!item.inStock) return;
    addToCart(item);
  };

  // Element variable (Module 3) — stock status indicator
  const stockBadge = item.inStock
    ? <span className="badge badge-emerald">In Stock</span>
    : <span className="badge badge-rose">Out of Stock</span>;

  return (
    <div
      id={`menu-item-${item.id}`}
      className={`menu-item-card glass-light p-4 flex flex-col gap-3 relative overflow-hidden
        ${!item.inStock ? 'out-of-stock' : ''}
        ${qty > 0 ? 'border-brand-500 shadow-soft' : 'border-gray-100'}
      `}
      role="region"
      aria-label={`${item.name} card`}
    >
      {/* Top section: Icon and Info */}
      <div className="flex gap-4">
        {/* Emoji Icon Container */}
        <div className="w-16 h-16 rounded-2xl bg-orange-50 flex items-center justify-center text-4xl shrink-0 shadow-sm relative">
          {item.emoji}
          {qty > 0 && (
            <div className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-brand-500 flex items-center justify-center text-xs font-bold text-white shadow-soft">
              {qty}
            </div>
          )}
        </div>

        {/* Info */}
        <div className="flex flex-col gap-1 flex-1">
          <div className="flex items-start justify-between">
            <h3 className="text-gray-900 font-bold text-base leading-tight">{item.name}</h3>
          </div>
          <p className="text-gray-500 text-xs leading-relaxed line-clamp-2 mb-1">{item.description}</p>
        </div>
      </div>

      {/* Footer section: Price and Add Button */}
      <div className="flex items-center justify-between mt-auto pt-2 border-t border-gray-50">
        <div className="flex flex-col">
          <span className="text-gray-900 font-black text-lg">₹{item.price}</span>
          <span className="text-gray-400 text-xs font-medium">
            {item.prepTime > 0 ? `⏱ ${item.prepTime} min` : '⚡ Instant'}
          </span>
        </div>

        {item.inStock ? (
          <button
            onClick={handleClick}
            className={`px-4 py-1.5 rounded-lg font-bold text-sm transition-all ${
              qty > 0
                ? 'bg-brand-50 text-brand-600 border border-brand-200 hover:bg-brand-100'
                : 'bg-white text-brand-600 border border-gray-200 hover:border-brand-500 hover:text-brand-600 shadow-sm'
            }`}
          >
            {qty > 0 ? 'ADD +' : 'ADD'}
          </button>
        ) : (
          <span className="badge badge-slate">Out of stock</span>
        )}
      </div>
    </div>
  );
}

// src/components/canteen/MenuManager.jsx
// Module 4: map() with keys for menu list
// Module 9-10: useGlobal for toggleItemStock, updatePrice, addMenuItem

import React, { useState } from 'react';
import { useGlobal } from '../../context/GlobalContext';
import { CATEGORIES } from '../../data/menuData';

export default function MenuManager() {
  const { menuItems, toggleItemStock, updateItemDetails, addMenuItem } = useGlobal();
  const [activeCategory, setActiveCategory] = useState(CATEGORIES[0]);
  
  // New Item State
  const [showAddForm, setShowAddForm] = useState(false);
  const [newItem, setNewItem] = useState({
    name: '',
    category: CATEGORIES[0],
    price: '',
    prepTime: '',
    emoji: '🍔',
    description: ''
  });

  // Inline Edit State
  const [editingId, setEditingId] = useState(null);
  const [editData, setEditData] = useState({ price: '', prepTime: '' });

  const filtered = menuItems.filter(item => item.category === activeCategory);
  const outOfStockCount = menuItems.filter(i => !i.inStock).length;

  const handleAddSubmit = (e) => {
    e.preventDefault();
    if (!newItem.name || !newItem.price) return;
    addMenuItem({
      ...newItem,
      price: Number(newItem.price),
      prepTime: Number(newItem.prepTime) || 0
    });
    setNewItem({ name: '', category: CATEGORIES[0], price: '', prepTime: '', emoji: '🍔', description: '' });
    setShowAddForm(false);
    setActiveCategory(newItem.category);
  };

  const handleEditSave = (itemId) => {
    if (editData.price && !isNaN(editData.price)) {
      updateItemDetails(itemId, { 
        price: Number(editData.price),
        prepTime: Number(editData.prepTime) || 0
      });
    }
    setEditingId(null);
  };

  return (
    <div className="flex flex-col gap-5" id="menu-manager">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-gray-900 font-black text-xl">Menu Management</h2>
        <div className="flex items-center gap-3">
          {outOfStockCount > 0 && (
            <span className="badge badge-rose">{outOfStockCount} out of stock</span>
          )}
          <button 
            onClick={() => setShowAddForm(!showAddForm)}
            className="px-3 py-1.5 bg-brand-50 text-brand-600 border border-brand-200 rounded-lg text-sm font-bold shadow-sm hover:bg-brand-100 transition-colors"
          >
            {showAddForm ? 'Cancel' : '+ Add Item'}
          </button>
        </div>
      </div>

      {/* Add Item Form */}
      {showAddForm && (
        <form onSubmit={handleAddSubmit} className="bg-white border border-brand-100 rounded-xl p-5 shadow-sm flex flex-col gap-4">
          <h3 className="font-bold text-gray-800 text-sm">Create New Menu Item</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input 
              type="text" placeholder="Item Name" required
              className="bg-gray-50 border border-gray-200 rounded-xl px-4 py-2 text-sm focus:ring-2 focus:ring-brand-500 outline-none"
              value={newItem.name} onChange={e => setNewItem({...newItem, name: e.target.value})}
            />
            <select 
              className="bg-gray-50 border border-gray-200 rounded-xl px-4 py-2 text-sm focus:ring-2 focus:ring-brand-500 outline-none" 
              value={newItem.category} onChange={e => setNewItem({...newItem, category: e.target.value})}
            >
              {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
            <div className="flex gap-2">
              <span className="inline-flex items-center justify-center bg-gray-50 border border-gray-200 rounded-xl px-3 text-lg" title="Enter emoji">
                <input 
                  type="text" className="w-8 bg-transparent text-center outline-none" 
                  value={newItem.emoji} onChange={e => setNewItem({...newItem, emoji: e.target.value})}
                  maxLength={2} required
                />
              </span>
              <input 
                type="number" placeholder="Price (₹)" required min="0"
                className="bg-gray-50 border border-gray-200 rounded-xl px-4 py-2 text-sm focus:ring-2 focus:ring-brand-500 outline-none flex-1"
                value={newItem.price} onChange={e => setNewItem({...newItem, price: e.target.value})}
              />
              <input 
                type="number" placeholder="Prep (min)" min="0"
                className="bg-gray-50 border border-gray-200 rounded-xl px-4 py-2 text-sm focus:ring-2 focus:ring-brand-500 outline-none flex-1"
                value={newItem.prepTime} onChange={e => setNewItem({...newItem, prepTime: e.target.value})}
              />
            </div>
            <input 
              type="text" placeholder="Short description..." 
              className="bg-gray-50 border border-gray-200 rounded-xl px-4 py-2 text-sm focus:ring-2 focus:ring-brand-500 outline-none"
              value={newItem.description} onChange={e => setNewItem({...newItem, description: e.target.value})}
            />
          </div>
          <button type="submit" className="bg-brand-500 text-white font-bold rounded-xl px-4 py-2.5 hover:bg-brand-600 transition-all text-sm mt-1">
            Add to Menu
          </button>
        </form>
      )}

      {/* Category tabs */}
      <div className="flex flex-wrap gap-2">
        {CATEGORIES.map(cat => (
          <button
            key={cat}
            id={`tab-${cat.replace(/\s+/g,'-').toLowerCase()}`}
            onClick={() => setActiveCategory(cat)}
            className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all border
              ${activeCategory === cat
                ? 'bg-brand-50 text-brand-600 border-brand-200 shadow-sm'
                : 'bg-white text-gray-500 border-gray-200 hover:border-gray-300 hover:text-gray-900 shadow-sm'
              }
            `}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Item list — Module 4: map() with uuid keys */}
      <div className="flex flex-col gap-2">
        {filtered.map(item => (
          <div
            key={item.id}
            className={`bg-white border border-gray-100 shadow-sm p-4 rounded-xl flex items-center gap-4 transition-opacity
              ${!item.inStock ? 'opacity-50 grayscale' : ''}
            `}
          >
            <span className="text-2xl">{item.emoji}</span>
            <div className="flex-1 min-w-0 flex flex-col gap-1">
              <p className="text-gray-900 font-bold text-sm">{item.name}</p>
              <div className="flex items-center gap-2 text-xs text-gray-500 font-medium">
                {editingId === item.id ? (
                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-1">
                      <span className="text-gray-800">₹</span>
                      <input 
                        type="number" 
                        autoFocus
                        className="w-16 border border-brand-200 rounded px-1 py-0.5 text-gray-900 outline-none focus:ring-1 focus:ring-brand-500"
                        value={editData.price}
                        onChange={e => setEditData({...editData, price: e.target.value})}
                        onKeyDown={(e) => e.key === 'Enter' && handleEditSave(item.id)}
                      />
                    </div>
                    <div className="flex items-center gap-1">
                      <span className="text-gray-800">⏱</span>
                      <input 
                        type="number" 
                        className="w-12 border border-brand-200 rounded px-1 py-0.5 text-gray-900 outline-none focus:ring-1 focus:ring-brand-500"
                        value={editData.prepTime}
                        onChange={e => setEditData({...editData, prepTime: e.target.value})}
                        onKeyDown={(e) => e.key === 'Enter' && handleEditSave(item.id)}
                      />
                      <span className="text-gray-500">m</span>
                    </div>
                    <button 
                      onClick={() => handleEditSave(item.id)}
                      className="ml-1 text-emerald-600 font-bold hover:text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded"
                    >
                      Save
                    </button>
                  </div>
                ) : (
                  <div className="flex items-center gap-2 group">
                    <span>₹{item.price}</span>
                    <span>· ⏱ {item.prepTime > 0 ? `${item.prepTime} min` : 'Instant'}</span>
                    <button 
                      onClick={() => { 
                        setEditingId(item.id); 
                        setEditData({ price: item.price, prepTime: item.prepTime }); 
                      }}
                      className="opacity-0 group-hover:opacity-100 text-brand-500 hover:text-brand-700 transition-opacity ml-1"
                      title="Edit Details"
                    >
                      ✎
                    </button>
                  </div>
                )}
              </div>
            </div>
            {/* Stock status badge */}
            {item.inStock
              ? <span className="badge badge-emerald">In Stock</span>
              : <span className="badge badge-rose">Out of Stock</span>
            }
            {/* Toggle switch */}
            <label
              className="toggle"
              title={item.inStock ? 'Mark Out of Stock' : 'Mark In Stock'}
              id={`toggle-${item.id}`}
            >
              <input
                type="checkbox"
                checked={item.inStock}
                onChange={() => toggleItemStock(item.id)}
              />
              <span className="toggle-slider" />
            </label>
          </div>
        ))}
        {filtered.length === 0 && (
          <div className="text-center py-8 text-gray-400 font-medium text-sm border border-dashed border-gray-200 rounded-xl">
            No items in this category.
          </div>
        )}
      </div>
    </div>
  );
}

// src/components/student/CartSidebar.jsx
// Module 1-3: useState, conditional rendering, props
// Module 9-10: useContext via useGlobal

import React, { useState } from 'react';
import { useGlobal } from '../../context/GlobalContext';
import { calcCartTotal, formatWaitTime } from '../../utils/queueUtils';

export default function CartSidebar({ onOrderPlaced }) {
  const {
    cart, removeFromCart, updateQty, clearCart,
    placeOrder, getEstimatedWait,
    user, orders,
  } = useGlobal();

  const [placed, setPlaced]   = useState(false);
  const [loading, setLoading] = useState(false);
  const [lastOrder, setLastOrder] = useState(null);

  const total     = calcCartTotal(cart);
  const waitMins  = getEstimatedWait();
  const isEmpty   = cart.length === 0;

  const handlePlaceOrder = async () => {
    if (isEmpty) return;
    setLoading(true);
    await new Promise(r => setTimeout(r, 600));
    const order = placeOrder();
    setLastOrder(order);
    setPlaced(true);
    setLoading(false);
    if (onOrderPlaced) onOrderPlaced(order);
  };

  const handleNewOrder = () => {
    setPlaced(false);
    setLastOrder(null);
  };

  // ── Success screen ─────────────────────────────────
  if (placed && lastOrder) {
    return (
      <div className="flex flex-col gap-5 animate-fade-in">
        <div className="text-center py-4">
          <div className="text-5xl mb-3 animate-float">✅</div>
          <h3 className="text-emerald-600 font-bold text-lg">Order Placed!</h3>
          <p className="text-gray-500 text-sm mt-1">Your order is now in the queue.</p>
        </div>

        {/* Order summary */}
        <div className="bg-gray-50 border border-gray-100 p-4 rounded-xl flex flex-col gap-2 shadow-sm">
          <p className="text-gray-500 text-xs font-semibold uppercase tracking-wider mb-1">Order Summary</p>
          {lastOrder.items.map(item => (
            <div key={item.itemId} className="flex justify-between text-sm">
              <span className="text-gray-900 font-medium">{item.emoji} {item.name} ×{item.qty}</span>
              <span className="text-gray-600">₹{item.price * item.qty}</span>
            </div>
          ))}
          <div className="divider" />
          <div className="flex justify-between font-semibold">
            <span className="text-gray-900">Total</span>
            <span className="text-brand-600">₹{lastOrder.items.reduce((a,i) => a + i.price * i.qty, 0)}</span>
          </div>
        </div>

        {/* Wait time */}
        <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-orange-50 border border-brand-100">
          <span className="text-2xl">⏱</span>
          <div>
            <p className="text-brand-600 font-semibold text-sm">Estimated Wait</p>
            <p className="text-brand-700 font-bold text-xl">{formatWaitTime(lastOrder.totalPrepTime)}</p>
          </div>
        </div>

        <button
          id="btn-new-order"
          onClick={handleNewOrder}
          className="btn-primary w-full py-3"
        >
          Place Another Order
        </button>
      </div>
    );
  }

  // ── Main cart view ──────────────────────────────────
  return (
    <div className="flex flex-col gap-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-gray-900 font-bold text-lg flex items-center gap-2">
          🛒 Cart
          {!isEmpty && (
            <span className="px-2 py-0.5 rounded-full bg-brand-100 text-brand-600 text-xs font-bold">{cart.reduce((a,c)=>a+c.qty,0)}</span>
          )}
        </h2>
        {!isEmpty && (
          <button
            id="btn-clear-cart"
            onClick={clearCart}
            className="text-gray-400 hover:text-gray-600 text-xs transition-colors font-medium"
          >
            Clear all
          </button>
        )}
      </div>

      {/* Empty state — conditional rendering (Module 3) */}
      {isEmpty ? (
        <div className="flex flex-col items-center justify-center py-10 gap-3 text-center">
          <span className="text-4xl opacity-30 grayscale">🍽️</span>
          <p className="text-gray-500 text-sm">Your cart is empty.<br/>Browse the menu and add items!</p>
        </div>
      ) : (
        <>
          {/* Cart items — map() with key (Module 4) */}
          <div className="flex flex-col gap-2 max-h-[35vh] overflow-y-auto pr-1">
            {cart.map(item => (
              <div
                key={item.itemId}
                className="bg-white border border-gray-100 shadow-sm p-3 rounded-xl flex items-center gap-3"
              >
                <span className="text-2xl">{item.emoji}</span>
                <div className="flex-1 min-w-0">
                  <p className="text-gray-900 text-sm font-bold truncate">{item.name}</p>
                  <p className="text-gray-500 text-xs font-medium">₹{item.price} each</p>
                </div>
                {/* Qty controls */}
                <div className="flex items-center gap-1 bg-gray-50 border border-gray-200 rounded-lg p-0.5">
                  <button
                    onClick={() => updateQty(item.itemId, item.qty - 1)}
                    className="w-7 h-7 rounded-md hover:bg-white text-gray-700 text-sm flex items-center justify-center transition-colors shadow-sm"
                  >−</button>
                  <span className="text-gray-900 text-sm font-bold w-5 text-center">{item.qty}</span>
                  <button
                    onClick={() => updateQty(item.itemId, item.qty + 1)}
                    className="w-7 h-7 rounded-md hover:bg-white text-gray-700 text-sm flex items-center justify-center transition-colors shadow-sm"
                  >+</button>
                </div>
                <button
                  onClick={() => removeFromCart(item.itemId)}
                  className="text-gray-400 hover:text-red-500 text-sm transition-colors ml-1"
                >✕</button>
              </div>
            ))}
          </div>

          <div className="divider" />

          {/* Live wait time */}
          <div className="flex items-center gap-3 px-3 py-2.5 rounded-xl bg-orange-50 border border-brand-100">
            <span className="text-xl">⏱</span>
            <div className="flex-1">
              <p className="text-brand-600 text-xs font-semibold">Estimated Wait</p>
              <p className="text-brand-700 font-bold text-lg">{formatWaitTime(waitMins)}</p>
            </div>
            <div className="text-right">
              <p className="text-gray-500 text-xs">Queue ahead</p>
              <p className="text-gray-900 text-sm font-semibold">
                {orders.filter(o => o.status !== 'ready').length} orders
              </p>
            </div>
          </div>

          {/* Total + CTA */}
          <div className="bg-white border border-gray-100 shadow-sm rounded-xl p-3 flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-xs font-semibold">Order Total</p>
              <p className="text-gray-900 font-black text-xl">₹{total}</p>
            </div>
          </div>

          <button
            id="btn-place-order"
            onClick={handlePlaceOrder}
            className="btn-primary shadow-float w-full py-3.5 text-base"
            disabled={loading || isEmpty}
          >
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <span className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                Placing Order…
              </span>
            ) : (
              `Place Order • ₹${total}`
            )}
          </button>
        </>
      )}
    </div>
  );
}

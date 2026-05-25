// src/utils/queueUtils.js
// Module 3, 9-10: Pure utility functions for dynamic wait time calculation.

/**
 * Calculate the estimated wait time for a new order.
 *
 * Formula:
 *   userPrepTime  = sum of (item.prepTime × qty) for each item in the cart
 *   queuePrepTime = sum of totalPrepTime for all active orders (new / preparing)
 *   estimatedWait = userPrepTime + queuePrepTime  (minutes)
 *
 * @param {Array} cart   - Array of { prepTime, qty } from global cart state
 * @param {Array} orders - Array of { totalPrepTime, status } from global order queue
 * @returns {number} estimated wait in minutes
 */
export function calculateWaitTime(cart, orders) {
  const userPrepTime = cart.reduce(
    (acc, item) => acc + (item.prepTime || 0) * item.qty,
    0
  );

  const queuePrepTime = orders
    .filter(o => o.status === 'new' || o.status === 'preparing')
    .reduce((acc, o) => acc + (o.totalPrepTime || 0), 0);

  return userPrepTime + queuePrepTime;
}

/**
 * Calculate total prep time for a set of cart items.
 * Used when creating a new order record.
 */
export function calcOrderPrepTime(cartItems) {
  return cartItems.reduce(
    (acc, item) => acc + (item.prepTime || 0) * item.qty,
    0
  );
}

/**
 * Format minutes as a human-readable string.
 * e.g., 0 → "< 1 min" | 1 → "~1 min" | 7 → "~7 mins"
 */
export function formatWaitTime(minutes) {
  if (minutes <= 0) return '< 1 min';
  if (minutes === 1) return '~1 min';
  return `~${minutes} mins`;
}

/**
 * Calculate the total price of cart items.
 */
export function calcCartTotal(cartItems) {
  return cartItems.reduce(
    (acc, item) => acc + item.price * item.qty,
    0
  );
}

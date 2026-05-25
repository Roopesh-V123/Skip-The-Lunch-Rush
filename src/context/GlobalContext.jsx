// src/context/GlobalContext.jsx
// Modules 5, 9-10: Context API Provider — single source of truth.
// Manages: auth session, menu state, cart, and Kanban order queue.

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
} from 'react';
import { v4 as uuidv4 } from 'uuid';
import { MENU_ITEMS } from '../data/menuData';
import { saveToken, removeToken, decodeToken } from '../utils/auth';
import { calcOrderPrepTime, calculateWaitTime } from '../utils/queueUtils';

/* ─── Create Context ──────────────────────────────────── */
export const GlobalContext = createContext(null);

/* ─── Custom hook for consuming context ──────────────── */
export function useGlobal() {
  const ctx = useContext(GlobalContext);
  if (!ctx) throw new Error('useGlobal must be used inside <GlobalProvider>');
  return ctx;
}

/* ─── Provider Component ──────────────────────────────── */
export function GlobalProvider({ children }) {
  // ── Auth State ─────────────────────────────────────────
  const [user, setUser] = useState(null);        // { name, studentId, role }
  const [token, setToken] = useState(null);

  // ── Menu State (fetched via useEffect — Module 5) ──────
  const [menuItems, setMenuItems] = useState(() => {
    const saved = localStorage.getItem('aurora_menu');
    return saved ? JSON.parse(saved) : [];
  });
  const [menuLoading, setMenuLoading] = useState(!localStorage.getItem('aurora_menu'));

  // ── Cart State ─────────────────────────────────────────
  // Each cart item: { itemId, name, price, prepTime, qty, emoji }
  const [cart, setCart] = useState([]);

  // ── Order Queue (Kanban) ───────────────────────────────
  // Each order: { id, studentName, studentId, items, totalPrepTime, placedAt, status }
  // status: 'new' | 'preparing' | 'ready'
  const [orders, setOrders] = useState(() => {
    const saved = localStorage.getItem('aurora_orders');
    return saved ? JSON.parse(saved) : [];
  });

  // ── Hydrate auth from localStorage on mount ────────────
  useEffect(() => {
    const decoded = decodeToken();
    if (decoded) {
      setUser(decoded);
      setToken(localStorage.getItem('aurora_token'));
    }
  }, []);

  // ── Module 5-6: Simulate API call to fetch menu data ───
  useEffect(() => {
    if (menuItems.length === 0) {
      setMenuLoading(true);
      const timer = setTimeout(() => {
        // Deep-clone so we can mutate inStock independently of the static source
        const initialMenu = MENU_ITEMS.map(item => ({ ...item }));
        setMenuItems(initialMenu);
        localStorage.setItem('aurora_menu', JSON.stringify(initialMenu));
        setMenuLoading(false);
      }, 600); // 600ms simulated network latency
      return () => clearTimeout(timer); // cleanup — Module 5 lifecycle
    }
  }, [menuItems.length]);

  // ── Cross-Tab Sync & Persistence ───────────────────────
  // 1. Save to localStorage whenever state changes
  useEffect(() => {
    localStorage.setItem('aurora_orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    if (menuItems.length > 0) {
      localStorage.setItem('aurora_menu', JSON.stringify(menuItems));
    }
  }, [menuItems]);

  // 2. Listen to storage events from other tabs
  useEffect(() => {
    const handleStorage = (e) => {
      if (e.key === 'aurora_orders' && e.newValue) {
        setOrders(JSON.parse(e.newValue));
      }
      if (e.key === 'aurora_menu' && e.newValue) {
        setMenuItems(JSON.parse(e.newValue));
      }
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  // ── Auth Actions ───────────────────────────────────────
  const login = useCallback((userData) => {
    saveToken(userData);
    setUser(userData);
    setToken(localStorage.getItem('aurora_token'));
  }, []);

  const logout = useCallback(() => {
    removeToken();
    setUser(null);
    setToken(null);
    setCart([]);
  }, []);

  // ── Menu Actions ───────────────────────────────────────
  // Toggle in-stock status from the Canteen panel
  const toggleItemStock = useCallback((itemId) => {
    setMenuItems(prev =>
      prev.map(item =>           // Module 4: immutable update with map()
        item.id === itemId
          ? { ...item, inStock: !item.inStock }
          : item
      )
    );
  }, []);

  const updateItemDetails = useCallback((itemId, updates) => {
    setMenuItems(prev =>
      prev.map(item =>
        item.id === itemId
          ? { ...item, ...updates }
          : item
      )
    );
  }, []);

  const addMenuItem = useCallback((newItemData) => {
    const newItem = {
      id: uuidv4(),
      ...newItemData,
      inStock: true,
    };
    setMenuItems(prev => [...prev, newItem]);
  }, []);

  // ── Cart Actions ───────────────────────────────────────
  const addToCart = useCallback((menuItem) => {
    setCart(prev => {
      const exists = prev.find(c => c.itemId === menuItem.id);
      if (exists) {
        // Increment qty — immutable update (Module 4)
        return prev.map(c =>
          c.itemId === menuItem.id ? { ...c, qty: c.qty + 1 } : c
        );
      }
      return [
        ...prev,
        {
          itemId:   menuItem.id,
          name:     menuItem.name,
          price:    menuItem.price,
          prepTime: menuItem.prepTime,
          qty:      1,
          emoji:    menuItem.emoji,
        },
      ];
    });
  }, []);

  const removeFromCart = useCallback((itemId) => {
    setCart(prev => prev.filter(c => c.itemId !== itemId));
  }, []);

  const updateQty = useCallback((itemId, qty) => {
    if (qty < 1) {
      setCart(prev => prev.filter(c => c.itemId !== itemId));
      return;
    }
    setCart(prev =>
      prev.map(c => (c.itemId === itemId ? { ...c, qty } : c))
    );
  }, []);

  const clearCart = useCallback(() => setCart([]), []);

  // ── Order Actions ──────────────────────────────────────
  const placeOrder = useCallback(() => {
    if (!user || cart.length === 0) return null;

    const totalPrepTime = calcOrderPrepTime(cart);

    const newOrder = {
      id:          uuidv4(),
      studentName: user.name,
      studentId:   user.studentId || 'N/A',
      items:       cart.map(c => ({ ...c })),   // snapshot
      totalPrepTime,
      placedAt:    new Date().toISOString(),
      status:      'new',
    };

    setOrders(prev => [...prev, newOrder]);
    setCart([]);
    return newOrder;
  }, [user, cart]);

  // Advance an order through the Kanban pipeline
  const moveOrderStatus = useCallback((orderId) => {
    setOrders(prev =>
      prev.map(order => {
        if (order.id !== orderId) return order;
        const next =
          order.status === 'new'       ? 'preparing' :
          order.status === 'preparing' ? 'ready'     :
          order.status;                               // 'ready' is terminal
        return { ...order, status: next };
      })
    );
  }, []);

  const markOrderCollected = useCallback((orderId) => {
    setOrders(prev =>
      prev.map(order =>
        order.id === orderId ? { ...order, status: 'collected' } : order
      )
    );
  }, []);

  const deleteOrder = useCallback((orderId) => {
    setOrders(prev => prev.filter(order => order.id !== orderId));
  }, []);

  // ── Derived: estimated wait for current cart ───────────
  const getEstimatedWait = useCallback(() => {
    return calculateWaitTime(cart, orders);
  }, [cart, orders]);

  /* ── Context Value ──────────────────────────────────── */
  const value = {
    // Auth
    user, token,
    login, logout,

    // Menu
    menuItems, menuLoading,
    toggleItemStock, updateItemDetails, addMenuItem,

    // Cart
    cart,
    addToCart, removeFromCart, updateQty, clearCart,

    // Orders
    orders,
    placeOrder, moveOrderStatus, markOrderCollected, deleteOrder,

    // Queue
    getEstimatedWait,
  };

  return (
    <GlobalContext.Provider value={value}>
      {children}
    </GlobalContext.Provider>
  );
}

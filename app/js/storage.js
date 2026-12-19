/**
 * Safe localStorage wrapper for TechZone.
 * Centralizes all storage keys so teammates can inspect or extend state easily.
 */
import { SEED_USERS } from './data.js';

const KEYS = {
  theme: 'techzone_theme',
  users: 'techzone_users',
  session: 'techzone_session',
  cart: 'techzone_cart',
  wishlist: 'techzone_wishlist',
  compare: 'techzone_compare',
  orders: 'techzone_orders'
};

function readJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeJSON(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors in restricted environments
  }
}

// Theme (dark mode by default)
export function getTheme() {
  const saved = localStorage.getItem(KEYS.theme);
  return saved === 'light' || saved === 'dark' ? saved : 'dark';
}

export function saveTheme(theme) {
  localStorage.setItem(KEYS.theme, theme);
}

// Users & Session
export function getUsers() {
  const users = readJSON(KEYS.users, null);
  if (!Array.isArray(users) || users.length === 0) {
    writeJSON(KEYS.users, SEED_USERS);
    return [...SEED_USERS];
  }
  return users;
}

export function saveUsers(users) {
  writeJSON(KEYS.users, users);
}

export function getSessionUser() {
  return readJSON(KEYS.session, null);
}

export function saveSessionUser(user) {
  if (!user) {
    localStorage.removeItem(KEYS.session);
    return;
  }
  // Never store password in active session object
  const safeUser = { id: user.id, name: user.name, email: user.email };
  writeJSON(KEYS.session, safeUser);
}

// Shopping Cart: array of { productId, qty }
export function getCart() {
  const cart = readJSON(KEYS.cart, []);
  return Array.isArray(cart) ? cart : [];
}

export function saveCart(cart) {
  writeJSON(KEYS.cart, cart);
}

// Wishlist: array of productId strings
export function getWishlist() {
  const list = readJSON(KEYS.wishlist, []);
  return Array.isArray(list) ? list : [];
}

export function saveWishlist(list) {
  writeJSON(KEYS.wishlist, list);
}

// Comparison list: array of productId strings
export function getCompareList() {
  const list = readJSON(KEYS.compare, []);
  return Array.isArray(list) ? list : [];
}

export function saveCompareList(list) {
  writeJSON(KEYS.compare, list);
}

// Orders: array of order objects
export function getOrders() {
  const orders = readJSON(KEYS.orders, []);
  return Array.isArray(orders) ? orders : [];
}

export function saveOrders(orders) {
  writeJSON(KEYS.orders, orders);
}

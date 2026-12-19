/**
 * TechZone Main App Controller.
 * Connects theme switcher, view navigation, overlays, and feature modules.
 */
import { getTheme, saveTheme } from './storage.js';
import { initAuth, closeAuthModal } from './auth.js';
import { initCatalog, renderCatalog } from './catalog.js';
import { initCompare, closeCompareModal, registerCompareRefresh } from './compare.js';
import { initWishlist, renderWishlistView, registerWishlistRefresh } from './wishlist.js';
import { initCart, closeCartDrawer, registerCheckoutNavigator } from './cart.js';
import {
  initCheckout,
  renderCheckoutSummary,
  renderOrderHistory,
  registerViewSwitcher
} from './checkout.js';

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  const toggleBtn = document.getElementById('theme-toggle-btn');
  const iconEl = document.getElementById('theme-icon');
  const labelEl = document.getElementById('theme-label');

  const isDark = theme === 'dark';
  if (iconEl) iconEl.textContent = isDark ? '☀' : '☾';
  if (labelEl) labelEl.textContent = isDark ? 'Light' : 'Dark';
  if (toggleBtn) {
    toggleBtn.setAttribute('aria-pressed', String(!isDark));
    toggleBtn.setAttribute('aria-label', isDark ? 'Switch to light theme' : 'Switch to dark theme');
  }
}

function toggleTheme() {
  const current = document.documentElement.getAttribute('data-theme') || 'dark';
  const next = current === 'dark' ? 'light' : 'dark';
  saveTheme(next);
  applyTheme(next);
}

function showView(viewName) {
  const sections = ['shop', 'wishlist', 'checkout', 'confirmation', 'orders'];
  sections.forEach((name) => {
    const el = document.getElementById(`view-${name}`);
    if (el) el.classList.toggle('hidden', name !== viewName);
  });

  document.querySelectorAll('.nav-btn[data-view]').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.view === viewName);
  });

  if (viewName === 'shop') renderCatalog();
  if (viewName === 'wishlist') renderWishlistView();
  if (viewName === 'checkout') renderCheckoutSummary();
  if (viewName === 'orders') renderOrderHistory();

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function initApp() {
  // 1. Apply saved theme immediately (defaults to sleek dark mode)
  applyTheme(getTheme());
  document.getElementById('theme-toggle-btn')?.addEventListener('click', toggleTheme);

  // 2. Wire cross-module refresh hooks
  registerCompareRefresh(() => {
    renderCatalog();
    renderWishlistView();
  });
  registerWishlistRefresh(() => {
    renderCatalog();
  });
  registerCheckoutNavigator(() => showView('checkout'));
  registerViewSwitcher(showView);

  // 3. Initialize all feature modules
  initAuth();
  initCart();
  initCompare();
  initWishlist();
  initCatalog();
  initCheckout();

  // 4. Navigation buttons
  document.querySelectorAll('[data-view]').forEach((btn) => {
    btn.addEventListener('click', () => showView(btn.dataset.view));
  });

  // 5. Clicking backdrop or pressing Escape closes open drawer/modals
  document.getElementById('overlay-backdrop')?.addEventListener('click', () => {
    closeCartDrawer();
    closeAuthModal();
    closeCompareModal();
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeCartDrawer();
      closeAuthModal();
      closeCompareModal();
    }
  });
}

document.addEventListener('DOMContentLoaded', initApp);

/**
 * Reusable UI Helpers: formatting, stock badges, star ratings, toasts, and overlays.
 */
import { APP_CONFIG } from './data.js';

export function formatCurrency(amount) {
  const rounded = Math.round(Number(amount) || 0);
  return `${APP_CONFIG.currencySymbol}${rounded.toLocaleString('en-IN')}`;
}

export function getStockBadge(stock) {
  if (stock <= 0) {
    return { label: 'Out of Stock', className: 'out-of-stock' };
  }
  if (stock <= 2) {
    return { label: `Only ${stock} Left`, className: 'low-stock' };
  }
  return { label: 'In Stock', className: 'in-stock' };
}

export function renderStars(rating) {
  const filled = Math.round(rating);
  return '★'.repeat(filled) + '☆'.repeat(Math.max(0, 5 - filled));
}

export function escapeHTML(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/**
 * Show a temporary toast notification in the top-right corner.
 */
export function showToast(message, type = 'info') {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.setAttribute('role', 'status');
  toast.setAttribute('data-testid', 'toast-message');
  toast.textContent = message;

  container.appendChild(toast);

  // Keep max 3 stacked toasts so the UI stays tidy
  while (container.children.length > 3) {
    container.firstElementChild.remove();
  }

  window.setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(20px)';
    toast.style.transition = 'opacity 220ms ease, transform 220ms ease';
    window.setTimeout(() => toast.remove(), 230);
  }, 3000);
}

/**
 * Shared backdrop management for drawer and modals.
 */
export function syncBackdrop() {
  const backdrop = document.getElementById('overlay-backdrop');
  const cartOpen = document.getElementById('cart-drawer')?.classList.contains('open');
  const authOpen = document.getElementById('auth-modal')?.classList.contains('open');
  const compareOpen = document.getElementById('compare-modal')?.classList.contains('open');
  const anyOpen = Boolean(cartOpen || authOpen || compareOpen);

  backdrop?.classList.toggle('hidden', !anyOpen);
  document.body.style.overflow = anyOpen ? 'hidden' : '';
}

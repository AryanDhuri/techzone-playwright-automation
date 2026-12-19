/**
 * Wishlist Management Module.
 * Supports toggling wishlist items, badge updates, and a dedicated Wishlist view.
 */
import { PRODUCTS } from './data.js';
import { getWishlist, saveWishlist } from './storage.js';
import { showToast } from './ui.js';
import { buildProductCardHTML } from './catalog.js';
import { toggleCompare } from './compare.js';
import { addToCart } from './cart.js';

let onWishlistUpdate = () => {};

export function registerWishlistRefresh(fn) {
  onWishlistUpdate = fn;
}

export function isInWishlist(productId) {
  return getWishlist().includes(productId);
}

export function toggleWishlist(productId) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;

  const list = getWishlist();
  const idx = list.indexOf(productId);

  if (idx >= 0) {
    list.splice(idx, 1);
    saveWishlist(list);
    showToast(`Removed ${product.name} from wishlist`, 'info');
  } else {
    list.push(productId);
    saveWishlist(list);
    showToast(`Added ${product.name} to wishlist`, 'success');
  }

  renderWishlistBadge();
  renderWishlistView();
  onWishlistUpdate();
}

export function renderWishlistBadge() {
  const badge = document.getElementById('wishlist-count');
  if (badge) badge.textContent = String(getWishlist().length);
}

export function renderWishlistView() {
  const grid = document.getElementById('wishlist-grid');
  const emptyEl = document.getElementById('wishlist-empty');
  if (!grid || !emptyEl) return;

  const items = getWishlist()
    .map((id) => PRODUCTS.find((p) => p.id === id))
    .filter(Boolean);

  if (items.length === 0) {
    grid.innerHTML = '';
    emptyEl.classList.remove('hidden');
    return;
  }

  emptyEl.classList.add('hidden');
  grid.innerHTML = items.map((p) => buildProductCardHTML(p, { context: 'wishlist' })).join('');
}

export function initWishlist() {
  renderWishlistBadge();
  renderWishlistView();

  document.getElementById('wishlist-grid')?.addEventListener('click', (event) => {
    const btn = event.target.closest('button[data-action]');
    if (!btn) return;
    const { action, productId } = btn.dataset;
    if (action === 'add-to-cart') addToCart(productId);
    if (action === 'wishlist') toggleWishlist(productId);
    if (action === 'compare') toggleCompare(productId);
  });
}

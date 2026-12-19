/**
 * Slide-out Shopping Cart Drawer Module.
 * Handles add/remove, quantity controls, boundary validation
 * (0, negative, and exceeding available stock), and live Subtotal/Tax/Total math.
 */
import { APP_CONFIG, PRODUCTS } from './data.js';
import { getCart, saveCart } from './storage.js';
import { getProductSVG } from './icons.js';
import { formatCurrency, escapeHTML, showToast, syncBackdrop } from './ui.js';

// Stores per-item inline validation messages during boundary interactions
const itemErrors = new Map();
let onNavigateToCheckout = () => {};

export function registerCheckoutNavigator(fn) {
  onNavigateToCheckout = fn;
}

export function getCartDetails() {
  const cart = getCart();
  const items = cart
    .map((entry) => {
      const product = PRODUCTS.find((p) => p.id === entry.productId);
      if (!product) return null;
      return {
        product,
        qty: entry.qty,
        lineTotal: product.price * entry.qty
      };
    })
    .filter(Boolean);

  const totalCount = items.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = items.reduce((sum, item) => sum + item.lineTotal, 0);
  const tax = Math.round(subtotal * APP_CONFIG.taxRate);
  const total = subtotal + tax;

  return { items, totalCount, subtotal, tax, total };
}

export function openCartDrawer() {
  const drawer = document.getElementById('cart-drawer');
  if (!drawer) return;
  renderCartDrawer();
  drawer.classList.add('open');
  drawer.setAttribute('aria-hidden', 'false');
  syncBackdrop();
}

export function closeCartDrawer() {
  const drawer = document.getElementById('cart-drawer');
  if (!drawer) return;
  drawer.classList.remove('open');
  drawer.setAttribute('aria-hidden', 'true');
  syncBackdrop();
}

export function addToCart(productId) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;

  if (product.stock <= 0) {
    showToast(`${product.name} is out of stock.`, 'error');
    return;
  }

  const cart = getCart();
  const existing = cart.find((item) => item.productId === productId);

  if (existing) {
    if (existing.qty >= product.stock) {
      itemErrors.set(productId, `Only ${product.stock} unit(s) available in stock.`);
      showToast(`Maximum stock (${product.stock}) reached for ${product.name}.`, 'warning');
      renderCartDrawer();
      return;
    }
    existing.qty += 1;
    itemErrors.delete(productId);
  } else {
    cart.push({ productId, qty: 1 });
    itemErrors.delete(productId);
  }

  saveCart(cart);
  renderCartDrawer();
  showToast(`Added ${product.name} to cart`, 'success');
}

export function updateCartQuantity(productId, rawValue) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;

  const cart = getCart();
  const item = cart.find((entry) => entry.productId === productId);
  if (!item) return;

  const parsed = Number(rawValue);

  if (!Number.isFinite(parsed) || String(rawValue).trim() === '') {
    itemErrors.set(productId, 'Please enter a valid number.');
    renderCartDrawer();
    return;
  }

  const qty = Math.trunc(parsed);

  if (qty === 0) {
    item.qty = 1;
    itemErrors.set(productId, 'Quantity must be at least 1. Click Remove to delete item.');
    showToast('Minimum quantity is 1. Use Remove to delete.', 'warning');
  } else if (qty < 0) {
    item.qty = 1;
    itemErrors.set(productId, 'Quantity cannot be negative. Reset to 1.');
    showToast('Quantity cannot be negative.', 'error');
  } else if (qty > product.stock) {
    item.qty = product.stock;
    itemErrors.set(productId, `Only ${product.stock} unit(s) available in stock.`);
    showToast(`Only ${product.stock} available in stock for ${product.name}.`, 'warning');
  } else {
    item.qty = qty;
    itemErrors.delete(productId);
  }

  saveCart(cart);
  renderCartDrawer();
}

export function removeFromCart(productId) {
  const product = PRODUCTS.find((p) => p.id === productId);
  const cart = getCart().filter((entry) => entry.productId !== productId);
  itemErrors.delete(productId);
  saveCart(cart);
  renderCartDrawer();
  if (product) {
    showToast(`Removed ${product.name} from cart`, 'info');
  }
}

export function clearCart() {
  itemErrors.clear();
  saveCart([]);
  renderCartDrawer();
}

export function renderCartDrawer() {
  const { items, totalCount, subtotal, tax, total } = getCartDetails();

  const badge = document.getElementById('cart-count');
  const body = document.getElementById('cart-drawer-body');
  const subtotalEl = document.getElementById('cart-subtotal');
  const taxEl = document.getElementById('cart-tax');
  const totalEl = document.getElementById('cart-total');
  const checkoutBtn = document.getElementById('proceed-checkout-btn');
  const clearBtn = document.getElementById('clear-cart-btn');

  if (badge) badge.textContent = String(totalCount);
  if (subtotalEl) subtotalEl.textContent = formatCurrency(subtotal);
  if (taxEl) taxEl.textContent = formatCurrency(tax);
  if (totalEl) totalEl.textContent = formatCurrency(total);

  const isEmpty = items.length === 0;
  if (checkoutBtn) checkoutBtn.disabled = isEmpty;
  if (clearBtn) clearBtn.disabled = isEmpty;

  if (!body) return;

  if (isEmpty) {
    body.innerHTML = `
      <div class="empty-state" data-testid="cart-empty-state">
        <h3>Your cart is empty</h3>
        <p>Browse laptops, smartphones, headphones, and accessories to add items.</p>
      </div>`;
    return;
  }

  body.innerHTML = items
    .map(({ product, qty, lineTotal }) => {
      const errorMsg = itemErrors.get(product.id) || '';
      return `
        <div class="cart-item" data-testid="cart-item-${product.id}">
          <div class="cart-item-thumb">${getProductSVG(product.iconType, product.accent)}</div>
          <div class="cart-item-info">
            <div class="cart-item-title">${escapeHTML(product.name)}</div>
            <div class="cart-item-price">
              ${formatCurrency(product.price)} × ${qty} = <strong data-testid="cart-line-total-${product.id}">${formatCurrency(lineTotal)}</strong>
            </div>
            <div class="cart-item-price">Stock available: ${product.stock}</div>
            <div class="qty-controls">
              <button
                type="button"
                class="qty-btn"
                data-cart-action="dec"
                data-product-id="${product.id}"
                data-testid="cart-qty-dec-${product.id}"
                aria-label="Decrease quantity of ${escapeHTML(product.name)}"
              >−</button>
              <input
                type="number"
                class="qty-input"
                value="${qty}"
                data-cart-input="${product.id}"
                data-testid="cart-qty-input-${product.id}"
                aria-label="Quantity for ${escapeHTML(product.name)}"
              />
              <button
                type="button"
                class="qty-btn"
                data-cart-action="inc"
                data-product-id="${product.id}"
                data-testid="cart-qty-inc-${product.id}"
                aria-label="Increase quantity of ${escapeHTML(product.name)}"
              >+</button>
              <button
                type="button"
                class="btn btn-danger btn-sm"
                data-cart-action="remove"
                data-product-id="${product.id}"
                data-testid="cart-remove-${product.id}"
              >Remove</button>
            </div>
            ${errorMsg ? `<div class="cart-item-error" data-testid="cart-item-error-${product.id}">${escapeHTML(errorMsg)}</div>` : ''}
          </div>
        </div>`;
    })
    .join('');
}

export function initCart() {
  renderCartDrawer();

  document.getElementById('open-cart-btn')?.addEventListener('click', openCartDrawer);
  document.getElementById('close-cart-btn')?.addEventListener('click', closeCartDrawer);
  document.getElementById('clear-cart-btn')?.addEventListener('click', () => {
    clearCart();
    showToast('Shopping cart cleared', 'info');
  });

  document.getElementById('proceed-checkout-btn')?.addEventListener('click', () => {
    closeCartDrawer();
    onNavigateToCheckout();
  });

  const body = document.getElementById('cart-drawer-body');

  body?.addEventListener('click', (event) => {
    const btn = event.target.closest('button[data-cart-action]');
    if (!btn) return;
    const { cartAction, productId } = btn.dataset;
    const entry = getCart().find((item) => item.productId === productId);
    if (!entry) return;

    if (cartAction === 'dec') updateCartQuantity(productId, entry.qty - 1);
    if (cartAction === 'inc') updateCartQuantity(productId, entry.qty + 1);
    if (cartAction === 'remove') removeFromCart(productId);
  });

  body?.addEventListener('change', (event) => {
    const input = event.target.closest('input[data-cart-input]');
    if (!input) return;
    updateCartQuantity(input.dataset.cartInput, input.value);
  });
}

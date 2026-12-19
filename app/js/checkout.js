/**
 * Checkout, Order Confirmation & Order History Module.
 * Validates shipping and dummy payment fields, saves orders to localStorage,
 * and displays confirmation + historical orders.
 */
import { getOrders, saveOrders } from './storage.js';
import { getCartDetails, clearCart } from './cart.js';
import { getCurrentUser } from './auth.js';
import { formatCurrency, escapeHTML, showToast } from './ui.js';

let onShowView = () => {};

export function registerViewSwitcher(fn) {
  onShowView = fn;
}

function clearCheckoutErrors() {
  document.querySelectorAll('#checkout-form .field-error').forEach((el) => {
    el.textContent = '';
  });
  document.querySelectorAll('#checkout-form .input').forEach((el) => {
    el.classList.remove('error');
  });
  const alertEl = document.getElementById('checkout-alert');
  if (alertEl) {
    alertEl.textContent = '';
    alertEl.className = 'alert-banner error hidden';
  }
}

function setCheckoutError(inputId, errorId, message) {
  const input = document.getElementById(inputId);
  const error = document.getElementById(errorId);
  if (input) input.classList.add('error');
  if (error) error.textContent = message;
}

export function renderCheckoutSummary() {
  const { items, subtotal, tax, total } = getCartDetails();
  const listEl = document.getElementById('checkout-items-list');
  const subtotalEl = document.getElementById('checkout-subtotal');
  const taxEl = document.getElementById('checkout-tax');
  const totalEl = document.getElementById('checkout-total');
  const emptyWarning = document.getElementById('checkout-empty-state');
  const layoutEl = document.getElementById('checkout-layout');

  // Pre-fill logged-in user details if fields are empty
  const user = getCurrentUser();
  const nameInput = document.getElementById('checkout-name');
  const emailInput = document.getElementById('checkout-email');
  if (user) {
    if (nameInput && !nameInput.value) nameInput.value = user.name;
    if (emailInput && !emailInput.value) emailInput.value = user.email;
  }

  if (items.length === 0) {
    emptyWarning?.classList.remove('hidden');
    layoutEl?.classList.add('hidden');
    return;
  }

  emptyWarning?.classList.add('hidden');
  layoutEl?.classList.remove('hidden');

  if (listEl) {
    listEl.innerHTML = items
      .map(
        ({ product, qty, lineTotal }) => `
        <div class="checkout-item-mini">
          <span>${escapeHTML(product.name)} × ${qty}</span>
          <strong>${formatCurrency(lineTotal)}</strong>
        </div>`
      )
      .join('');
  }

  if (subtotalEl) subtotalEl.textContent = formatCurrency(subtotal);
  if (taxEl) taxEl.textContent = formatCurrency(tax);
  if (totalEl) totalEl.textContent = formatCurrency(total);
}

function handleCheckoutSubmit(event) {
  event.preventDefault();
  clearCheckoutErrors();

  const { items, subtotal, tax, total } = getCartDetails();
  if (items.length === 0) {
    showToast('Your cart is empty.', 'warning');
    renderCheckoutSummary();
    return;
  }

  const fullName = document.getElementById('checkout-name').value.trim();
  const email = document.getElementById('checkout-email').value.trim();
  const phone = document.getElementById('checkout-phone').value.trim();
  const address = document.getElementById('checkout-address').value.trim();
  const city = document.getElementById('checkout-city').value.trim();
  const postal = document.getElementById('checkout-postal').value.trim();
  const cardNumber = document.getElementById('checkout-card').value.replace(/\s+/g, '');
  const expiry = document.getElementById('checkout-expiry').value.trim();
  const cvv = document.getElementById('checkout-cvv').value.trim();

  let valid = true;

  if (fullName.length < 2) {
    setCheckoutError('checkout-name', 'checkout-name-error', 'Full name is required.');
    valid = false;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    setCheckoutError('checkout-email', 'checkout-email-error', 'Enter a valid email address.');
    valid = false;
  }
  if (!/^\d{10}$/.test(phone)) {
    setCheckoutError('checkout-phone', 'checkout-phone-error', 'Enter a valid 10-digit phone number.');
    valid = false;
  }
  if (address.length < 6) {
    setCheckoutError('checkout-address', 'checkout-address-error', 'Enter a complete delivery address.');
    valid = false;
  }
  if (city.length < 2) {
    setCheckoutError('checkout-city', 'checkout-city-error', 'City is required.');
    valid = false;
  }
  if (!/^\d{6}$/.test(postal)) {
    setCheckoutError('checkout-postal', 'checkout-postal-error', 'Enter a valid 6-digit PIN code.');
    valid = false;
  }
  if (!/^\d{16}$/.test(cardNumber)) {
    setCheckoutError('checkout-card', 'checkout-card-error', 'Enter a 16-digit dummy card number.');
    valid = false;
  }
  if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(expiry)) {
    setCheckoutError('checkout-expiry', 'checkout-expiry-error', 'Use MM/YY format.');
    valid = false;
  }
  if (!/^\d{3,4}$/.test(cvv)) {
    setCheckoutError('checkout-cvv', 'checkout-cvv-error', 'Enter a 3 or 4 digit CVV.');
    valid = false;
  }

  if (!valid) {
    const alertEl = document.getElementById('checkout-alert');
    if (alertEl) {
      alertEl.textContent = 'Please correct the highlighted checkout fields before placing your order.';
      alertEl.className = 'alert-banner error';
    }
    showToast('Please fix the checkout form errors.', 'error');
    return;
  }

  const user = getCurrentUser();
  const orderId = `TZ-${Date.now().toString().slice(-6)}`;
  const order = {
    id: orderId,
    userEmail: user ? user.email : email,
    customerName: fullName,
    shippingAddress: `${address}, ${city} - ${postal}`,
    phone,
    paymentLast4: cardNumber.slice(-4),
    date: new Date().toLocaleString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }),
    status: 'Confirmed',
    items: items.map(({ product, qty, lineTotal }) => ({
      productId: product.id,
      name: product.name,
      qty,
      price: product.price,
      lineTotal
    })),
    subtotal,
    tax,
    total
  };

  const orders = getOrders();
  orders.unshift(order);
  saveOrders(orders);

  clearCart();
  event.target.reset();
  renderOrderConfirmation(order);
  renderOrderHistory();
  showToast(`Order ${order.id} confirmed!`, 'success');
  onShowView('confirmation');
}

export function renderOrderConfirmation(order) {
  const container = document.getElementById('confirmation-details');
  if (!container || !order) return;

  container.innerHTML = `
    <div class="confirm-icon" aria-hidden="true">✓</div>
    <h2>Order Confirmed!</h2>
    <p style="color: var(--text-secondary); margin-top: 0.35rem;">
      Thank you, <strong>${escapeHTML(order.customerName)}</strong>. Your demo order has been placed successfully.
    </p>

    <div class="confirm-meta">
      <div>
        <span>Order ID</span>
        <strong data-testid="confirmed-order-id">${escapeHTML(order.id)}</strong>
      </div>
      <div>
        <span>Status</span>
        <strong style="color: var(--success);">${escapeHTML(order.status)}</strong>
      </div>
      <div>
        <span>Payment</span>
        <strong>Card •••• ${escapeHTML(order.paymentLast4)}</strong>
      </div>
      <div>
        <span>Grand Total</span>
        <strong data-testid="confirmed-order-total">${formatCurrency(order.total)}</strong>
      </div>
    </div>

    <div class="panel" style="text-align: left; margin-bottom: 1.25rem;">
      <div class="order-items-mini">
        ${order.items
          .map(
            (item) => `
            <div class="order-item-row">
              <span>${escapeHTML(item.name)} × ${item.qty}</span>
              <strong>${formatCurrency(item.lineTotal)}</strong>
            </div>`
          )
          .join('')}
      </div>
      <div class="summary-row" style="margin-top: 0.75rem; border-top: 1px solid var(--border-subtle); padding-top: 0.65rem;">
        <span>Shipping to</span>
        <strong>${escapeHTML(order.shippingAddress)}</strong>
      </div>
    </div>
  `;
}

export function renderOrderHistory() {
  const listEl = document.getElementById('orders-list');
  const emptyEl = document.getElementById('orders-empty');
  const orders = getOrders();

  if (!listEl || !emptyEl) return;

  if (orders.length === 0) {
    listEl.innerHTML = '';
    emptyEl.classList.remove('hidden');
    return;
  }

  emptyEl.classList.add('hidden');
  listEl.innerHTML = orders
    .map(
      (order) => `
      <article class="order-card" data-testid="order-card-${order.id}">
        <div class="order-card-head">
          <div>
            <strong data-testid="order-id-${order.id}">${escapeHTML(order.id)}</strong>
            <div style="font-size: 0.82rem; color: var(--text-secondary);">${escapeHTML(order.date)} • ${escapeHTML(order.shippingAddress)}</div>
          </div>
          <div style="display:flex; align-items:center; gap:0.75rem;">
            <span class="stock-badge in-stock">${escapeHTML(order.status)}</span>
            <strong>${formatCurrency(order.total)}</strong>
          </div>
        </div>
        <div class="order-items-mini">
          ${order.items
            .map(
              (item) => `
              <div class="order-item-row">
                <span>${escapeHTML(item.name)} × ${item.qty}</span>
                <span>${formatCurrency(item.lineTotal)}</span>
              </div>`
            )
            .join('')}
        </div>
      </article>`
    )
    .join('');
}

export function initCheckout() {
  renderOrderHistory();
  document.getElementById('checkout-form')?.addEventListener('submit', handleCheckoutSubmit);
  document.getElementById('back-to-shop-from-checkout')?.addEventListener('click', () => onShowView('shop'));
  document.getElementById('confirm-view-orders-btn')?.addEventListener('click', () => onShowView('orders'));
  document.getElementById('confirm-continue-btn')?.addEventListener('click', () => onShowView('shop'));
  document.getElementById('orders-shop-btn')?.addEventListener('click', () => onShowView('shop'));
}

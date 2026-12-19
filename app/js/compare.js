/**
 * Product Comparison Modal Module.
 * Lets users compare up to 3 products side-by-side in a responsive spec table.
 */
import { APP_CONFIG, PRODUCTS } from './data.js';
import { getCompareList, saveCompareList } from './storage.js';
import { getProductSVG } from './icons.js';
import { formatCurrency, getStockBadge, escapeHTML, showToast, syncBackdrop } from './ui.js';

let onCompareUpdate = () => {};

export function registerCompareRefresh(fn) {
  onCompareUpdate = fn;
}

export function isInCompare(productId) {
  return getCompareList().includes(productId);
}

export function toggleCompare(productId) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;

  const list = getCompareList();
  const idx = list.indexOf(productId);

  if (idx >= 0) {
    list.splice(idx, 1);
    saveCompareList(list);
    showToast(`Removed ${product.name} from comparison`, 'info');
  } else {
    if (list.length >= APP_CONFIG.maxCompareItems) {
      showToast(`You can compare up to ${APP_CONFIG.maxCompareItems} products at once.`, 'warning');
      return;
    }
    list.push(productId);
    saveCompareList(list);
    showToast(`Added ${product.name} to compare`, 'success');
  }

  renderCompareBar();
  onCompareUpdate();
}

export function removeFromCompare(productId) {
  const list = getCompareList().filter((id) => id !== productId);
  saveCompareList(list);
  renderCompareBar();
  renderCompareModal();
  onCompareUpdate();
}

export function clearCompare() {
  saveCompareList([]);
  renderCompareBar();
  closeCompareModal();
  onCompareUpdate();
  showToast('Cleared comparison list', 'info');
}

export function renderCompareBar() {
  const bar = document.getElementById('compare-bar');
  const countEl = document.getElementById('compare-count');
  const list = getCompareList();

  if (countEl) countEl.textContent = String(list.length);
  if (bar) bar.classList.toggle('hidden', list.length === 0);
}

export function renderCompareModal() {
  const body = document.getElementById('compare-modal-body');
  if (!body) return;

  const products = getCompareList()
    .map((id) => PRODUCTS.find((p) => p.id === id))
    .filter(Boolean);

  if (products.length === 0) {
    body.innerHTML = `
      <div class="empty-state">
        <h3>No products selected</h3>
        <p>Click "Compare" on up to ${APP_CONFIG.maxCompareItems} products to view their specs side-by-side.</p>
      </div>`;
    return;
  }

  const rows = [
    { label: 'Brand', render: (p) => escapeHTML(p.brand) },
    { label: 'Category', render: (p) => escapeHTML(p.category) },
    { label: 'Price', render: (p) => `<strong>${formatCurrency(p.price)}</strong>` },
    { label: 'RAM', render: (p) => escapeHTML(p.ram) },
    { label: 'Storage', render: (p) => escapeHTML(p.storage) },
    { label: 'Battery', render: (p) => escapeHTML(p.battery) },
    { label: 'Connectivity', render: (p) => escapeHTML(p.connectivity) },
    { label: 'Rating', render: (p) => `★ ${p.rating} (${p.reviews})` },
    {
      label: 'Availability',
      render: (p) => {
        const b = getStockBadge(p.stock);
        return `<span class="stock-badge ${b.className}">${b.label}</span>`;
      }
    }
  ];

  body.innerHTML = `
    <div class="compare-table-wrap">
      <table class="compare-table" data-testid="compare-table">
        <thead>
          <tr>
            <th>Specification</th>
            ${products
              .map(
                (p) => `
                <td data-testid="compare-col-${p.id}">
                  <div class="compare-product-head">
                    <div class="compare-thumb">${getProductSVG(p.iconType, p.accent)}</div>
                    <strong>${escapeHTML(p.name)}</strong>
                    <button
                      type="button"
                      class="btn btn-danger btn-sm"
                      data-remove-compare="${p.id}"
                      data-testid="compare-remove-${p.id}"
                    >Remove</button>
                  </div>
                </td>`
              )
              .join('')}
          </tr>
        </thead>
        <tbody>
          ${rows
            .map(
              (row) => `
              <tr>
                <th>${row.label}</th>
                ${products.map((p) => `<td>${row.render(p)}</td>`).join('')}
              </tr>`
            )
            .join('')}
        </tbody>
      </table>
    </div>
  `;
}

export function openCompareModal() {
  const modal = document.getElementById('compare-modal');
  if (!modal) return;
  renderCompareModal();
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  syncBackdrop();
}

export function closeCompareModal() {
  const modal = document.getElementById('compare-modal');
  if (!modal) return;
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
  syncBackdrop();
}

export function initCompare() {
  renderCompareBar();

  document.getElementById('open-compare-btn')?.addEventListener('click', openCompareModal);
  document.getElementById('close-compare-btn')?.addEventListener('click', closeCompareModal);
  document.getElementById('clear-compare-btn')?.addEventListener('click', clearCompare);
  document.getElementById('compare-modal-clear-btn')?.addEventListener('click', clearCompare);

  document.getElementById('compare-modal-body')?.addEventListener('click', (event) => {
    const btn = event.target.closest('button[data-remove-compare]');
    if (!btn) return;
    removeFromCompare(btn.dataset.removeCompare);
  });
}

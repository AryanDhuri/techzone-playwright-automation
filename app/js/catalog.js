/**
 * Product Catalogue Module:
 * Renders product grid, populates filter dropdowns, and handles
 * live search, category/brand/RAM/max-price filtering, and sorting.
 */
import { PRODUCTS } from './data.js';
import { getProductSVG } from './icons.js';
import { formatCurrency, getStockBadge, renderStars, escapeHTML } from './ui.js';
import { isInWishlist, toggleWishlist } from './wishlist.js';
import { isInCompare, toggleCompare } from './compare.js';
import { addToCart } from './cart.js';

const MAX_PRICE_DEFAULT = 125000;

function populateFilterOptions() {
  const categorySelect = document.getElementById('filter-category');
  const brandSelect = document.getElementById('filter-brand');

  const categories = [...new Set(PRODUCTS.map((p) => p.category))].sort();
  const brands = [...new Set(PRODUCTS.map((p) => p.brand))].sort();

  if (categorySelect && categorySelect.options.length <= 1) {
    categories.forEach((cat) => {
      const opt = document.createElement('option');
      opt.value = cat;
      opt.textContent = cat;
      categorySelect.appendChild(opt);
    });
  }

  if (brandSelect && brandSelect.options.length <= 1) {
    brands.forEach((brand) => {
      const opt = document.createElement('option');
      opt.value = brand;
      opt.textContent = brand;
      brandSelect.appendChild(opt);
    });
  }
}

export function getFilteredProducts() {
  const search = (document.getElementById('search-input')?.value || '').trim().toLowerCase();
  const category = document.getElementById('filter-category')?.value || 'all';
  const brand = document.getElementById('filter-brand')?.value || 'all';
  const ram = document.getElementById('filter-ram')?.value || 'all';
  const maxPrice = Number(document.getElementById('filter-price')?.value || MAX_PRICE_DEFAULT);
  const sortBy = document.getElementById('filter-sort')?.value || 'featured';

  let list = PRODUCTS.filter((p) => {
    const matchesSearch =
      !search ||
      p.name.toLowerCase().includes(search) ||
      p.brand.toLowerCase().includes(search) ||
      p.category.toLowerCase().includes(search) ||
      p.ram.toLowerCase().includes(search);

    const matchesCategory = category === 'all' || p.category === category;
    const matchesBrand = brand === 'all' || p.brand === brand;
    const matchesRam = ram === 'all' || p.ram === ram;
    const matchesPrice = p.price <= maxPrice;

    return matchesSearch && matchesCategory && matchesBrand && matchesRam && matchesPrice;
  });

  if (sortBy === 'price-asc') {
    list = [...list].sort((a, b) => a.price - b.price);
  } else if (sortBy === 'price-desc') {
    list = [...list].sort((a, b) => b.price - a.price);
  } else if (sortBy === 'rating-desc') {
    list = [...list].sort((a, b) => b.rating - a.rating);
  }

  return list;
}

export function buildProductCardHTML(product, { context = 'catalog' } = {}) {
  const badge = getStockBadge(product.stock);
  const wishActive = isInWishlist(product.id);
  const compareActive = isInCompare(product.id);
  const isOutOfStock = product.stock <= 0;

  return `
    <article class="product-card" data-testid="product-card-${product.id}" data-product-id="${product.id}">
      <div class="card-media">
        ${getProductSVG(product.iconType, product.accent)}
        <button
          type="button"
          class="card-wishlist-btn ${wishActive ? 'active' : ''}"
          data-action="wishlist"
          data-product-id="${product.id}"
          data-testid="${context === 'wishlist' ? `wishlist-remove-${product.id}` : `wishlist-btn-${product.id}`}"
          aria-label="${wishActive ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}"
          title="${wishActive ? 'Remove from wishlist' : 'Add to wishlist'}"
        >${wishActive ? '♥' : '♡'}</button>
      </div>
      <div class="card-body">
        <div class="card-meta-top">
          <span class="card-category">${escapeHTML(product.category)}</span>
          <span class="stock-badge ${badge.className}" data-testid="stock-badge-${product.id}">${badge.label}</span>
        </div>
        <h3 class="card-title" data-testid="product-title-${product.id}">${escapeHTML(product.name)}</h3>
        <span class="card-brand">${escapeHTML(product.brand)}</span>

        <div class="card-specs">
          ${product.ram !== 'N/A' ? `<span class="spec-chip">${escapeHTML(product.ram)} RAM</span>` : ''}
          ${product.storage !== 'N/A' ? `<span class="spec-chip">${escapeHTML(product.storage)}</span>` : ''}
          <span class="spec-chip">${escapeHTML(product.battery)}</span>
        </div>

        <div class="card-rating">
          <span class="stars" aria-label="${product.rating} out of 5 stars">${renderStars(product.rating)}</span>
          <span>${product.rating} (${product.reviews})</span>
        </div>

        <div class="card-price-row">
          <span class="card-price" data-testid="product-price-${product.id}">${formatCurrency(product.price)}</span>
          <span class="card-mrp">${formatCurrency(product.mrp)}</span>
        </div>

        <div class="card-actions">
          <button
            type="button"
            class="btn btn-primary btn-sm"
            data-action="add-to-cart"
            data-product-id="${product.id}"
            data-testid="${context === 'wishlist' ? `wishlist-add-cart-${product.id}` : `add-to-cart-${product.id}`}"
            ${isOutOfStock ? 'disabled' : ''}
          >${isOutOfStock ? 'Out of Stock' : 'Add to Cart'}</button>
          <button
            type="button"
            class="btn btn-secondary btn-sm ${compareActive ? 'active' : ''}"
            data-action="compare"
            data-product-id="${product.id}"
            data-testid="compare-btn-${product.id}"
          >${compareActive ? 'Compared ✓' : 'Compare'}</button>
        </div>
      </div>
    </article>
  `;
}

export function renderCatalog() {
  const grid = document.getElementById('product-grid');
  const countEl = document.getElementById('results-count');
  const emptyEl = document.getElementById('catalog-empty');
  const priceReadout = document.getElementById('price-readout');
  const priceSlider = document.getElementById('filter-price');

  if (priceReadout && priceSlider) {
    priceReadout.textContent = formatCurrency(priceSlider.value);
  }

  const filtered = getFilteredProducts();

  if (countEl) {
    countEl.textContent = String(filtered.length);
  }

  if (!grid || !emptyEl) return;

  if (filtered.length === 0) {
    grid.innerHTML = '';
    emptyEl.classList.remove('hidden');
    return;
  }

  emptyEl.classList.add('hidden');
  grid.innerHTML = filtered.map((p) => buildProductCardHTML(p)).join('');
}

export function resetFilters() {
  const search = document.getElementById('search-input');
  const category = document.getElementById('filter-category');
  const brand = document.getElementById('filter-brand');
  const ram = document.getElementById('filter-ram');
  const price = document.getElementById('filter-price');
  const sort = document.getElementById('filter-sort');

  if (search) search.value = '';
  if (category) category.value = 'all';
  if (brand) brand.value = 'all';
  if (ram) ram.value = 'all';
  if (price) price.value = String(MAX_PRICE_DEFAULT);
  if (sort) sort.value = 'featured';

  renderCatalog();
}

export function initCatalog() {
  populateFilterOptions();
  renderCatalog();

  const statTotal = document.getElementById('stat-total-products');
  if (statTotal) statTotal.textContent = String(PRODUCTS.length);

  document.getElementById('search-input')?.addEventListener('input', renderCatalog);
  document.getElementById('filter-category')?.addEventListener('change', renderCatalog);
  document.getElementById('filter-brand')?.addEventListener('change', renderCatalog);
  document.getElementById('filter-ram')?.addEventListener('change', renderCatalog);
  document.getElementById('filter-price')?.addEventListener('input', renderCatalog);
  document.getElementById('filter-sort')?.addEventListener('change', renderCatalog);
  document.getElementById('reset-filters-btn')?.addEventListener('click', resetFilters);
  document.getElementById('empty-reset-btn')?.addEventListener('click', resetFilters);

  // Event delegation for product grid buttons
  document.getElementById('product-grid')?.addEventListener('click', (event) => {
    const btn = event.target.closest('button[data-action]');
    if (!btn) return;
    const { action, productId } = btn.dataset;
    if (action === 'add-to-cart') addToCart(productId);
    if (action === 'wishlist') toggleWishlist(productId);
    if (action === 'compare') toggleCompare(productId);
  });
}

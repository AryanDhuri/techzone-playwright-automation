/**
 * StorePage - Product catalogue, search, filters, wishlist, and compare triggers.
 */
const { BasePage } = require('./BasePage');

class StorePage extends BasePage {
  constructor(page) {
    super(page);
    this.searchInput = page.getByTestId('search-input');
    this.categoryFilter = page.getByTestId('filter-category');
    this.brandFilter = page.getByTestId('filter-brand');
    this.ramFilter = page.getByTestId('filter-ram');
    this.priceFilter = page.getByTestId('filter-price');
    this.priceReadout = page.getByTestId('price-readout');
    this.sortFilter = page.getByTestId('filter-sort');
    this.resetFiltersBtn = page.getByTestId('reset-filters-btn');
    this.resultsCount = page.getByTestId('results-count');
    this.productGrid = page.getByTestId('product-grid');
    this.productCards = page.locator('[data-testid^="product-card-"]');
    this.catalogEmpty = page.getByTestId('catalog-empty');

    // Wishlist view
    this.wishlistGrid = page.getByTestId('wishlist-grid');
    this.wishlistEmpty = page.getByTestId('wishlist-empty');

    // Compare bar
    this.compareBar = page.getByTestId('compare-bar');
    this.compareCount = page.getByTestId('compare-count');
    this.openCompareBtn = page.getByTestId('open-compare-btn');
    this.clearCompareBtn = page.getByTestId('clear-compare-btn');
  }

  productCard(productId) {
    return this.page.getByTestId(`product-card-${productId}`);
  }

  addToCartBtn(productId) {
    return this.page.getByTestId(`add-to-cart-${productId}`);
  }

  stockBadge(productId) {
    return this.page.getByTestId(`stock-badge-${productId}`);
  }

  wishlistBtn(productId) {
    return this.page.getByTestId(`wishlist-btn-${productId}`);
  }

  wishlistRemoveBtn(productId) {
    return this.page.getByTestId(`wishlist-remove-${productId}`);
  }

  compareBtn(productId) {
    return this.page.getByTestId(`compare-btn-${productId}`);
  }

  async search(term) {
    await this.searchInput.fill(term);
  }

  async applyFilters({ category, brand, ram, maxPrice, sort } = {}) {
    if (category) await this.categoryFilter.selectOption(category);
    if (brand) await this.brandFilter.selectOption(brand);
    if (ram) await this.ramFilter.selectOption(ram);
    if (maxPrice) {
      await this.priceFilter.fill(String(maxPrice));
      await this.priceFilter.dispatchEvent('input');
    }
    if (sort) await this.sortFilter.selectOption(sort);
  }

  async resetFilters() {
    await this.resetFiltersBtn.click();
  }

  async addProductToCart(productId) {
    await this.addToCartBtn(productId).click();
  }

  async toggleWishlist(productId) {
    await this.wishlistBtn(productId).click();
  }

  async toggleCompare(productId) {
    await this.compareBtn(productId).click();
  }
}

module.exports = { StorePage };

/**
 * CartDrawer - Slide-out shopping cart drawer locators and actions.
 */
class CartDrawer {
  constructor(page) {
    this.page = page;
    this.openBtn = page.getByTestId('open-cart-btn');
    this.closeBtn = page.getByTestId('close-cart-btn');
    this.drawer = page.getByTestId('cart-drawer');
    this.emptyState = page.getByTestId('cart-empty-state');
    this.subtotal = page.getByTestId('cart-subtotal');
    this.tax = page.getByTestId('cart-tax');
    this.total = page.getByTestId('cart-total');
    this.proceedCheckoutBtn = page.getByTestId('proceed-checkout-btn');
    this.clearCartBtn = page.getByTestId('clear-cart-btn');
  }

  item(productId) {
    return this.page.getByTestId(`cart-item-${productId}`);
  }

  qtyInput(productId) {
    return this.page.getByTestId(`cart-qty-input-${productId}`);
  }

  qtyIncBtn(productId) {
    return this.page.getByTestId(`cart-qty-inc-${productId}`);
  }

  qtyDecBtn(productId) {
    return this.page.getByTestId(`cart-qty-dec-${productId}`);
  }

  removeBtn(productId) {
    return this.page.getByTestId(`cart-remove-${productId}`);
  }

  itemError(productId) {
    return this.page.getByTestId(`cart-item-error-${productId}`);
  }

  lineTotal(productId) {
    return this.page.getByTestId(`cart-line-total-${productId}`);
  }

  async open() {
    await this.openBtn.click();
  }

  async close() {
    await this.closeBtn.click();
  }

  async setQuantity(productId, value) {
    const input = this.qtyInput(productId);
    await input.fill(String(value));
    await input.dispatchEvent('change');
  }

  async proceedToCheckout() {
    await this.proceedCheckoutBtn.click();
  }
}

module.exports = { CartDrawer };

/**
 * BasePage - Shared locators and helpers inherited by all Page Objects.
 */
const fs = require('fs');
const path = require('path');

class BasePage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    this.htmlRoot = page.locator('html');
    this.themeToggleBtn = page.getByTestId('theme-toggle');
    this.brandLogo = page.getByTestId('brand-logo');
    this.navShop = page.getByTestId('nav-shop');
    this.navWishlist = page.getByTestId('nav-wishlist');
    this.navOrders = page.getByTestId('nav-orders');
    this.wishlistCount = page.getByTestId('wishlist-count');
    this.cartCount = page.getByTestId('cart-count');
    this.openCartBtn = page.getByTestId('open-cart-btn');
    this.openAuthBtn = page.getByTestId('open-auth-btn');
    this.loggedInUser = page.getByTestId('logged-in-user');
    this.logoutBtn = page.getByTestId('logout-btn');
    this.toastMessage = page.getByTestId('toast-message');
  }

  toastContaining(textOrRegex) {
    return this.toastMessage.filter({ hasText: textOrRegex });
  }

  async goto() {
    await this.page.goto('/');
  }

  async clearState() {
    await this.page.evaluate(() => localStorage.clear());
    await this.page.reload();
  }

  async toggleTheme() {
    await this.themeToggleBtn.click();
  }

  async getCurrentTheme() {
    return this.htmlRoot.getAttribute('data-theme');
  }

  async goToShop() {
    await this.navShop.click();
  }

  async goToWishlist() {
    await this.navWishlist.click();
  }

  async goToOrders() {
    await this.navOrders.click();
  }

  /**
   * Save an explicit screenshot under screenshots/<browserName>/<fileName>.
   * Separating by browser prevents parallel Chromium/Firefox runs from overwriting each other.
   */
  async captureStep(fileName, browserName = 'chromium') {
    const dir = path.resolve(process.cwd(), 'screenshots', browserName);
    fs.mkdirSync(dir, { recursive: true });
    await this.page.screenshot({
      path: path.join(dir, fileName),
      fullPage: false,
      animations: 'disabled'
    });
  }
}

module.exports = { BasePage };

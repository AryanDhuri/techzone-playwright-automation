// @ts-check
const { test, expect } = require('@playwright/test');
const { StorePage } = require('../pages/StorePage');
const { CartDrawer } = require('../pages/CartDrawer');
const testData = require('../test-data/testdata.json');

function formatINR(value) {
  return `₹${Math.round(value).toLocaleString('en-IN')}`;
}

test.describe('Shopping Cart Calculations & Boundary Testing', () => {
  test.beforeEach(async ({ page }) => {
    const store = new StorePage(page);
    await store.goto();
    await store.clearState();
  });

  test('TC-10: Dynamic cart subtotal, 18% GST tax, grand total, and item removal', async ({ page }, testInfo) => {
    const store = new StorePage(page);
    const cart = new CartDrawer(page);
    const laptop = testData.products.inStockLaptop;
    const headphones = testData.products.inStockHeadphones;

    await store.addProductToCart(laptop.id);
    await store.addProductToCart(headphones.id);
    await expect(store.cartCount).toHaveText('2');

    await cart.open();
    await expect(cart.drawer).toHaveClass(/open/);

    // Increase laptop quantity to 2
    await cart.qtyIncBtn(laptop.id).click();
    const expectedSubtotal = laptop.price * 2 + headphones.price;
    const expectedTax = Math.round(expectedSubtotal * testData.taxRate);
    const expectedTotal = expectedSubtotal + expectedTax;

    await expect(store.cartCount).toHaveText('3');
    await expect(cart.subtotal).toHaveText(formatINR(expectedSubtotal));
    await expect(cart.tax).toHaveText(formatINR(expectedTax));
    await expect(cart.total).toHaveText(formatINR(expectedTotal));

    await store.captureStep('06-cart-drawer.png', testInfo.project.name);

    // Remove headphones and confirm totals recalculate immediately
    await cart.removeBtn(headphones.id).click();
    const updatedSubtotal = laptop.price * 2;
    const updatedTax = Math.round(updatedSubtotal * testData.taxRate);
    await expect(cart.item(headphones.id)).toBeHidden();
    await expect(cart.subtotal).toHaveText(formatINR(updatedSubtotal));
    await expect(cart.total).toHaveText(formatINR(updatedSubtotal + updatedTax));
  });

  test('TC-11: Boundary - Setting cart quantity to 0 enforces minimum 1 with error feedback', async ({ page }) => {
    const store = new StorePage(page);
    const cart = new CartDrawer(page);
    const laptop = testData.products.inStockLaptop;

    await store.addProductToCart(laptop.id);
    await cart.open();
    await cart.setQuantity(laptop.id, testData.boundaryQuantities.zero);

    await expect(cart.qtyInput(laptop.id)).toHaveValue('1');
    await expect(cart.itemError(laptop.id)).toContainText(/at least 1/i);
  });

  test('TC-12: Boundary - Negative quantity is rejected and safely reset to 1', async ({ page }) => {
    const store = new StorePage(page);
    const cart = new CartDrawer(page);
    const laptop = testData.products.inStockLaptop;

    await store.addProductToCart(laptop.id);
    await cart.open();
    await cart.setQuantity(laptop.id, testData.boundaryQuantities.negative);

    await expect(cart.qtyInput(laptop.id)).toHaveValue('1');
    await expect(cart.itemError(laptop.id)).toContainText(/cannot be negative/i);
  });

  test('TC-13: Boundary - Trying to exceed available stock caps quantity at stock limit', async ({ page }) => {
    const store = new StorePage(page);
    const cart = new CartDrawer(page);
    const lowStock = testData.products.lowStockLaptop;

    // Verify low-stock badge displays cleanly
    await expect(store.stockBadge(lowStock.id)).toHaveText(`Only ${lowStock.stock} Left`);

    await store.addProductToCart(lowStock.id);
    await cart.open();
    await cart.setQuantity(lowStock.id, testData.boundaryQuantities.exceedsLowStock);

    await expect(cart.qtyInput(lowStock.id)).toHaveValue(String(lowStock.stock));
    await expect(cart.itemError(lowStock.id)).toContainText(`Only ${lowStock.stock} unit(s) available`);
  });

  test('TC-14: Boundary - Out of Stock product badge displays and Add to Cart is disabled', async ({ page }) => {
    const store = new StorePage(page);
    const oos = testData.products.outOfStockPhone;

    await expect(store.stockBadge(oos.id)).toHaveText('Out of Stock');
    await expect(store.addToCartBtn(oos.id)).toBeDisabled();
    await expect(store.addToCartBtn(oos.id)).toHaveText('Out of Stock');
  });
});

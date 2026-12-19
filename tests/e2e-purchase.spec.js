// @ts-check
const { test, expect } = require('@playwright/test');
const { AuthPage } = require('../pages/AuthPage');
const { StorePage } = require('../pages/StorePage');
const { CartDrawer } = require('../pages/CartDrawer');
const { CheckoutPage } = require('../pages/CheckoutPage');
const { OrdersPage } = require('../pages/OrdersPage');
const testData = require('../test-data/testdata.json');

test.describe('End-to-End Purchase Workflow', () => {
  test('TC-16: Login → Search & Filter → Add to Cart → Checkout → Order Confirmation & History', async ({ page }, testInfo) => {
    const auth = new AuthPage(page);
    const store = new StorePage(page);
    const cart = new CartDrawer(page);
    const checkout = new CheckoutPage(page);
    const orders = new OrdersPage(page);
    const browserName = testInfo.project.name;

    // 1. Open site and reset state
    await store.goto();
    await store.clearState();

    // 2. Login with valid seeded account
    await auth.openLoginModal();
    await auth.login(testData.users.seeded.email, testData.users.seeded.password);
    await expect(auth.loggedInUser).toBeVisible();

    // 3. Search and filter electronics
    await store.search(testData.search.matchingTerm);
    await store.applyFilters({
      category: testData.filters.category,
      brand: testData.filters.brand,
      ram: testData.filters.ram,
      maxPrice: testData.filters.maxPrice
    });
    await expect(store.resultsCount).toHaveText('1');

    // 4. Add filtered product to cart & open drawer
    const laptop = testData.products.inStockLaptop;
    await store.addProductToCart(laptop.id);
    await expect(store.cartCount).toHaveText('1');

    await cart.open();
    const expectedSubtotal = laptop.price;
    const expectedTax = Math.round(expectedSubtotal * testData.taxRate);
    const expectedTotalText = `₹${(expectedSubtotal + expectedTax).toLocaleString('en-IN')}`;
    await expect(cart.total).toHaveText(expectedTotalText);

    // 5. Proceed to checkout and submit valid dummy order details
    await cart.proceedToCheckout();
    await expect(checkout.view).toBeVisible();
    await expect(checkout.total).toHaveText(expectedTotalText);
    await checkout.fillForm(testData.checkout.valid);
    await checkout.submit();

    // 6. Verify Order Confirmation screen
    await expect(orders.confirmationView).toBeVisible();
    const orderId = (await orders.confirmedOrderId.textContent())?.trim() || '';
    expect(orderId).toMatch(/^TZ-\d{6}$/);
    await expect(orders.confirmedOrderTotal).toHaveText(expectedTotalText);
    await expect(store.cartCount).toHaveText('0');
    await store.captureStep('08-order-confirmation.png', browserName);

    // 7. Verify Order appears inside Order History (and persists after reload)
    await orders.openOrderHistoryFromConfirmation();
    await expect(orders.ordersView).toBeVisible();
    await expect(orders.orderCard(orderId)).toBeVisible();
    await expect(orders.orderCard(orderId)).toContainText(laptop.name);
    await expect(orders.orderCard(orderId)).toContainText('Confirmed');
    await store.captureStep('09-order-history.png', browserName);

    await page.reload();
    await store.goToOrders();
    await expect(orders.orderCard(orderId)).toBeVisible();
  });
});

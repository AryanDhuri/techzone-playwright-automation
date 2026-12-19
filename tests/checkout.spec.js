// @ts-check
const { test, expect } = require('@playwright/test');
const { StorePage } = require('../pages/StorePage');
const { CartDrawer } = require('../pages/CartDrawer');
const { CheckoutPage } = require('../pages/CheckoutPage');
const testData = require('../test-data/testdata.json');

test.describe('Checkout Validation (Negative Test Cases)', () => {
  test.beforeEach(async ({ page }) => {
    const store = new StorePage(page);
    const cart = new CartDrawer(page);
    await store.goto();
    await store.clearState();

    // Add one product so checkout form is accessible
    await store.addProductToCart(testData.products.inStockLaptop.id);
    await cart.open();
    await cart.proceedToCheckout();
  });

  test('TC-15: Negative - Invalid and empty checkout fields display clear inline validation errors', async ({ page }, testInfo) => {
    const store = new StorePage(page);
    const checkout = new CheckoutPage(page);

    await expect(checkout.view).toBeVisible();

    // Fill invalid values from test data
    await checkout.fillForm(testData.checkout.invalid);
    await checkout.submit();

    await expect(checkout.alert).toBeVisible();
    await expect(checkout.nameError).toHaveText(/required/i);
    await expect(checkout.emailError).toHaveText(/valid email/i);
    await expect(checkout.phoneError).toHaveText(/10-digit/i);
    await expect(checkout.cityError).toHaveText(/required/i);
    await expect(checkout.addressError).toHaveText(/complete delivery address/i);
    await expect(checkout.postalError).toHaveText(/6-digit PIN/i);
    await expect(checkout.cardError).toHaveText(/16-digit/i);
    await expect(checkout.expiryError).toHaveText(/MM\/YY/i);
    await expect(checkout.cvvError).toHaveText(/3 or 4 digit/i);

    await store.captureStep('07-checkout-validation.png', testInfo.project.name);
  });
});

// @ts-check
const { test, expect } = require('@playwright/test');
const { StorePage } = require('../pages/StorePage');
const { CompareModal } = require('../pages/CompareModal');
const testData = require('../test-data/testdata.json');

test.describe('Catalogue, Theme Toggle, Filters, Compare & Wishlist', () => {
  test.beforeEach(async ({ page }) => {
    const store = new StorePage(page);
    await store.goto();
    await store.clearState();
  });

  test('TC-01: Default dark theme toggles to light mode and persists across reload', async ({ page }, testInfo) => {
    const store = new StorePage(page);

    // Default should be sleek dark mode
    await expect(store.htmlRoot).toHaveAttribute('data-theme', 'dark');
    await store.captureStep('01-dark-home.png', testInfo.project.name);

    // Toggle to light mode
    await store.toggleTheme();
    await expect(store.htmlRoot).toHaveAttribute('data-theme', 'light');
    await expect(store.themeToggleBtn).toContainText('Dark');
    await store.captureStep('02-light-mode.png', testInfo.project.name);

    // Persistence check after reload
    await page.reload();
    await expect(store.htmlRoot).toHaveAttribute('data-theme', 'light');
  });

  test('TC-06: Live search returns matching product and empty state for unmatched term', async ({ page }) => {
    const store = new StorePage(page);

    await expect(store.productCards).toHaveCount(12);

    await store.search(testData.search.matchingTerm);
    await expect(store.resultsCount).toHaveText('1');
    await expect(store.productCard(testData.search.expectedProductId)).toBeVisible();

    await store.search(testData.search.nonMatchingTerm);
    await expect(store.resultsCount).toHaveText('0');
    await expect(store.catalogEmpty).toBeVisible();
  });

  test('TC-07: Spec-based filters (Category, Brand, RAM, Max Price) narrow products accurately', async ({ page }, testInfo) => {
    const store = new StorePage(page);
    const { category, brand, ram, maxPrice, expectedProductId } = testData.filters;

    await store.applyFilters({ category, brand, ram, maxPrice });
    await expect(store.resultsCount).toHaveText('1');
    await expect(store.productCard(expectedProductId)).toBeVisible();
    await expect(store.priceReadout).toContainText('80,000');

    await store.captureStep('04-filtered-catalog.png', testInfo.project.name);

    await store.resetFilters();
    await expect(store.resultsCount).toHaveText('12');
  });

  test('TC-08: Compare modal shows side-by-side specifications for selected products', async ({ page }, testInfo) => {
    const store = new StorePage(page);
    const compare = new CompareModal(page);
    const laptop = testData.products.inStockLaptop;
    const phone = testData.products.inStockPhone;

    await store.toggleCompare(laptop.id);
    await store.toggleCompare(phone.id);

    await expect(store.compareBar).toBeVisible();
    await expect(store.compareCount).toHaveText('2');

    await store.openCompareBtn.click();
    await expect(compare.modal).toHaveClass(/open/);
    await expect(compare.column(laptop.id)).toContainText(laptop.name);
    await expect(compare.column(phone.id)).toContainText(phone.name);
    await expect(compare.table).toContainText('16GB');

    await store.captureStep('05-compare-modal.png', testInfo.project.name);

    await compare.removeBtn(phone.id).click();
    await expect(compare.column(phone.id)).toBeHidden();
    await compare.clearAll();
    await expect(store.compareBar).toBeHidden();
  });

  test('TC-09: Add and remove product from wishlist with badge sync', async ({ page }) => {
    const store = new StorePage(page);
    const item = testData.products.inStockHeadphones;

    await store.toggleWishlist(item.id);
    await expect(store.wishlistCount).toHaveText('1');
    await expect(store.toastMessage).toContainText(`Added ${item.name} to wishlist`);

    await store.goToWishlist();
    await expect(store.wishlistGrid.locator(`[data-testid="product-card-${item.id}"]`)).toBeVisible();

    await store.wishlistRemoveBtn(item.id).click();
    await expect(store.wishlistCount).toHaveText('0');
    await expect(store.wishlistEmpty).toBeVisible();
  });
});

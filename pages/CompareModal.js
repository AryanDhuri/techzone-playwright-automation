/**
 * CompareModal - Product side-by-side comparison modal locators and actions.
 */
class CompareModal {
  constructor(page) {
    this.page = page;
    this.modal = page.getByTestId('compare-modal');
    this.table = page.getByTestId('compare-table');
    this.closeBtn = page.getByTestId('close-compare-btn');
    this.clearAllBtn = page.getByTestId('compare-modal-clear-btn');
  }

  column(productId) {
    return this.page.getByTestId(`compare-col-${productId}`);
  }

  removeBtn(productId) {
    return this.page.getByTestId(`compare-remove-${productId}`);
  }

  async close() {
    await this.closeBtn.click();
  }

  async clearAll() {
    await this.clearAllBtn.click();
  }
}

module.exports = { CompareModal };

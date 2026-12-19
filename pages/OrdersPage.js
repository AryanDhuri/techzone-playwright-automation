/**
 * OrdersPage - Order confirmation screen and Order History view.
 */
class OrdersPage {
  constructor(page) {
    this.page = page;
    this.confirmationView = page.getByTestId('view-confirmation');
    this.confirmedOrderId = page.getByTestId('confirmed-order-id');
    this.confirmedOrderTotal = page.getByTestId('confirmed-order-total');
    this.viewOrdersBtn = page.getByTestId('confirm-view-orders-btn');
    this.continueShoppingBtn = page.getByTestId('confirm-continue-btn');

    this.ordersView = page.getByTestId('view-orders');
    this.ordersList = page.getByTestId('orders-list');
    this.ordersEmpty = page.getByTestId('orders-empty');
  }

  orderCard(orderId) {
    return this.page.getByTestId(`order-card-${orderId}`);
  }

  async openOrderHistoryFromConfirmation() {
    await this.viewOrdersBtn.click();
  }
}

module.exports = { OrdersPage };

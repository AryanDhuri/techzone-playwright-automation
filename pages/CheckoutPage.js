/**
 * CheckoutPage - Shipping and dummy payment form locators and actions.
 */
class CheckoutPage {
  constructor(page) {
    this.page = page;
    this.view = page.getByTestId('view-checkout');
    this.alert = page.getByTestId('checkout-alert');
    this.placeOrderBtn = page.getByTestId('place-order-btn');

    this.name = page.getByTestId('checkout-name');
    this.email = page.getByTestId('checkout-email');
    this.phone = page.getByTestId('checkout-phone');
    this.city = page.getByTestId('checkout-city');
    this.address = page.getByTestId('checkout-address');
    this.postal = page.getByTestId('checkout-postal');
    this.card = page.getByTestId('checkout-card');
    this.expiry = page.getByTestId('checkout-expiry');
    this.cvv = page.getByTestId('checkout-cvv');

    this.nameError = page.getByTestId('checkout-name-error');
    this.emailError = page.getByTestId('checkout-email-error');
    this.phoneError = page.getByTestId('checkout-phone-error');
    this.cityError = page.getByTestId('checkout-city-error');
    this.addressError = page.getByTestId('checkout-address-error');
    this.postalError = page.getByTestId('checkout-postal-error');
    this.cardError = page.getByTestId('checkout-card-error');
    this.expiryError = page.getByTestId('checkout-expiry-error');
    this.cvvError = page.getByTestId('checkout-cvv-error');

    this.subtotal = page.getByTestId('checkout-subtotal');
    this.tax = page.getByTestId('checkout-tax');
    this.total = page.getByTestId('checkout-total');
  }

  async fillForm(data) {
    if (data.name !== undefined) await this.name.fill(data.name);
    if (data.email !== undefined) await this.email.fill(data.email);
    if (data.phone !== undefined) await this.phone.fill(data.phone);
    if (data.city !== undefined) await this.city.fill(data.city);
    if (data.address !== undefined) await this.address.fill(data.address);
    if (data.postal !== undefined) await this.postal.fill(data.postal);
    if (data.card !== undefined) await this.card.fill(data.card);
    if (data.expiry !== undefined) await this.expiry.fill(data.expiry);
    if (data.cvv !== undefined) await this.cvv.fill(data.cvv);
  }

  async submit() {
    await this.placeOrderBtn.click();
  }
}

module.exports = { CheckoutPage };

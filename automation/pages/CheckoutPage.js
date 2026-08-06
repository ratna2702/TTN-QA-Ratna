// @ts-check
const { VALID_UI_BILLING } = require('../test-data/api.data');

class CheckoutPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    this.path = '/checkout';

    this.cartTotal = page.getByTestId('cart-total');
    this.productTitle = page.getByTestId('product-title');
    this.proceedSignIn = page.getByTestId('proceed-1');
    this.proceedBilling = page.getByTestId('proceed-2');
    this.proceedPayment = page.getByTestId('proceed-3');
    this.countrySelect = page.getByRole('combobox', { name: 'Country' });
    this.postalCodeInput = page.getByRole('textbox', { name: 'Postal code' });
    this.houseNumberInput = page.getByRole('textbox', { name: 'House number' });
    this.streetInput = page.getByRole('textbox', { name: 'Street' });
    this.cityInput = page.getByRole('textbox', { name: 'City' });
    this.stateInput = page.getByRole('textbox', { name: 'State' });
    this.paymentMethod = page.getByTestId('payment-method');
    this.finishButton = page.getByTestId('finish');
    this.continueShopping = page.getByTestId('continue-shopping');
    this.emptyCartMessage = page.getByText('The cart is empty');
  }

  async goto() {
    await this.page.goto(this.path);
  }

  async fillBillingAddress({ country, postalCode, houseNumber, street, city, state }) {
    if (country) await this.countrySelect.selectOption({ label: country });
    if (postalCode) await this.postalCodeInput.fill(postalCode);
    if (houseNumber) await this.houseNumberInput.fill(houseNumber);
    if (street) await this.streetInput.fill(street);
    if (city) await this.cityInput.fill(city);
    if (state) await this.stateInput.fill(state);
  }

  async fillCompleteBillingAddress() {
    await this.countrySelect.waitFor({ state: 'visible', timeout: 15000 });
    await this.fillBillingAddress(VALID_UI_BILLING);
    await this.houseNumberInput.press('Tab');

    const streetValue = await this.streetInput.inputValue();
    if (!streetValue?.trim()) {
      await this.streetInput.fill(VALID_UI_BILLING.street);
      await this.cityInput.fill(VALID_UI_BILLING.city);
      await this.stateInput.fill(VALID_UI_BILLING.state);
    }

    await this.waitForProceedPaymentEnabled();
  }

  async waitForProceedPaymentEnabled() {
    await this.proceedPayment.waitFor({ state: 'visible', timeout: 15000 });

    let attempts = 0;
    while (await this.proceedPayment.isDisabled()) {
      if (attempts++ > 60) {
        throw new Error('Proceed to payment button remained disabled');
      }
      await this.page.waitForTimeout(500);
    }
  }

  async proceedToBilling() {
    await this.proceedSignIn.waitFor({ state: 'visible', timeout: 15000 });
    await this.proceedSignIn.click();

    if (!(await this.countrySelect.isVisible())) {
      await this.proceedBilling.waitFor({ state: 'visible', timeout: 15000 });
      await this.proceedBilling.click();
    }

    await this.countrySelect.waitFor({ state: 'visible', timeout: 15000 });
  }

  async proceedToPayment() {
    await this.waitForProceedPaymentEnabled();
    await this.proceedPayment.click();
  }

  async getCartTotalText() {
    await this.cartTotal.waitFor({ state: 'visible', timeout: 15000 });
    return this.cartTotal.innerText();
  }

  async isPaymentMethodVisible() {
    return this.paymentMethod.isVisible();
  }
}

module.exports = { CheckoutPage };

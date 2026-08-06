// @ts-check

class CartPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;

    this.navCart = page.getByTestId('nav-cart');
    this.cartQuantity = page.getByTestId('cart-quantity');
    this.productTitle = page.getByTestId('product-title');
    this.productQuantity = page.getByTestId('product-quantity');
    this.linePrice = page.getByTestId('line-price');
    this.cartTotal = page.getByTestId('cart-total');
    this.continueShopping = page.getByTestId('continue-shopping');
    this.proceedToCheckout = page.getByTestId('proceed-1');
  }

  async openCart() {
    await this.navCart.click();
  }

  async getCartQuantityText() {
    return this.cartQuantity.innerText();
  }

  async proceedCheckout() {
    await this.proceedToCheckout.click();
  }

  async goToCheckoutPage() {
    await this.page.goto('/checkout');
    await this.cartTotal.waitFor({ state: 'visible', timeout: 20000 });
  }

  async getCartTotalText() {
    return this.cartTotal.innerText();
  }
}

module.exports = { CartPage };

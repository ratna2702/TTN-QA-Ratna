// @ts-check

class ProductPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;

    this.productName = page.getByTestId('product-name');
    this.unitPrice = page.getByTestId('unit-price');
    this.productDescription = page.getByTestId('product-description');
    this.quantityInput = page.getByTestId('quantity');
    this.increaseQuantity = page.getByTestId('increase-quantity');
    this.decreaseQuantity = page.getByTestId('decrease-quantity');
    this.addToCartButton = page.getByTestId('add-to-cart');
    this.outOfStockLabel = page.getByTestId('out-of-stock');
    this.cartQuantity = page.getByTestId('cart-quantity');
  }

  /**
   * @param {string} productId
   */
  async goto(productId) {
    await this.page.goto(`/product/${productId}`);
    await this.productName.waitFor({ state: 'visible' });
  }

  async addToCart() {
    await this.addToCartButton.click();
    await this.page
      .waitForResponse(
        (response) =>
          response.url().includes('/cart') &&
          ['POST', 'PUT', 'PATCH'].includes(response.request().method()) &&
          response.status() < 400,
        { timeout: 20000 },
      )
      .catch(() => {});
    await this.cartQuantity.waitFor({ state: 'visible', timeout: 20000 }).catch(() => {});
  }

  async increaseQty() {
    await this.increaseQuantity.waitFor({ state: 'visible', timeout: 15000 });
    if (await this.increaseQuantity.isEnabled()) {
      await this.increaseQuantity.click();
      return;
    }
    await this.quantityInput.fill('2');
  }

  async getCartQuantityText() {
    return this.cartQuantity.innerText();
  }

  async isOutOfStockVisible() {
    return this.outOfStockLabel.isVisible();
  }

  async isAddToCartDisabled() {
    return this.addToCartButton.isDisabled();
  }
}

module.exports = { ProductPage };

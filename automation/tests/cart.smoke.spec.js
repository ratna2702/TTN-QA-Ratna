// @ts-check
const { test, expect } = require('@playwright/test');
const { ProductPage } = require('../pages/ProductPage');
const { CartPage } = require('../pages/CartPage');
const { loginAsCustomer } = require('../utils/auth.helper');
const { addInStockProductToCart } = require('../utils/product.helper');

test.describe('Cart Smoke Tests', () => {
  test.describe.configure({ mode: 'serial' });

  test.beforeEach(async ({ page }) => {
    await loginAsCustomer(page);
  });

  test('add to cart updates cart quantity @smoke', async ({ page }) => {
    await addInStockProductToCart(page);
    const productPage = new ProductPage(page);

    await expect(productPage.cartQuantity).toBeVisible();
    await expect(productPage.cartQuantity).not.toHaveText('0');
  });

  test('checkout displays cart line item after add to cart @smoke', async ({ page }) => {
    const cartPage = new CartPage(page);

    await addInStockProductToCart(page);
    await cartPage.goToCheckoutPage();

    await expect(page).toHaveURL(/\/checkout/);
    await expect(cartPage.cartTotal).toBeVisible();
  });

  test('product page shows name and price @smoke', async ({ page }) => {
    const { getInStockProductHref } = require('../utils/product.helper');
    const productPage = new ProductPage(page);
    const href = await getInStockProductHref(page);
    const productId = href.split('/').pop();

    await productPage.goto(productId);

    await expect(productPage.productName).toBeVisible();
    await expect(productPage.unitPrice).toBeVisible();
    await expect(productPage.addToCartButton).toBeEnabled();
  });
});

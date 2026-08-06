// @ts-check
const { test, expect } = require('@playwright/test');
const { ProductPage } = require('../pages/ProductPage');
const { CartPage } = require('../pages/CartPage');
const { loginAsCustomer } = require('../utils/auth.helper');
const { addInStockProductToCart, getInStockProductHref, getOutOfStockProductHref } = require('../utils/product.helper');

test.describe('Cart Regression Tests', () => {
  test.describe.configure({ mode: 'serial' });

  test.beforeEach(async ({ page }) => {
    await loginAsCustomer(page);
  });

  test('out of stock product shows label @regression', async ({ page }) => {
    const productPage = new ProductPage(page);
    const href = await getOutOfStockProductHref(page);
    const productId = href.split('/').pop();

    await productPage.goto(productId);

    await expect(productPage.outOfStockLabel).toBeVisible();
  });

  test('increase quantity before add to cart @regression', async ({ page }) => {
    const productPage = new ProductPage(page);
    const cartPage = new CartPage(page);
    const href = await getInStockProductHref(page);
    const productId = href.split('/').pop();

    await productPage.goto(productId);
    await expect(productPage.addToCartButton).toBeEnabled();
    await productPage.increaseQty();
    await productPage.addToCart();

    await expect(cartPage.cartQuantity).toBeVisible({ timeout: 20000 });
    const qty = await cartPage.getCartQuantityText();
    expect(Number(qty)).toBeGreaterThanOrEqual(1);
  });

  test('checkout shows cart total after adding product @regression', async ({ page }) => {
    const cartPage = new CartPage(page);

    await addInStockProductToCart(page);
    await cartPage.goToCheckoutPage();

    const total = await cartPage.getCartTotalText();
    expect(total).toMatch(/\$/);
  });

  test('nav cart link is visible when cart has items @regression', async ({ page }) => {
    const cartPage = new CartPage(page);

    await addInStockProductToCart(page);

    await expect(cartPage.navCart).toBeVisible();
    await expect(cartPage.cartQuantity).not.toHaveText('0');
  });
});

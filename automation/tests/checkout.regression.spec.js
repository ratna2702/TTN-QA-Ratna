// @ts-check
const { test, expect } = require('@playwright/test');
const { CheckoutPage } = require('../pages/CheckoutPage');
const { loginAsCustomer } = require('../utils/auth.helper');
const { addInStockProductToCart } = require('../utils/product.helper');

test.describe('Checkout Regression Tests', () => {
  test.describe.configure({ mode: 'serial' });

  test.beforeEach(async ({ page }) => {
    await loginAsCustomer(page);
  });

  test('checkout page loads with wizard steps @regression', async ({ page }) => {
    const checkoutPage = new CheckoutPage(page);

    await checkoutPage.goto();

    await expect(page).toHaveURL(/\/checkout/);
    await expect(page.getByText('Billing Address')).toBeVisible();
    await expect(page.getByText('Payment')).toBeVisible();
  });

  test('cart total contains currency on checkout @regression', async ({ page }) => {
    const checkoutPage = new CheckoutPage(page);

    await addInStockProductToCart(page);
    await checkoutPage.goto();
    await checkoutPage.cartTotal.waitFor({ state: 'visible', timeout: 20000 });

    const total = await checkoutPage.getCartTotalText();
    expect(total).toMatch(/\$?\d+\.\d{2}/);
  });

  test('continue shopping link is available on checkout @regression', async ({ page }) => {
    const checkoutPage = new CheckoutPage(page);

    await addInStockProductToCart(page);
    await checkoutPage.goto();
    await checkoutPage.cartTotal.waitFor({ state: 'visible', timeout: 20000 });

    await expect(checkoutPage.continueShopping).toBeVisible();
  });

  test('billing proceed button is visible with items in cart @regression', async ({ page }) => {
    const checkoutPage = new CheckoutPage(page);

    await addInStockProductToCart(page);
    await checkoutPage.goto();
    await checkoutPage.cartTotal.waitFor({ state: 'visible', timeout: 20000 });

    await expect(checkoutPage.proceedSignIn).toBeVisible();
  });
});

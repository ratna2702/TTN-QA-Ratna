// @ts-check
const { test, expect } = require('@playwright/test');
const { CheckoutPage } = require('../pages/CheckoutPage');
const { loginAsCustomer } = require('../utils/auth.helper');
const { addInStockProductToCart } = require('../utils/product.helper');

async function addProductAndOpenCheckout(page) {
  const checkoutPage = new CheckoutPage(page);

  await addInStockProductToCart(page);
  await checkoutPage.goto();
  await checkoutPage.cartTotal.waitFor({ state: 'visible', timeout: 20000 });
}

test.describe('Checkout Smoke Tests', () => {
  test.describe.configure({ mode: 'serial' });

  test.beforeEach(async ({ page }) => {
    await loginAsCustomer(page);
  });

  test('checkout page loads with cart items @smoke', async ({ page }) => {
    const checkoutPage = new CheckoutPage(page);

    await addProductAndOpenCheckout(page);

    await expect(page).toHaveURL(/\/checkout/);
    await expect(checkoutPage.cartTotal).toBeVisible();
  });

  test('checkout shows billing address fields @smoke', async ({ page }) => {
    const checkoutPage = new CheckoutPage(page);

    await addProductAndOpenCheckout(page);
    await checkoutPage.proceedToBilling();

    await expect(checkoutPage.postalCodeInput).toBeVisible();
    await expect(checkoutPage.streetInput).toBeVisible();
    await expect(checkoutPage.cityInput).toBeVisible();
  });

  test('proceed to payment step shows payment method @smoke', async ({ page }) => {
    const checkoutPage = new CheckoutPage(page);

    await addProductAndOpenCheckout(page);
    await checkoutPage.proceedToBilling();
    await checkoutPage.fillCompleteBillingAddress();
    await checkoutPage.proceedToPayment();

    await expect(checkoutPage.paymentMethod).toBeVisible();
  });
});

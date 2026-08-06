// @ts-check
const { LoginPage } = require('../pages/LoginPage');

const VALID_EMAIL = process.env.TEST_USER_EMAIL || 'customer@practicesoftwaretesting.com';
const VALID_PASSWORD = process.env.TEST_USER_PASSWORD || 'welcome01';

/**
 * Log in as the default test customer.
 * @param {import('@playwright/test').Page} page
 */
async function loginAsCustomer(page) {
  await page.goto('/account');
  await page.waitForURL(/\/(account|auth\/login)/, { timeout: 15000 });

  if (!page.url().includes('/auth/login')) {
    return;
  }

  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login(VALID_EMAIL, VALID_PASSWORD);
  await page.waitForURL('**/account**', { timeout: 30000 });
}

module.exports = { loginAsCustomer, VALID_EMAIL, VALID_PASSWORD };

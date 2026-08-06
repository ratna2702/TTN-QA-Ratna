// @ts-check
const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');

const VALID_EMAIL = process.env.TEST_USER_EMAIL || 'customer@practicesoftwaretesting.com';
const VALID_PASSWORD = process.env.TEST_USER_PASSWORD || 'welcome01';

test.describe('Login Regression Tests', () => {
  test.describe.configure({ mode: 'serial' });

  test('register link navigates to registration page @regression', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.clickRegisterLink();

    await expect(page).toHaveURL(/\/auth\/register/);
  });

  test('forgot password link navigates correctly @regression', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.clickForgotPasswordLink();

    await expect(page).toHaveURL(/\/auth\/forgot-password/);
  });

  test('login form clears and accepts new input @regression', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.fillEmail('temp@example.com');
    await loginPage.clearForm();
    await loginPage.login(VALID_EMAIL, VALID_PASSWORD);

    await expect(page).toHaveURL(/\/account/);
  });

  test('google sign in button is visible @regression', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();

    await expect(loginPage.googleSignInButton).toBeVisible();
  });
});

// @ts-check
const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');

const VALID_EMAIL = process.env.TEST_USER_EMAIL || 'customer@practicesoftwaretesting.com';
const VALID_PASSWORD = process.env.TEST_USER_PASSWORD || 'welcome01';

test.describe('Login Smoke Tests', () => {
  test.describe.configure({ mode: 'serial' });
  test('login page displays correctly @smoke', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();

    await expect(loginPage.loginForm).toBeVisible();
    await expect(page).toHaveURL(/\/auth\/login/);
    await expect(loginPage.emailInput).toBeVisible();
    await expect(loginPage.passwordInput).toBeVisible();
    await expect(loginPage.submitButton).toBeVisible();
    await expect(loginPage.registerLink).toBeVisible();
    await expect(loginPage.forgotPasswordLink).toBeVisible();
    await expect(loginPage.pageHeading).toBeVisible();
  });

  test('valid user login redirects to account @smoke', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.login(VALID_EMAIL, VALID_PASSWORD);

    await expect(page).toHaveURL(/\/account/);
    await expect(page.getByTestId('nav-sign-in')).toHaveCount(0);
    await expect(loginPage.errorAlert).not.toBeVisible();
  });

  test('invalid login shows error message @smoke', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.login('invalid@example.com', 'wrongpassword');

    await expect(page).toHaveURL(/\/auth\/login/);
    await expect(loginPage.errorAlert).toBeVisible();
    await expect(loginPage.errorAlert).toContainText('Invalid email or password');
    await expect(page.getByTestId('nav-sign-in')).toBeVisible();
  });
});

// @ts-check
const { test, expect } = require('@playwright/test');
const { RegistrationPage } = require('../pages/RegistrationPage');

test.describe('Registration Smoke Tests', () => {
  test.describe.configure({ mode: 'serial' });

  test('registration page displays required fields @smoke', async ({ page }) => {
    const registrationPage = new RegistrationPage(page);

    await registrationPage.goto();

    await expect(page).toHaveURL(/\/auth\/register/);
    await expect(registrationPage.registerForm).toBeVisible();
    await expect(registrationPage.firstNameInput).toBeVisible();
    await expect(registrationPage.lastNameInput).toBeVisible();
    await expect(registrationPage.emailInput).toBeVisible();
    await expect(registrationPage.passwordInput).toBeVisible();
    await expect(registrationPage.submitButton).toBeVisible();
  });

  test('submit empty registration form shows validation @smoke', async ({ page }) => {
    const registrationPage = new RegistrationPage(page);

    await registrationPage.goto();
    await registrationPage.clickSubmit();

    await expect(page).toHaveURL(/\/auth\/register/);
    expect(await registrationPage.getInvalidFieldCount()).toBeGreaterThan(0);
  });

  test('weak password is rejected on registration @smoke', async ({ page }) => {
    const registrationPage = new RegistrationPage(page);

    await registrationPage.goto();
    await registrationPage.register({
      firstName: 'Test',
      lastName: 'User',
      email: `auto.${Date.now()}@example.com`,
      password: 'weak',
    });

    await expect(page).toHaveURL(/\/auth\/register/);
    expect(await registrationPage.getInvalidFieldCount()).toBeGreaterThan(0);
  });
});

// @ts-check
const { test, expect } = require('@playwright/test');
const { RegistrationPage } = require('../pages/RegistrationPage');
const { VALID_EMAIL } = require('../utils/auth.helper');

test.describe('Registration Regression Tests', () => {
  test.describe.configure({ mode: 'serial' });

  test('duplicate email shows registration error @regression', async ({ page }) => {
    const registrationPage = new RegistrationPage(page);

    await registrationPage.goto();
    await registrationPage.register({
      firstName: 'Jane',
      lastName: 'Doe',
      dob: '02/02/1980',
      country: 'Austria',
      postalCode: '1010',
      houseNumber: '1',
      street: 'Test Street',
      city: 'Vienna',
      state: 'Vienna',
      phone: '1234567890',
      email: VALID_EMAIL,
      password: 'Welcome01!',
    });

    await expect(page).toHaveURL(/\/auth\/register/);
    const hasEmailError = await page.getByTestId('email-error').isVisible();
    const hasInvalidFields = (await registrationPage.getInvalidFieldCount()) > 0;
    expect(hasEmailError || hasInvalidFields).toBeTruthy();
  });

  test('registration requires date of birth @regression', async ({ page }) => {
    const registrationPage = new RegistrationPage(page);

    await registrationPage.goto();
    await registrationPage.register({
      firstName: 'Test',
      lastName: 'User',
      email: `auto.${Date.now()}@example.com`,
      password: 'Welcome01!',
    });

    await expect(page).toHaveURL(/\/auth\/register/);
    expect(await registrationPage.getInvalidFieldCount()).toBeGreaterThan(0);
  });

  test('registration form retains entered email @regression', async ({ page }) => {
    const registrationPage = new RegistrationPage(page);
    const email = `retain.${Date.now()}@example.com`;

    await registrationPage.goto();
    await registrationPage.fillEmail(email);
    await registrationPage.clickSubmit();

    await expect(registrationPage.emailInput).toHaveValue(email);
  });

  test('password field masks input @regression', async ({ page }) => {
    const registrationPage = new RegistrationPage(page);

    await registrationPage.goto();
    await registrationPage.fillPassword('Welcome01!');

    await expect(registrationPage.passwordInput).toHaveAttribute('type', 'password');
  });
});

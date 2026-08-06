// @ts-check

class RegistrationPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    this.path = '/auth/register';

    this.registerForm = page.getByTestId('register-form');
    this.firstNameInput = page.getByTestId('first-name');
    this.lastNameInput = page.getByTestId('last-name');
    this.dobInput = page.getByTestId('dob');
    this.countrySelect = page.getByTestId('country');
    this.postalCodeInput = page.getByTestId('postal_code');
    this.houseNumberInput = page.getByTestId('house_number');
    this.streetInput = page.getByTestId('street');
    this.cityInput = page.getByTestId('city');
    this.stateInput = page.getByTestId('state');
    this.phoneInput = page.getByTestId('phone');
    this.emailInput = page.getByTestId('email');
    this.passwordInput = page.getByTestId('password');
    this.submitButton = page.getByTestId('register-submit');
    this.pageHeading = page.getByRole('heading', { name: 'Customer registration' });
    this.errorAlert = page.locator('[data-test$="-error"]');
    this.invalidFields = page.locator('.is-invalid');
  }

  async goto() {
    await this.page.goto(this.path);
    await this.registerForm.waitFor({ state: 'visible' });
  }

  async fillFirstName(value) {
    await this.firstNameInput.fill(value);
  }

  async fillLastName(value) {
    await this.lastNameInput.fill(value);
  }

  async fillDob(value) {
    await this.dobInput.fill(value);
  }

  async selectCountry(label) {
    await this.countrySelect.selectOption({ label });
  }

  async fillPostalCode(value) {
    await this.postalCodeInput.fill(value);
  }

  async fillHouseNumber(value) {
    await this.houseNumberInput.fill(value);
  }

  async fillStreet(value) {
    await this.streetInput.fill(value);
  }

  async fillCity(value) {
    await this.cityInput.fill(value);
  }

  async fillPhone(value) {
    await this.phoneInput.fill(value);
  }

  async fillEmail(value) {
    await this.emailInput.fill(value);
  }

  async fillPassword(value) {
    await this.passwordInput.fill(value);
  }

  async clickSubmit() {
    await this.submitButton.click();
  }

  /**
   * @param {object} user
   */
  async register(user) {
    if (user.firstName) await this.fillFirstName(user.firstName);
    if (user.lastName) await this.fillLastName(user.lastName);
    if (user.dob) await this.fillDob(user.dob);
    if (user.country) await this.selectCountry(user.country);
    if (user.postalCode) await this.fillPostalCode(user.postalCode);
    if (user.houseNumber) await this.fillHouseNumber(user.houseNumber);
    if (user.street) await this.fillStreet(user.street);
    if (user.city) await this.fillCity(user.city);
    if (user.phone) await this.fillPhone(user.phone);
    if (user.email) await this.fillEmail(user.email);
    if (user.password) await this.fillPassword(user.password);
    await this.clickSubmit();
  }

  async isErrorAlertVisible() {
    return this.errorAlert.isVisible();
  }

  async getInvalidFieldCount() {
    return this.invalidFields.count();
  }
}

module.exports = { RegistrationPage };

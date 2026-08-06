// @ts-check

/**
 * Page Object for the Login page (/auth/login).
 * Contains reusable locators and interaction methods only — no assertions.
 */
class LoginPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    this.path = '/auth/login';

    /** @type {import('@playwright/test').Locator} */
    this.loginForm = page.getByTestId('login-form');

    /** @type {import('@playwright/test').Locator} */
    this.emailInput = page.getByTestId('email');

    /** @type {import('@playwright/test').Locator} */
    this.passwordInput = page.getByTestId('password');

    /** @type {import('@playwright/test').Locator} */
    this.submitButton = page.getByTestId('login-submit');

    /** @type {import('@playwright/test').Locator} */
    this.registerLink = page.getByTestId('register-link');

    /** @type {import('@playwright/test').Locator} */
    this.forgotPasswordLink = page.getByTestId('forgot-password-link');

    /** @type {import('@playwright/test').Locator} */
    this.googleSignInButton = page.getByRole('button', { name: 'Sign in with Google' });

    /** @type {import('@playwright/test').Locator} */
    this.pageHeading = page.getByRole('heading', { name: 'Login' });

    /** @type {import('@playwright/test').Locator} */
    this.errorAlert = page.getByTestId('login-error');
  }

  /**
   * Navigate to the login page.
   */
  async goto() {
    await this.page.goto(this.path);
    await this.emailInput.waitFor({ state: 'visible', timeout: 30000 });
  }

  /**
   * Fill the email field.
   * @param {string} email
   */
  async fillEmail(email) {
    await this.emailInput.fill(email);
  }

  /**
   * Fill the password field.
   * @param {string} password
   */
  async fillPassword(password) {
    await this.passwordInput.fill(password);
  }

  /**
   * Click the login submit button.
   */
  async clickSubmit() {
    await this.submitButton.click();
  }

  /**
   * Perform a full login with email and password.
   * @param {string} email
   * @param {string} password
   */
  async login(email, password) {
    await this.fillEmail(email);
    await this.fillPassword(password);
    await this.clickSubmit();
  }

  /**
   * Click the register account link.
   */
  async clickRegisterLink() {
    await this.registerLink.click();
  }

  /**
   * Click the forgot password link.
   */
  async clickForgotPasswordLink() {
    await this.forgotPasswordLink.click();
  }

  /**
   * Click the Google SSO sign-in button.
   */
  async clickGoogleSignIn() {
    await this.googleSignInButton.click();
  }

  /**
   * Clear both email and password fields.
   */
  async clearForm() {
    await this.emailInput.clear();
    await this.passwordInput.clear();
  }

  /**
   * Get the current email field value.
   * @returns {Promise<string>}
   */
  async getEmailValue() {
    return this.emailInput.inputValue();
  }

  /**
   * Get the current password field value.
   * @returns {Promise<string>}
   */
  async getPasswordValue() {
    return this.passwordInput.inputValue();
  }

  /**
   * Check if the login form is visible.
   * @returns {Promise<boolean>}
   */
  async isLoginFormVisible() {
    return this.loginForm.isVisible();
  }

  /**
   * Check if the page heading is visible.
   * @returns {Promise<boolean>}
   */
  async isPageHeadingVisible() {
    return this.pageHeading.isVisible();
  }

  /**
   * Check if an error alert is visible.
   * @returns {Promise<boolean>}
   */
  async isErrorAlertVisible() {
    return this.errorAlert.isVisible();
  }

  /**
   * Get the error alert text content.
   * @returns {Promise<string>}
   */
  async getErrorAlertText() {
    return this.errorAlert.innerText();
  }
}

module.exports = { LoginPage };

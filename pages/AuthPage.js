/**
 * AuthPage - Login & Registration modal actions and locators.
 */
const { BasePage } = require('./BasePage');

class AuthPage extends BasePage {
  constructor(page) {
    super(page);
    this.modal = page.getByTestId('auth-modal');
    this.closeBtn = page.getByTestId('close-auth-btn');
    this.loginTab = page.getByTestId('tab-login');
    this.registerTab = page.getByTestId('tab-register');
    this.alert = page.getByTestId('auth-alert');

    // Login form
    this.loginEmail = page.getByTestId('login-email');
    this.loginPassword = page.getByTestId('login-password');
    this.loginEmailError = page.getByTestId('login-email-error');
    this.loginPasswordError = page.getByTestId('login-password-error');
    this.loginSubmit = page.getByTestId('login-submit');

    // Register form
    this.registerName = page.getByTestId('register-name');
    this.registerEmail = page.getByTestId('register-email');
    this.registerPassword = page.getByTestId('register-password');
    this.registerConfirm = page.getByTestId('register-confirm');
    this.registerNameError = page.getByTestId('register-name-error');
    this.registerEmailError = page.getByTestId('register-email-error');
    this.registerPasswordError = page.getByTestId('register-password-error');
    this.registerConfirmError = page.getByTestId('register-confirm-error');
    this.registerSubmit = page.getByTestId('register-submit');
  }

  async openLoginModal() {
    await this.openAuthBtn.click();
    await this.loginTab.click();
  }

  async openRegisterModal() {
    await this.openAuthBtn.click();
    await this.registerTab.click();
  }

  async login(email, password) {
    await this.loginEmail.fill(email);
    await this.loginPassword.fill(password);
    await this.loginSubmit.click();
  }

  async register(name, email, password, confirmPassword = password) {
    await this.registerName.fill(name);
    await this.registerEmail.fill(email);
    await this.registerPassword.fill(password);
    await this.registerConfirm.fill(confirmPassword);
    await this.registerSubmit.click();
  }

  async logout() {
    await this.logoutBtn.click();
  }
}

module.exports = { AuthPage };

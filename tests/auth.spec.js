// @ts-check
const { test, expect } = require('@playwright/test');
const { AuthPage } = require('../pages/AuthPage');
const testData = require('../test-data/testdata.json');

test.describe('Authentication (Register, Login, Logout & Negative Cases)', () => {
  test.beforeEach(async ({ page }) => {
    const auth = new AuthPage(page);
    await auth.goto();
    await auth.clearState();
  });

  test('TC-02: Register a new dummy account and verify logged-in state', async ({ page }, testInfo) => {
    const auth = new AuthPage(page);
    const { name, email, password } = testData.users.newUser;

    await auth.openRegisterModal();
    await expect(auth.modal).toHaveClass(/open/);
    await auth.register(name, email, password);

    await expect(auth.modal).not.toHaveClass(/open/);
    await expect(auth.loggedInUser).toBeVisible();
    await expect(auth.loggedInUser).toContainText(name.split(' ')[0]);
    await expect(auth.toastMessage).toContainText(`Welcome, ${name}`);

    await auth.captureStep('03-registered-user.png', testInfo.project.name);
  });

  test('TC-03: Negative - Submit empty login and registration forms', async ({ page }) => {
    const auth = new AuthPage(page);

    // Empty login submission
    await auth.openLoginModal();
    await auth.loginSubmit.click();
    await expect(auth.alert).toBeVisible();
    await expect(auth.loginEmailError).toHaveText(/required/i);
    await expect(auth.loginPasswordError).toHaveText(/required/i);

    // Empty registration submission
    await auth.registerTab.click();
    await auth.registerSubmit.click();
    await expect(auth.registerNameError).toHaveText(/full name/i);
    await expect(auth.registerEmailError).toHaveText(/required/i);
    await expect(auth.registerPasswordError).toHaveText(/at least 6/i);
  });

  test('TC-04: Negative - Login with invalid credentials shows error banner', async ({ page }) => {
    const auth = new AuthPage(page);
    const { email, password } = testData.users.invalidLogin;

    await auth.openLoginModal();
    await auth.login(email, password);

    await expect(auth.alert).toBeVisible();
    await expect(auth.alert).toContainText(/Invalid email or password/i);
    await expect(auth.openAuthBtn).toBeVisible();
    await expect(auth.loggedInUser).toBeHidden();
  });

  test('TC-05: Login with valid seeded account and logout cleanly', async ({ page }) => {
    const auth = new AuthPage(page);
    const { name, email, password } = testData.users.seeded;

    await auth.openLoginModal();
    await auth.login(email, password);

    await expect(auth.loggedInUser).toBeVisible();
    await expect(auth.loggedInUser).toContainText(name.split(' ')[0]);

    await auth.logout();
    await expect(auth.openAuthBtn).toBeVisible();
    await expect(auth.loggedInUser).toBeHidden();
    await expect(auth.toastContaining(/logged out/i)).toBeVisible();
  });
});

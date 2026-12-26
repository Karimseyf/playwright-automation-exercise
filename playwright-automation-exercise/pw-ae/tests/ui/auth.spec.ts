import { test, expect } from '../../src/fixtures/test';

test('TC-007 valid login @smoke', async ({ authPage, account }) => {
  await authPage.goto();
  await authPage.login(account.email, account.password);
  await expect(authPage.loggedInAs).toBeVisible();
});

test('TC-008 wrong password is rejected', async ({ authPage, account }) => {
  await authPage.goto();
  await authPage.login(account.email, 'wrong-password');
  await expect(authPage.loginError).toBeVisible();
});

test('TC-009 signup with an existing email is rejected', async ({ authPage, account }) => {
  await authPage.goto();
  await authPage.startSignup(account.name, account.email);
  await expect(authPage.signupError).toBeVisible();
});

test('TC-010 logout returns to the login page', async ({ authPage, account, page }) => {
  await authPage.goto();
  await authPage.login(account.email, account.password);
  await authPage.logout();
  await expect(page).toHaveURL(/\/login/);
  await expect(authPage.loggedInAs).toBeHidden();
});

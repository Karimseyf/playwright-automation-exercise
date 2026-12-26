import { test as base, expect } from '@playwright/test';
import { AccountApi } from '../api/AccountApi';
import { AuthPage } from '../pages/AuthPage';
import { ShopPage } from '../pages/ShopPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { newUser, User } from '../data/user';

type Fixtures = {
  accountApi: AccountApi;
  authPage: AuthPage;
  shopPage: ShopPage;
  checkoutPage: CheckoutPage;
  account: User;
};

export const test = base.extend<Fixtures>({
  page: async ({ page }, use) => {
    // Ads cover buttons and cause flakiness, so block them.
    await page.route(/googlesyndication|doubleclick|adservice|google-analytics/, (r) => r.abort());
    await use(page);
  },
  accountApi: async ({ request }, use) => use(new AccountApi(request)),
  authPage: async ({ page }, use) => use(new AuthPage(page)),
  shopPage: async ({ page }, use) => use(new ShopPage(page)),
  checkoutPage: async ({ page }, use) => use(new CheckoutPage(page)),
  // Created through the API before the test and deleted afterwards.
  account: async ({ accountApi }, use) => {
    const user = newUser();
    expect((await accountApi.create(user)).responseCode).toBe(201);
    await use(user);
    await accountApi.remove(user);
  },
});

export { expect };

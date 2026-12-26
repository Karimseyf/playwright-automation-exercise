import { test, expect } from '../../src/fixtures/test';

test('TC-011 search shows matching products @smoke', async ({ shopPage }) => {
  await shopPage.search('dress');
  await expect(shopPage.searchedTitle).toBeVisible();
  await expect(shopPage.results.first()).toBeVisible();
});

test('TC-012 cart keeps the chosen quantity', async ({ shopPage }) => {
  await shopPage.addFromDetails(1, 4);
  await expect(shopPage.row(1).locator('.cart_quantity')).toHaveText('4');
});

test('TC-013 product can be removed from cart', async ({ shopPage }) => {
  await shopPage.addFromDetails(1);
  await shopPage.removeFromCart(1);
  await expect(shopPage.cartRows).toHaveCount(0);
});

test('TC-014 logged-in user completes an order @smoke', async ({ authPage, shopPage, checkoutPage, account }) => {
  await authPage.goto();
  await authPage.login(account.email, account.password);
  await expect(authPage.loggedInAs).toBeVisible();
  await shopPage.addFromDetails(1);
  await checkoutPage.placeOrder();
  await checkoutPage.pay();
  await expect(checkoutPage.orderPlaced).toBeVisible();
});

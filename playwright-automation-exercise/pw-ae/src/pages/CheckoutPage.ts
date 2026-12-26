import { Page } from '@playwright/test';

export class CheckoutPage {
  constructor(private readonly page: Page) {}

  get orderPlaced() { return this.page.getByTestId('order-placed'); }

  async placeOrder() {
    await this.page.goto('/view_cart');
    await this.page.getByText('Proceed To Checkout').click();
    await this.page.locator('textarea[name="message"]').fill('Automated test order');
    await this.page.locator('a[href="/payment"]').click();
  }

  /** Dummy card data only: the site takes no real payments. */
  async pay() {
    await this.page.locator('input[name="name_on_card"]').fill('QA Tester');
    await this.page.locator('input[name="card_number"]').fill('4111111111111111');
    await this.page.locator('input[name="cvc"]').fill('123');
    await this.page.locator('input[name="expiry_month"]').fill('12');
    await this.page.locator('input[name="expiry_year"]').fill('2030');
    await this.page.getByTestId('pay-button').click();
  }
}

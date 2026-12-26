import { Page } from '@playwright/test';

export class ShopPage {
  constructor(private readonly page: Page) {}

  get searchedTitle() { return this.page.getByRole('heading', { name: 'Searched Products' }); }
  get results() { return this.page.locator('.features_items .productinfo p'); }
  get cartRows() { return this.page.locator('tr[id^="product-"]'); }

  row(id: number) { return this.page.locator(`tr#product-${id}`); }

  async search(term: string) {
    await this.page.goto('/products');
    await this.page.locator('#search_product').fill(term);
    await this.page.locator('#submit_search').click();
  }

  async addFromDetails(id: number, quantity = 1) {
    await this.page.goto(`/product_details/${id}`);
    await this.page.locator('#quantity').fill(String(quantity));
    await this.page.locator('button.cart').click();
    await this.page.getByRole('link', { name: 'View Cart' }).last().click();
  }

  async removeFromCart(id: number) {
    await this.row(id).locator('a.cart_quantity_delete').click();
  }
}

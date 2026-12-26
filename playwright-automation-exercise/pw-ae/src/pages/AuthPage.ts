import { Page } from '@playwright/test';

export class AuthPage {
  constructor(private readonly page: Page) {}

  get loginError() { return this.page.getByText('Your email or password is incorrect!'); }
  get signupError() { return this.page.getByText('Email Address already exist!'); }
  get loggedInAs() { return this.page.getByText('Logged in as'); }

  async goto() {
    await this.page.goto('/login');
  }

  async login(email: string, password: string) {
    await this.page.getByTestId('login-email').fill(email);
    await this.page.getByTestId('login-password').fill(password);
    await this.page.getByTestId('login-button').click();
  }

  async startSignup(name: string, email: string) {
    await this.page.getByTestId('signup-name').fill(name);
    await this.page.getByTestId('signup-email').fill(email);
    await this.page.getByTestId('signup-button').click();
  }

  async logout() {
    await this.page.locator('a[href="/logout"]').click();
  }
}

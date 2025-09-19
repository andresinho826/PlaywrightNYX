import { Page, Locator } from '@playwright/test';

export class LoginPage {
  readonly page: Page;
  readonly forgotPasswordLink: Locator;
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;

  

  constructor(page: Page) {
    this.page = page;
    this.usernameInput = page.locator('#input-email');
    this.passwordInput = page.locator('#input-password');
    this.loginButton = page.locator('input[type="submit"]');
    this.forgotPasswordLink = page.locator('#content').getByRole('link', { name: 'Forgotten Password' });
  }

  async navigateToLoginPage() {
    await this.page.goto('/index.php?route=account/login');
  }

  async clickForgotPasswordLink() {
    await this.forgotPasswordLink.click();
  }

  async login(username: string, password: string) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
    await this.page.waitForLoadState("domcontentloaded");
  }

}

import { Page } from '@playwright/test';

export class RegistroPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async navigateTo() {
    await this.page.goto('/index.php?route=account/register');
  }

  async fillForm(firstName: string, lastName: string, email: string, telephone: string, password: string) {
    await this.page.fill('#input-firstname', firstName);
    await this.page.fill('#input-lastname', lastName);

    // Email dinámico para evitar duplicados
    const uniqueEmail = email.replace('@', `+${Date.now()}@`);
    await this.page.fill('#input-email', uniqueEmail);

    await this.page.fill('#input-telephone', telephone);
    await this.page.fill('#input-password', password);
    await this.page.fill('#input-confirm', password);
  }

  async acceptPrivacyPolicy() {
    await this.page.check('input[name="agree"]');
  }

  async clickContinue() {
    await this.page.click('input[value="Continue"]');
  }

  async getSuccessMessageText() {
    return this.page.textContent('#content h1');
  }
}

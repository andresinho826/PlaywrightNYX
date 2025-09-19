import { Page, Locator } from '@playwright/test';

export class PasswordResetPage {
  readonly page: Page;
  readonly emailInput: Locator;
  readonly continueButton: Locator;
  readonly successMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    this.emailInput = page.locator('#input-email');
    this.continueButton = page.locator('input[type="submit"]');
    this.successMessage = page.locator('.alert-success');
  }

  async fillEmailAndSubmit(email: string) {
    await this.emailInput.fill(email);
    await this.continueButton.click();
  }

  async getSuccessMessageText() {
    await this.successMessage.waitFor({ state: 'visible' });
    return await this.successMessage.textContent();
  }
}

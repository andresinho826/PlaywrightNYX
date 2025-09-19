import { Page, Locator } from '@playwright/test';

export class LaptopsPage {
  readonly page: Page;
  readonly laptopsAndNotebooksMenu: Locator;
  readonly showAllLaptopsLink: Locator;
  readonly macBookProProduct: Locator;
  readonly shoppingCartSuccessMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    this.laptopsAndNotebooksMenu = page.getByRole('link', { name: 'Laptops & Notebooks' });
    this.showAllLaptopsLink = page.getByText('Show All Laptops & Notebooks')
    this.macBookProProduct = page.locator('a:has-text("MacBook Pro")');
    this.shoppingCartSuccessMessage = page.locator('.alert-success');
  }

  async navigateToLaptopsSection() {
    await this.laptopsAndNotebooksMenu.hover();
    await this.showAllLaptopsLink.click();
    await this.page.waitForLoadState('domcontentloaded');
  }

  async addMacBookProToCart() {
    // Encontrar el contenedor del producto MacBook Pro y hacer clic en su botón Add to Cart
    const productContainer = this.macBookProProduct.locator('xpath=ancestor::div[contains(@class,"product-layout")]');
    await productContainer.locator('button[onclick*="cart.add"]').click();
  }

  async getSuccessMessageText() {
    await this.shoppingCartSuccessMessage.waitFor({ state: 'visible' });
    return await this.shoppingCartSuccessMessage.textContent();
  }
}

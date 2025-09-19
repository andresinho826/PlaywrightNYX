import { Page } from "@playwright/test";

export class SearchPage {
  readonly page: Page;
  readonly searchBar = "input[name='search']";
  readonly searchButton = "button.btn.btn-default.btn-lg";
  readonly productItem = ".product-layout:first-child h4 a";
  readonly addToCartButton = ".product-layout:first-child .button-group button[onclick*='cart']";

  constructor(page: Page) {
    this.page = page;
  }

  async searchProduct(productName: string) {
    await this.page.fill(this.searchBar, productName);
    await this.page.click(this.searchButton);
  }

  async addFirstProductToCart() {
    // Verificar que el producto aparece
    await this.page.waitForSelector(this.productItem);
    // Click en "Add to Cart" del primer resultado
    await this.page.click(this.addToCartButton);
  }
}

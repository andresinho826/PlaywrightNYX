import { Page, Locator } from "@playwright/test";

export class CartPage {
  readonly page: Page;
  readonly cartMenu: Locator;
  readonly removeButtons: Locator;
  readonly cartEmptyMessage: Locator;
  readonly quantityInput: Locator;
  readonly updateButton: Locator;
  readonly successMessage: Locator;

  constructor(page: Page) {
    this.page = page;

    // Icono del carrito
    this.cartMenu = page.getByTitle("Shopping Cart");

    // Botones de eliminar producto en la tabla del carrito
    this.removeButtons = page.locator("//button[@class='btn btn-danger']");

    // Mensaje que aparece cuando el carrito está vacío
    this.cartEmptyMessage = page.locator('#content').getByText('Your shopping cart is empty!');
    this.quantityInput = page.locator("input[name*='quantity']");
    this.updateButton = page.locator("button[data-original-title='Update']");
    this.successMessage = page.locator(".alert-success");
  }

  async goToCart() {
    await this.cartMenu.click();

  }

  async removeFirstProduct() {
    await this.removeButtons.first().click();
  }

  async getCartMessage() {
    return await this.cartEmptyMessage.textContent();
  }

  async updateQuantity(newQty: number) {
    await this.quantityInput.fill(newQty.toString());
    await this.updateButton.click();
    await this.successMessage.waitFor({ state: "visible" });
    return await this.successMessage.textContent();
  }

  async getProductQuantity() {
    return await this.quantityInput.inputValue();
  }
}

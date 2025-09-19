import { Page, Locator, expect } from "@playwright/test";
import * as testData from "../components/test-data/registro.json";



export class CheckoutPage {
  readonly page: Page;

  // --- Locators ---
  readonly guestCheckoutRadio: Locator;
  readonly continueAccountButton: Locator;

  readonly newAddressRadio: Locator;
  readonly existingAddressRadio: Locator;
  readonly continueBillingButton: Locator;

  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly emailInput: Locator;
  readonly telephoneInput: Locator;
  readonly address1Input: Locator;
  readonly cityInput: Locator;
  readonly postCodeInput: Locator;
  readonly countrySelect: Locator;
  readonly regionSelect: Locator;

  readonly continueDeliveryButton: Locator;
  readonly continueDeliveryMethodButton: Locator;

  readonly agreeTermsCheckbox: Locator;
  readonly continuePaymentButton: Locator;

  readonly confirmOrderButton: Locator;
  readonly confirmationMessage: Locator;

  constructor(page: Page) {
    this.page = page;

    // Step 1 - Tipo de checkout
    this.guestCheckoutRadio = page.locator("//input[@name='account' and @value='guest']");

    this.continueAccountButton = page.locator("#button-account");

    // Step 2 - Dirección de facturación
    this.newAddressRadio = page.locator('input[name=\'payment_address\'][value=\'new\']').first();
    this.existingAddressRadio = page.locator("input[value='existing']");

    this.continueBillingButton = page.locator("input#button-guest");

    // Campos del formulario de dirección
    this.firstNameInput = page.locator("#input-payment-firstname");
    this.lastNameInput = page.locator("#input-payment-lastname");
    this.emailInput = page.locator("#input-payment-email");
    this.telephoneInput = page.locator("#input-payment-telephone");
    this.address1Input = page.locator("#input-payment-address-1");
    this.cityInput = page.locator("#input-payment-city");
    this.postCodeInput = page.locator("#input-payment-postcode");
    this.countrySelect = page.locator("#input-payment-country");
    this.regionSelect = page.locator("#input-payment-zone");

    // Step 3 - Delivery
    this.continueDeliveryButton = page.locator("input#button-shipping-method");
    this.continueDeliveryMethodButton = page.locator("#button-shipping-method");

    // Step 4 - Payment
    this.agreeTermsCheckbox = page.locator("input[name='agree']");
    this.continuePaymentButton = page.locator("#button-payment-method");

    // Step 5 - Confirmación
    this.confirmOrderButton = page.locator("#button-confirm");
    this.confirmationMessage = page.locator("#content h1");
  }

  // --- Métodos ---

  async selectGuestCheckout() {
    await this.guestCheckoutRadio.check();
    await this.page.waitForLoadState("domcontentloaded");
    await this.continueAccountButton.click();
    await this.page.waitForLoadState("domcontentloaded");
  }

  async navigateToCheckoutSeccion() {
    await this.page.goto('/index.php?route=checkout/checkout');
  }

  async fillBillingDetails() {

    //await this.firstNameInput.waitFor({ state: "visible" });
    
    await this.firstNameInput.fill(testData.firstName);
    await this.lastNameInput.fill(testData.lastName);
    await this.emailInput.fill(
      `${testData.firstName}.${testData.firstName}${Date.now()}@example.com`
    );
    await this.telephoneInput.fill(testData.telephone);
    await this.address1Input.fill(testData.direccion.calle);
    await this.cityInput.fill(testData.direccion.ciudad);
    await this.postCodeInput.fill(testData.direccion.codigo_postal);
    await this.countrySelect.selectOption({ label: testData.direccion.pais });
    await this.regionSelect.click();
    await this.regionSelect.selectOption({ index: testData.direccion.region_index });
    await this.page.waitForLoadState("domcontentloaded");
    




    await this.continueBillingButton.click();
    await this.page.waitForLoadState("domcontentloaded");
  }

  async continueDelivery() {
    await this.continueDeliveryButton.click();
    await this.page.waitForLoadState("domcontentloaded");
    await this.continueDeliveryMethodButton.click();
    await this.page.waitForLoadState("domcontentloaded");
  }

  async continuePayment() {
    await this.agreeTermsCheckbox.check();
    await this.page.waitForLoadState("domcontentloaded");
    await this.continuePaymentButton.click();
    await this.page.waitForLoadState("domcontentloaded");
  }

  async confirmOrder() {
    await this.confirmOrderButton.click();
    await this.page.waitForLoadState("domcontentloaded");
    await expect(this.confirmationMessage).toHaveText("Your order has been placed!");
    await this.page.waitForLoadState("domcontentloaded");
  }
}

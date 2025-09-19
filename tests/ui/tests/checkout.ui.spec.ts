// tests/checkout.spec.ts
import { test, expect } from "@playwright/test";
import { SearchPage } from "../pages/searchPage";
import { CartPage } from "../pages/cartPage";
import { CheckoutPage } from "../pages/checkoutPage";
import * as user from "../components/test-data/registro.json";
import * as product from "../components/test-data/producto.json";
import { LoginPage } from "../pages/loginPage";

test.describe("Completar proceso de compra hasta confirmación de orden", () => {


    test("Proceso de compra - Checkout y demas steps", async ({ page }) => {
        const checkoutPage = new CheckoutPage(page);
        const searchPage = new SearchPage(page);
        const cartPage = new CartPage(page);
        const loginPage = new LoginPage(page);
        
        await loginPage.navigateToLoginPage();
        await loginPage.login(user.firstName, user.password);
        await searchPage.searchProduct(product.productName);
        await searchPage.addFirstProductToCart();
        await cartPage.goToCart();
        await checkoutPage.navigateToCheckoutSeccion();
        

        // Step 1: Seleccionar Guest Checkout
        await checkoutPage.selectGuestCheckout();

        // Step 2: Llenar detalles de facturación
        await checkoutPage.fillBillingDetails();

        // Step 3: Continuar con envío
        await checkoutPage.continueDelivery();

        // Step 4: Continuar con método de pago
        await checkoutPage.continuePayment();

        // Step 5: Confirmar la orden
        await checkoutPage.confirmOrder();
        });
});

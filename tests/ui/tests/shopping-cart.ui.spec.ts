import { test, expect } from '@playwright/test';
import { LaptopsPage } from '../pages/laptopsPage';
import { CartPage } from "../pages/cartPage";
import * as testData from "../components/test-data/producto.json";
import {SearchPage} from "../pages/searchPage";

test.describe('Carrito de compras - Laptops', () => {
  test('Debería agregar un portátil MacBook Pro al carrito de compras', async ({ page }) => {
    const laptopsPage = new LaptopsPage(page);

    // 1. Ir a la home (baseURL ya está en playwright.config.ts)
    await page.goto('/');

    // 2. Navegar a la sección Laptops & Notebooks
    await laptopsPage.navigateToLaptopsSection();

    // 3. Agregar el MacBook Pro al carrito
    await laptopsPage.addMacBookProToCart();

    // 4. Verificar mensaje de éxito
    const successMessage = await laptopsPage.getSuccessMessageText();
    expect(successMessage).toContain('Success: You have added MacBook Pro to your shopping cart!');
  });


  test("Eliminar MacBook Pro del carrito en OpenCart", async ({ page }) => {
  const laptopsPage = new LaptopsPage(page);
  const cartPage = new CartPage(page);
  await page.goto("/");

  // Agregar MacBook Pro al carrito
  await laptopsPage.navigateToLaptopsSection();
  await laptopsPage.addMacBookProToCart();

  // Verificar que se agregó
  await expect(page.locator(".alert-success")).toContainText(
    `Success: You have added ${testData.laptopName} to your shopping cart!`
  );

  //  Ir al carrito
  await cartPage.goToCart();

  //  Eliminar el producto
  await cartPage.removeFirstProduct();

  // Verificar que el carrito está vacío
  await expect(await cartPage.getCartMessage()).toContain("Your shopping cart is empty!");
  });

  test("Agregar otra unidad de la tablet Samsung Galaxy", async ({ page }) => {
    const searchPage = new SearchPage(page);
    const cartPage = new CartPage(page);

    // Paso 1: Navegar al home
    await page.goto("/");

    // Paso 2: Buscar "Samsung Galaxy Tab"
    await searchPage.searchProduct(testData.productName);

    // Paso 3: Agregar el producto al carrito
    await searchPage.addFirstProductToCart();

    // Paso 4: Ir al carrito
    await cartPage.goToCart();

    // Paso 5: Actualizar la cantidad a 2
    const successMsg = await cartPage.updateQuantity(2);

    // Validar mensaje de éxito
    expect(successMsg).toContain("Success: You have modified your shopping cart!");

    // Paso 6: Validar que la cantidad es 2
    const qty = await cartPage.getProductQuantity();
    expect(qty).toBe("2");
  });
});

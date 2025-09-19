import { test, expect } from "@playwright/test";
import { SearchPage } from "../pages/searchPage.ts"; 
import * as testData from "../components/test-data/producto.json";

test.describe('Pruebas de busqueda en Search', () => {

    test("Buscar tablet Samsung Galaxy y agregarla al carrito en OpenCart", async ({ page }) => {
    const searchPage = new SearchPage(page);


    await page.goto("/");

  // Buscar producto desde producto.json
    await searchPage.searchProduct(testData.productName);

  // Agregar el primer producto al carrito
    await searchPage.addFirstProductToCart();

  // Validar que apareció el mensaje de éxito
    await expect(page.locator(".alert-success")).toContainText("Success");
    });
});

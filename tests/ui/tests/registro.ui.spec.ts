import { test, expect } from '@playwright/test';
import { RegistroPage } from '../pages/registroPage';
import testData from '../components/test-data/registro.json';

// Definimos la interfaz para mayor claridad
interface UserData {
  description: string;
  firstName: string;
  lastName: string;
  email: string;
  telephone: string;
  password: string;
}

test.describe('Pruebas de registro en OpenCart', () => {
  const user: UserData = testData as UserData;
    test(`Debería permitir Completar el formulario de registro.: ${user.description}`, async ({ page }) => {
      const registroPage = new RegistroPage(page);

      await registroPage.navigateTo();

      await registroPage.fillForm(
        user.firstName,
        user.lastName,
        user.email,
        user.telephone,
        user.password
      );

      await registroPage.acceptPrivacyPolicy();
      await registroPage.clickContinue();



      // Valida el inicio de sesión.
      const successMessage = await registroPage.getSuccessMessageText();
      expect(successMessage).toContain('Account');
    });
});

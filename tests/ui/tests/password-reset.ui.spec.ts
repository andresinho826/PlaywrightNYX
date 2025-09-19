import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/loginPage';
import { PasswordResetPage } from '../pages/passwordResetPage';
import user from '../components/test-data/registro.json';

// Tomamos el primer usuario del archivo de datos
const existingUser = user;

test.describe('Prueba de restablecimiento de contraseña', () => {
  test(`Debería solicitar restablecimiento para ${existingUser.email}`, async ({ page }) => {
    const loginPage = new LoginPage(page);
    const passwordResetPage = new PasswordResetPage(page);

    // 1. Navegar a la página de login
    await loginPage.navigateToLoginPage();

    // 2. Hacer clic en "Forgotten Password"
    await loginPage.clickForgotPasswordLink();

    // 3. Ingresar el correo registrado
    await passwordResetPage.fillEmailAndSubmit(existingUser.email);

    // 4. Verificar mensaje de éxito
    const successMessage = await passwordResetPage.getSuccessMessageText();
    expect(successMessage).toContain('An email with a confirmation link has been sent your email address.');
  });
});

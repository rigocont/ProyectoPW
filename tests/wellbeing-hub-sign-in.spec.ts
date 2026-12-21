import { test, expect } from '@playwright/test';

const BASE_URL = 'https://jorgecruz-dev.github.io/wellness-hub-proposal/';

test.describe('Wellbeing Hub - inicio de sesión corporativo', () => {
  test('Luis Ramírez inicia sesión y ve el saludo del dashboard', async ({ page }) => {
    // AC1: desde la página base, el botón "Sign in" lleva a la pantalla de inicio de sesión
    await page.goto(BASE_URL);
    await page.getByText('Sign in', { exact: true }).first().click();
    await expect(page).toHaveURL(/\/login$/);
    await expect(page.getByText('Sign in to Wellbeing Hub', { exact: true })).toBeVisible();

    // AC2: "Sign in with your corporate account" lleva a la cuenta corporativa
    await page.getByText('Sign in with your corporate account', { exact: true }).first().click();
    await expect(page).toHaveURL(/\/login\/sso/);

    // AC3: seleccionar al usuario de pruebas Luis Ramírez
    await page.getByText('Luis Ramírez').click();
    await expect(page.locator('input[name="account"][value="demo-admin"]')).toBeChecked();

    // AC4: Continue regresa a la página principal ya autenticado
    await page.getByRole('button', { name: 'Continue' }).click();
    await expect(page).toHaveURL(BASE_URL);

    // AC5: el dashboard muestra el saludo "Hi Luis"
    await expect(page.getByText('Hi Luis', { exact: true })).toBeVisible();
  });
});

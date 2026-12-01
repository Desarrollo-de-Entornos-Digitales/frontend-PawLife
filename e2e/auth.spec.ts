import { expect, test } from '@playwright/test';

// Estas pruebas arrancan sin sesión guardada.
test.use({ storageState: { cookies: [], origins: [] } });

test('registrar una cuenta nueva lleva al feed', async ({ page }) => {
  // Correo y clave distintos en cada corrida: no queda ninguna clave escrita en el repo.
    const stamp = Date.now();
    const password = `Prueba-${stamp}`;

    await page.goto('/register');
    await page.getByLabel(/^Nombre completo/).fill('Prueba E2E');
    await page.getByLabel(/^Correo electrónico/).fill(`e2e-${stamp}@example.com`);
    await page.getByLabel(/^Contraseña/).fill(password);
    await page.getByLabel(/^Confirmar contraseña/).fill(password);
    await page.getByRole('button', { name: 'Crear cuenta' }).click();

    await expect(page).toHaveURL(/\/feed/, { timeout: 15_000 });
});

test('con credenciales malas muestra «Credenciales inválidas»', async ({ page }) => {
    await page.goto('/login');
    await page.getByLabel(/^Correo electrónico/).fill(`nadie-${Date.now()}@example.com`);
    await page.getByLabel(/^Contraseña/).fill('no-existe-123');
    await page.getByRole('button', { name: 'Iniciar sesión' }).click();

  // 401 Unauthorized (UnauthorizedException): correo o clave incorrectos.
    await expect(page.getByRole('alert').filter({ hasText: 'Credenciales inválidas' })).toBeVisible();
    await expect(page).toHaveURL(/\/login/);
});

test('sin sesión, /feed redirige a /login', async ({ page }) => {
    await page.goto('/feed');
    await expect(page).toHaveURL(/\/login/);
});
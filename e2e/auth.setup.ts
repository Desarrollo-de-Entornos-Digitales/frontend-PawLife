import fs from 'node:fs';
import path from 'node:path';
import { expect, test as setup } from '@playwright/test';

const authFile = 'playwright/.auth/user.json';

setup('authenticate test user', async ({ page }) => {
  const email = process.env.E2E_EMAIL ?? 'e2e.juliana@pawlife.test';
  const password = process.env.E2E_PASSWORD;

  if (!password) {
    throw new Error('Falta configurar la variable de entorno E2E_PASSWORD');
  }

  await page.goto('/login');
  await page.getByLabel(/^Correo electrónico/).fill(email);
  await page.getByLabel(/^Contraseña/).fill(password);
  await page.getByRole('button', { name: 'Iniciar sesión' }).click();

  // Si la cuenta fija aún no existe en el entorno, se registra una vez.
  const formAlert = page.locator('form [role="alert"]');
  const result = await Promise.race([
    page.waitForURL('**/feed', { timeout: 30_000 }).then(() => 'logged-in' as const),
    formAlert.waitFor({ state: 'visible', timeout: 30_000 }).then(() => 'login-failed' as const),
  ]);

  if (result === 'login-failed') {
    await page.getByRole('link', { name: 'Regístrate' }).click();
    await expect(page.getByRole('heading', { name: 'Crea tu cuenta' })).toBeVisible();
    await page.getByLabel(/^Nombre completo/).fill('Juliana E2E');
    await page.getByLabel(/^Correo electrónico/).fill(email);
    await page.getByLabel(/^Contraseña/).fill(password);
    await page.getByLabel(/^Confirmar contraseña/).fill(password);
    await page.getByRole('button', { name: 'Crear cuenta' }).click();
    await page.waitForURL('**/feed', { timeout: 30_000 });
  }

  await expect(page.getByRole('heading', { name: 'Mis mascotas' })).toBeVisible();

  fs.mkdirSync(path.dirname(authFile), { recursive: true });
  await page.context().storageState({ path: authFile });
});

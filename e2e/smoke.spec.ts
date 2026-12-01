import { expect, test } from '@playwright/test';

test.use({ storageState: { cookies: [], origins: [] } });

test('smoke: login page renders title and form', async ({ page }) => {
  await page.goto('/login');

  await expect(page.getByRole('heading', { name: 'Inicia sesión' })).toBeVisible();
  await expect(page.getByLabel(/^Correo electrónico/)).toBeVisible();
  await expect(page.getByLabel(/^Contraseña/)).toBeVisible();
  await expect(page.getByRole('button', { name: 'Iniciar sesión' })).toBeVisible();
});

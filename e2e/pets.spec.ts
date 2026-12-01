import { expect, test } from '@playwright/test';

test('pets: create a pet, open detail, edit breed and verify updated value', async ({ page }) => {
  const uniqueName = `Luna-${Date.now()}`;
  const updatedBreed = 'Golden Retriever';

  await page.goto('/feed');
  await expect(page.getByRole('heading', { name: 'Mis mascotas' })).toBeVisible();

  await page.getByRole('button', { name: /Agregar mascota/ }).first().click();
  await expect(page.getByRole('dialog', { name: 'Agregar mascota' })).toBeVisible();

  await page.getByLabel(/^Nombre/).fill(uniqueName);
  await page.getByLabel(/^Especie/).selectOption('dog');
  await page.getByLabel(/^Raza/).fill('Criolla');
  await page.getByRole('button', { name: 'Guardar' }).click();

  await expect(page.getByRole('dialog', { name: 'Agregar mascota' })).toBeHidden({
    timeout: 15_000,
  });

  // Si ya hay más de 9 mascotas registradas, filtramos por nombre para ubicarla en el feed.
  await page.getByLabel('Buscar por nombre').fill(uniqueName);
  const petLink = page.getByRole('link', { name: uniqueName, exact: true });
  await expect(petLink).toBeVisible({ timeout: 15_000 });
  await petLink.click();

  await expect(page.getByRole('heading', { name: uniqueName })).toBeVisible();

  await page.getByRole('link', { name: 'Editar mascota' }).click();
  await expect(page.getByRole('heading', { name: 'Editar mascota' })).toBeVisible();

  await page.getByLabel(/^Raza/).fill(updatedBreed);
  await page.getByRole('button', { name: 'Guardar cambios' }).click();

  await page.waitForURL(/\/pets\/\d+$/, { timeout: 15_000 });
  const detailHeading = page.getByRole('heading', { name: uniqueName });
  await expect(detailHeading).toBeVisible();
  await expect(detailHeading.locator('..').getByText(updatedBreed)).toBeVisible({
    timeout: 15_000,
  });
});

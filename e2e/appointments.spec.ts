import { expect, test } from '@playwright/test';

/**
 * Prueba E2E: agendar una cita.
 *
 * Necesita un usuario de prueba con al menos una mascota, y las variables
 * E2E_EMAIL y E2E_PASSWORD. Ojo: crea una cita de verdad en el backend.
 */
const email = process.env.E2E_EMAIL ?? '';
const password = process.env.E2E_PASSWORD ?? '';

// Esta prueba inicia sesión por su cuenta, así que arranca sin sesión guardada.
test.use({ storageState: { cookies: [], origins: [] } });

/** Una fecha y hora futuras distintas en cada corrida, para no chocar con otra cita. */
function futureSlot() {
  const date = new Date();
  date.setDate(date.getDate() + 30 + Math.floor(Math.random() * 300));

  const pad = (value: number) => String(value).padStart(2, '0');

  return {
    day: `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`,
    time: `${pad(8 + Math.floor(Math.random() * 10))}:${pad(Math.floor(Math.random() * 60))}`,
  };
}

test('agendar una cita y verla en la lista', async ({ page }) => {
  expect(email, 'Falta la variable E2E_EMAIL').toBeTruthy();
  expect(password, 'Falta la variable E2E_PASSWORD').toBeTruthy();

  const reason = `Control E2E ${Date.now()}`;
  const { day, time } = futureSlot();

  await page.goto('/login');
  await page.getByLabel(/^Correo electrónico/).fill(email);
  await page.getByLabel(/^Contraseña/).fill(password);
  await page.getByRole('button', { name: 'Iniciar sesión' }).click();
  await expect(page).toHaveURL(/\/feed/);

  await page.goto('/appointments');
  await page.getByRole('button', { name: 'Agendar cita' }).click();

  // El índice 0 es el texto «Seleccionar…».
  await page.getByLabel('Mascota').selectOption({ index: 1 });
  await page.getByLabel('Veterinario').selectOption({ index: 1 });
  await page.getByLabel('Fecha').fill(day);
  await page.getByLabel('Hora').fill(time);
  await page.getByLabel('Motivo (máximo 150 caracteres)').fill(reason);
  await page.getByRole('button', { name: 'Agendar cita' }).click();

  await expect(page.getByText(/Cita agendada para el/)).toBeVisible();

  // La lista está paginada: se recorren las páginas hasta encontrar la cita.
  const row = page.getByRole('listitem').filter({ hasText: reason });
  const next = page.getByRole('button', { name: 'Página siguiente' });

  await expect(async () => {
    if (!(await row.isVisible()) && (await next.isVisible())) {
      const target = (await next.isEnabled()) ? next : page.getByRole('button', { name: 'Página 1' });
      await target.click();
    }
    await expect(row).toBeVisible({ timeout: 500 });
  }).toPass({ timeout: 20_000 });
});

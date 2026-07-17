import { test, expect } from '@playwright/test';

const PUBLIC_ROUTES = [
  '/',
  '/economistas',
  '/pensamiento-economico',
  '/comparador-escuelas',
  '/economia-peruana',
  '/datos-economicos',
  '/recursos',
  '/calculadoras',
  '/simulador-3d',
  '/simulador-oferta-demanda',
  '/materias/simulador-hipotesis',
  '/materias/macroeconomia',
];

for (const route of PUBLIC_ROUTES) {
  test(`${route} responde 200`, async ({ page }) => {
    const response = await page.goto(route);
    expect(response?.status()).toBe(200);
  });
}

test('home tiene título y nav con los enlaces esperados', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle(/Economía para Principiantes/);

  const nav = page.locator('.site-nav-links');
  for (const label of ['Economistas', 'Pensamiento', 'Comparador', 'Perú', 'Datos', 'Recursos']) {
    await expect(nav.getByRole('link', { name: label, exact: true })).toBeVisible();
  }
});

test('el link "Comparador" del nav navega a /comparador-escuelas', async ({ page }) => {
  await page.goto('/');
  await page.locator('.site-nav-links').getByRole('link', { name: 'Comparador', exact: true }).click();
  await expect(page).toHaveURL(/\/comparador-escuelas$/);
  await expect(page.locator('h1')).toContainText('Comparador de Escuelas Económicas');
});

test('el link "Pensamiento" del nav navega a /pensamiento-economico', async ({ page }) => {
  await page.goto('/');
  await page.locator('.site-nav-links').getByRole('link', { name: 'Pensamiento', exact: true }).click();
  await expect(page).toHaveURL(/\/pensamiento-economico$/);
});

test('/materias redirige a la sección #materias del home (no 404)', async ({ page }) => {
  const response = await page.goto('/materias');
  expect(response?.status()).toBe(200);
  await expect(page).toHaveURL(/\/#materias$/);
});

test('/dashboard sin sesión redirige a /login', async ({ page }) => {
  await page.goto('/dashboard');
  await expect(page).toHaveURL(/\/login$/);
});

test('una ruta inexistente muestra la página 404', async ({ page }) => {
  const response = await page.goto('/esta-ruta-no-existe');
  expect(response?.status()).toBe(404);
  await expect(page.locator('body')).toBeVisible();
});

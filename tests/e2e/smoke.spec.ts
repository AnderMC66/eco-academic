import { test, expect } from '@playwright/test';

const PUBLIC_ROUTES = [
  '/',
  '/economistas',
  '/pensamiento-economico',
  '/comparador-escuelas',
  '/economia-peruana',
  '/economia-regional',
  '/economia-mundial',
  '/recursos',
  '/calculadoras',
  '/simulador-3d',
  '/simulador-oferta-demanda',
  '/simulador-keynesiano',
  '/materias/simulador-hipotesis',
  '/materias/macroeconomia',
  '/inflacion-desigual',
];

for (const route of PUBLIC_ROUTES) {
  test(`${route} responde 200`, async ({ page }) => {
    const response = await page.goto(route);
    expect(response?.status()).toBe(200);
  });
}

test('home tiene título y el nav agrupa las secciones', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle(/Economía para Principiantes/);

  const nav = page.locator('.site-nav-links');
  // El nav pasó de 12 enlaces planos a Inicio + 3 grupos + Recursos.
  for (const label of ['Aprender', 'Datos', 'Herramientas']) {
    await expect(nav.getByRole('button', { name: label, exact: true })).toBeVisible();
  }
  for (const label of ['Inicio', 'Recursos']) {
    await expect(nav.getByRole('link', { name: label, exact: true })).toBeVisible();
  }
});

test('el grupo "Datos" despliega y navega al mapa de inflación desigual', async ({ page }) => {
  await page.goto('/');
  const nav = page.locator('.site-nav-links');

  await nav.getByRole('button', { name: 'Datos', exact: true }).hover();
  await nav.getByRole('link', { name: 'Inflación desigual', exact: true }).click();

  await expect(page).toHaveURL(/\/inflacion-desigual$/);
  // Se localiza por rol y nombre, no con locator('h1'): con Cache Components
  // React deja la ruta anterior montada pero oculta, y un 'h1' suelto puede
  // resolver al título de la página de la que venimos.
  await expect(
    page.getByRole('heading', { level: 1, name: /Mapa de Inflación Desigual del Perú/ }),
  ).toBeVisible();
  // Mapa (SVG del choropleth) y los 2 gráficos recharts deben hidratar con datos reales del BCRP.
  await expect(page.locator('svg path[fill]').first()).toBeVisible({ timeout: 15000 });
  await expect(page.locator('.recharts-wrapper')).toHaveCount(2);
});

test('el grupo "Aprender" navega a /comparador-escuelas', async ({ page }) => {
  await page.goto('/');
  const nav = page.locator('.site-nav-links');

  await nav.getByRole('button', { name: 'Aprender', exact: true }).hover();
  await nav.getByRole('link', { name: 'Comparador de escuelas', exact: true }).click();

  await expect(page).toHaveURL(/\/comparador-escuelas$/);
  await expect(
    page.getByRole('heading', { level: 1, name: /Comparador de Escuelas Económicas/ }),
  ).toBeVisible();
});

test('el enlace de saltar al contenido aparece al tabular', async ({ page }) => {
  await page.goto('/');
  await page.keyboard.press('Tab');

  const skip = page.getByRole('link', { name: 'Saltar al contenido' });
  await expect(skip).toBeFocused();
  await expect(skip).toBeVisible();
});

test('/economistas enlaza a la ficha individual con datos estructurados', async ({ page }) => {
  await page.goto('/economistas');

  const primera = page.locator('a[href^="/economistas/"]').first();

  // El catálogo vive en Supabase: si la base no está poblada no hay fichas
  // que comprobar, y eso es un problema de datos, no una regresión de la web.
  if ((await primera.count()) === 0) {
    test.skip(true, 'No hay economistas cargados en la base de datos.');
  }

  await primera.click();

  await expect(page).toHaveURL(/\/economistas\/[a-z0-9-]+$/);
  // La ficha debe publicar JSON-LD de tipo Person para SEO.
  const jsonLd = await page.locator('script[type="application/ld+json"]').first().textContent();
  expect(JSON.parse(jsonLd ?? '{}')['@type']).toBe('Person');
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

test('el sitemap no lista rutas eliminadas', async ({ request }) => {
  const response = await request.get('/sitemap.xml');
  expect(response.status()).toBe(200);

  const xml = await response.text();
  // '/datos-economicos' se eliminó del proyecto: listarlo generaba 404 indexados.
  expect(xml).not.toContain('/datos-economicos');
  expect(xml).toContain('/economia-regional');
});

test('el endpoint de sincronización rechaza peticiones sin secreto', async ({ request }) => {
  const response = await request.get('/api/indicadores/sync');
  expect([401, 503]).toContain(response.status());
});

test('una ruta inexistente muestra la página 404', async ({ page }) => {
  const response = await page.goto('/esta-ruta-no-existe');
  expect(response?.status()).toBe(404);
  await expect(page.locator('body')).toBeVisible();
});

test('el footer enlaza al explorador regional', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('footer a[href="/economia-regional"]')).toBeVisible();
});

test('el buscador rápido se abre y navega al multiplicador keynesiano', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Buscar en el sitio (Ctrl+K)' }).click();
  const dialog = page.getByRole('dialog', { name: 'Buscador rápido' });
  await expect(dialog).toBeVisible();
  await dialog.getByRole('searchbox').fill('Keynesiano');
  await dialog.getByRole('option', { name: /Multiplicador Keynesiano/ }).click();
  await expect(page).toHaveURL(/\/simulador-keynesiano$/);
});

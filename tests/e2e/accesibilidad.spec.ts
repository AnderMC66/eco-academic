import { test, expect } from '@playwright/test';

/**
 * Comportamientos que antes solo existían para quien usa ratón y no sufre con
 * el movimiento en pantalla.
 */

test('los grupos del nav se abren con el teclado, no solo con hover', async ({ page }) => {
  await page.goto('/');

  const trigger = page.locator('.site-nav-links').getByRole('button', { name: 'Datos', exact: true });

  // El <button> publicaba aria-expanded pero no tenía onClick: pulsarlo no
  // hacía absolutamente nada y el estado anunciado seguía al ratón.
  await expect(trigger).toHaveAttribute('aria-expanded', 'false');

  await trigger.focus();
  await page.keyboard.press('Enter');

  await expect(trigger).toHaveAttribute('aria-expanded', 'true');
  await expect(
    page.locator('.site-nav-links').getByRole('link', { name: 'Inflación desigual', exact: true }),
  ).toBeVisible();
});

test('Escape cierra el grupo abierto y devuelve el foco al disparador', async ({ page }) => {
  await page.goto('/');

  const trigger = page.locator('.site-nav-links').getByRole('button', { name: 'Herramientas', exact: true });
  await trigger.focus();
  await page.keyboard.press('Enter');
  await expect(trigger).toHaveAttribute('aria-expanded', 'true');

  await page.keyboard.press('Escape');
  await expect(trigger).toHaveAttribute('aria-expanded', 'false');
  await expect(trigger).toBeFocused();
});

test('las pestañas de /calculadoras son un tablist navegable con flechas', async ({ page }) => {
  await page.goto('/calculadoras');

  const tablist = page.getByRole('tablist', { name: 'Tipo de calculadora' });
  await expect(tablist).toBeVisible();

  const financiera = tablist.getByRole('tab', { name: 'Matemática financiera' });
  await expect(financiera).toHaveAttribute('aria-selected', 'true');

  await financiera.focus();
  await page.keyboard.press('ArrowRight');

  await expect(tablist.getByRole('tab', { name: 'Estadística inferencial' })).toHaveAttribute(
    'aria-selected',
    'true',
  );
  await expect(page.getByRole('tabpanel')).toBeVisible();
});

test('la calculadora WACC existe y calcula el caso de referencia', async ({ page }) => {
  // La portada y el <title> anunciaban "VAN/TIR/WACC" sin que la calculadora
  // de WACC existiera.
  await page.goto('/calculadoras');

  await page.getByLabel('Valor del patrimonio (E)').fill('600');
  await page.getByLabel('Valor de la deuda (D)').fill('400');
  await page.getByLabel('Costo del patrimonio (% Re)').fill('14');
  await page.getByLabel('Costo de la deuda (% Rd)').fill('9');
  await page.getByLabel('Tasa impositiva (% Tc)').fill('30');
  await page.getByRole('button', { name: 'Calcular WACC' }).click();

  // 0.6*0.14 + 0.4*0.09*0.7 = 10.92 %
  await expect(page.getByText(/WACC = 10[.,]92\s*%/)).toBeVisible();
});

test('con prefers-reduced-motion el fondo 3D no monta ningún canvas', async ({ page }) => {
  // Los bloques CSS de globals.css no alcanzan a un bucle de
  // requestAnimationFrame sobre WebGL: quien pidió menos movimiento seguía
  // teniendo una animación a pantalla completa.
  //
  // Se emula con page.emulateMedia y no con `test.use({ reducedMotion })`:
  // esa opción no llegaba a window.matchMedia en este proyecto, así que el
  // test pasaba sin comprobar nada.
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await page.waitForLoadState('networkidle');
  await expect(page.locator('canvas')).toHaveCount(0);
});

test('sin restricción de movimiento el fondo 3D sí se monta', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/');
  await expect(page.locator('canvas').first()).toBeAttached({ timeout: 15000 });
});

test('el 404 de una materia inexistente conserva el nav y queda fuera del índice', async ({ page }) => {
  const response = await page.goto('/materias/esta-materia-no-existe');

  // Ojo con el status: `(public)/loading.tsx` abre un límite de Suspense, así
  // que la respuesta ya se comprometió a 200 cuando notFound() dispara dentro
  // del stream. Next.js lo compensa inyectando <meta name="robots"
  // content="noindex">, que es lo que de verdad protege la indexación. Es
  // comportamiento documentado de Next 16, no un fallo de esta página.
  expect(response?.status()).toBe(200);
  await expect(page.locator('meta[name="robots"][content="noindex"]')).toHaveCount(1);

  // El not-found de la raíz se renderiza sin layout público y dejaba al
  // visitante sin ninguna salida más que el botón de volver.
  await expect(page.locator('.site-nav')).toBeVisible();
  await expect(page.getByRole('heading', { level: 1, name: 'Página no encontrada' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Economistas', exact: true }).first()).toBeVisible();
});

test('los escenarios de /comparador-escuelas forman un tablist accesible', async ({ page }) => {
  await page.goto('/comparador-escuelas');
  const tablist = page.getByRole('tablist', { name: 'Escenarios económicos' });
  const tabs = tablist.getByRole('tab');
  if ((await tabs.count()) < 2) {
    test.skip(true, 'Se requieren al menos 2 escenarios en la base.');
  }
  await expect(tabs.first()).toHaveAttribute('aria-selected', 'true');
  await tabs.first().focus();
  await page.keyboard.press('ArrowRight');
  await expect(tabs.nth(1)).toHaveAttribute('aria-selected', 'true');
  await expect(page.getByRole('tabpanel')).toBeVisible();
});

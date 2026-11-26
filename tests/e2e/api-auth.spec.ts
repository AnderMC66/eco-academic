import { test, expect } from '@playwright/test';

/**
 * Los route handlers de escritura son la capa que decide quién puede tocar el
 * contenido, y hasta ahora nada la ejercitaba: la suite solo comprobaba que
 * las páginas públicas devolvieran 200. Estos tests fijan el contrato de
 * "sin sesión no se escribe" para cada endpoint mutante.
 *
 * Cubren la mitad de la historia: la otra mitad —que la clave publicable no
 * pueda escribir directamente contra PostgREST, saltándose estos handlers— es
 * cosa de las políticas RLS (ver supabase/migrations/20260910000000_harden_rls.sql).
 */

const CUERPO = { slug: 'test-no-autorizado', titulo: 'x', nombre: 'x', descripcion: 'x', cuerpoMd: 'x' };
const ID_FICTICIO = '00000000-0000-0000-0000-000000000000';

const COLECCIONES = [
  '/api/materias',
  '/api/temas',
  '/api/economistas',
  '/api/casos-peru',
  '/api/pensamiento-economico',
  '/api/recursos',
  '/api/recursos/categorias',
  '/api/comparador/escuelas',
  '/api/comparador/escenarios',
  '/api/comparador/respuestas',
  '/api/indicadores',
];

const RECURSOS = [
  '/api/materias',
  '/api/temas',
  '/api/economistas',
  '/api/casos-peru',
  '/api/pensamiento-economico',
  '/api/recursos',
  '/api/recursos/categorias',
  '/api/comparador/escuelas',
  '/api/comparador/escenarios',
];

for (const ruta of COLECCIONES) {
  test(`POST ${ruta} sin sesión devuelve 401`, async ({ request }) => {
    const response = await request.post(ruta, { data: CUERPO });
    expect(response.status()).toBe(401);
  });
}

for (const ruta of RECURSOS) {
  test(`PUT ${ruta}/[id] sin sesión devuelve 401`, async ({ request }) => {
    const response = await request.put(`${ruta}/${ID_FICTICIO}`, { data: CUERPO });
    expect(response.status()).toBe(401);
  });

  test(`DELETE ${ruta}/[id] sin sesión devuelve 401`, async ({ request }) => {
    const response = await request.delete(`${ruta}/${ID_FICTICIO}`);
    expect(response.status()).toBe(401);
  });
}

test('PATCH /api/profiles/[id] sin sesión devuelve 401', async ({ request }) => {
  const response = await request.patch(`/api/profiles/${ID_FICTICIO}`, { data: { rol: 'admin' } });
  expect(response.status()).toBe(401);
});

test('GET /api/profiles sin sesión devuelve 401 y no filtra emails', async ({ request }) => {
  const response = await request.get('/api/profiles');
  expect(response.status()).toBe(401);
  expect(await response.text()).not.toContain('@');
});

test('el rechazo llega antes de tocar el cuerpo: un JSON corrupto sigue siendo 401, no 500', async ({ request }) => {
  const response = await request.post('/api/materias', {
    headers: { 'Content-Type': 'application/json' },
    data: '{ esto no es json',
  });
  expect(response.status()).toBe(401);
});

test('las lecturas públicas siguen abiertas', async ({ request }) => {
  for (const ruta of ['/api/materias', '/api/economistas', '/api/recursos']) {
    const response = await request.get(ruta);
    expect(response.status(), `${ruta} debería seguir siendo legible sin sesión`).toBe(200);
  }
});

test('/api/ipc rechaza periodos con formato inválido', async ({ request }) => {
  // `desde`/`hasta` se interpolan en la URL saliente al BCRP y entran en la
  // clave de `use cache`: sin validarlos se podía inflar la caché con claves
  // arbitrarias.
  for (const query of ['desde=../../etc', 'desde=2023-13', 'hasta=abc', 'desde=99999-1']) {
    const response = await request.get(`/api/ipc?${query}`);
    expect(response.status(), `/api/ipc?${query} debería ser 400`).toBe(400);
  }
});

test('/api/ipc rechaza un rango invertido', async ({ request }) => {
  const response = await request.get('/api/ipc?desde=2026-6&hasta=2023-1');
  expect(response.status()).toBe(400);
});

test('/api/config ya no existe (vertical eliminada por no tener consumidores)', async ({ request }) => {
  const response = await request.get('/api/config');
  expect(response.status()).toBe(404);
});

test('POST /api/indicadores/sync sin sesión devuelve 401', async ({ request }) => {
  const response = await request.post('/api/indicadores/sync');
  expect(response.status()).toBe(401);
});

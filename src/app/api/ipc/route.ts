import { NextResponse } from 'next/server';
import { cacheLife } from 'next/cache';
import { fetchSeriesIPC } from '@/lib/inflacion-desigual/bcrp';

/**
 * Consulta cacheada al BCRP. Con Cache Components el antiguo
 * `export const revalidate = 43200` ya no es válido: la vigencia se declara
 * con `cacheLife` dentro del scope `use cache`, y `desde`/`hasta` entran
 * automáticamente en la clave de caché.
 */
async function getSeries(desde: string, hasta: string) {
  'use cache';
  cacheLife('days');
  return fetchSeriesIPC(desde, hasta);
}

/**
 * GET /api/ipc?desde=2023-1&hasta=2026-6
 * Proxy cacheado a la API del BCRP: series de IPC Lima Metropolitana por rubro.
 * Usado por el mapa de inflación desigual (/inflacion-desigual).
 */
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const desde = searchParams.get('desde') ?? '2023-1';
  const hasta = searchParams.get('hasta') ?? defaultHasta();

  try {
    const series = await getSeries(desde, hasta);
    return NextResponse.json({ desde, hasta, series });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Error desconocido consultando BCRP' },
      { status: 502 },
    );
  }
}

function defaultHasta(): string {
  const now = new Date();
  return `${now.getFullYear()}-${now.getMonth() + 1}`;
}

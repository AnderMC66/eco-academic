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

/** Periodo en el formato que espera la API del BCRP: "YYYY-M" (ej. "2023-1"). */
const PERIODO_REGEX = /^(19|20)\d{2}-(0?[1-9]|1[0-2])$/;

/**
 * `desde` y `hasta` llegan del query string y se interpolan en la ruta de la
 * URL que se pide al BCRP, además de entrar en la clave de `use cache`. Sin
 * validarlos, cualquiera podía manipular esa ruta saliente y, sobre todo,
 * inflar la caché con claves distintas hasta desalojar las entradas útiles.
 */
function periodoValido(valor: string): boolean {
  return PERIODO_REGEX.test(valor);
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

  if (!periodoValido(desde) || !periodoValido(hasta)) {
    return NextResponse.json(
      { error: 'Los parámetros "desde" y "hasta" deben tener el formato AAAA-M (ej. 2023-1).' },
      { status: 400 },
    );
  }

  if (comparablePorMes(desde) > comparablePorMes(hasta)) {
    return NextResponse.json({ error: '"desde" no puede ser posterior a "hasta".' }, { status: 400 });
  }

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

/** "2024-3" -> 24291, para ordenar periodos sin construir Date. */
function comparablePorMes(periodo: string): number {
  const [anio, mes] = periodo.split('-');
  return Number(anio) * 12 + Number(mes);
}

function defaultHasta(): string {
  const now = new Date();
  return `${now.getFullYear()}-${now.getMonth() + 1}`;
}

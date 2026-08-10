import { NextRequest, NextResponse } from 'next/server';
import { revalidateTag } from 'next/cache';
import { CacheTags } from '@/lib/cache-tags';
import { GetServiceProvider } from '@/infrastructure/DependencyInjection';
import { UpsertIndicadorHandler, type UpsertIndicadorCommand } from '@/application/indicadores';

/**
 * Sincroniza los indicadores con `fuente: 'api'` desde fuentes externas.
 * NUNCA toca filas `fuente: 'manual'` (esas las edita el admin a mano) porque
 * solo llama a Upsert para los símbolos listados acá abajo.
 * Protegido con CRON_SECRET — Vercel Cron manda `Authorization: Bearer <secret>`
 * cuando la variable de entorno CRON_SECRET está configurada en el proyecto.
 */

interface BcrpSeries {
  config: { series: { name: string }[] };
  periods: { name: string; values: string[] }[];
}

/**
 * La API de BCRP a veces pega un warning de PHP después del JSON válido
 * (bug intermitente de su backend, no depende de nuestros parámetros). Se
 * extrae solo el primer objeto JSON completo y se ignora lo que sobre.
 */
function parsePrimerJson(texto: string): BcrpSeries | null {
  let profundidad = 0;
  let dentroDeString = false;
  for (let i = 0; i < texto.length; i++) {
    const c = texto[i];
    if (dentroDeString) {
      if (c === '\\') i++;
      else if (c === '"') dentroDeString = false;
      continue;
    }
    if (c === '"') dentroDeString = true;
    else if (c === '{') profundidad++;
    else if (c === '}') {
      profundidad--;
      if (profundidad === 0) {
        try {
          return JSON.parse(texto.slice(0, i + 1));
        } catch {
          return null;
        }
      }
    }
  }
  return null;
}

async function fetchBcrp(codigos: string): Promise<BcrpSeries | null> {
  const resp = await fetch(`https://estadisticas.bcrp.gob.pe/estadisticas/series/api/${codigos}/json`);
  if (!resp.ok) return null;
  return parsePrimerJson(await resp.text());
}

/**
 * BCRP no respeta el orden de los códigos pedidos en la URL: el orden real
 * de `values` por periodo sale de `config.series`. Por eso se busca el
 * índice por un fragmento único del nombre en vez de asumir la posición.
 */
function indiceDeSerie(data: BcrpSeries, fragmento: string): number {
  return data.config.series.findIndex((s) => s.name.includes(fragmento));
}

/** Último periodo con valor numérico válido (BCRP marca faltantes como "n.d."). */
function ultimoValor(data: BcrpSeries, indiceSerie: number): { indicePeriodo: number; valor: number } | null {
  for (let i = data.periods.length - 1; i >= 0; i--) {
    const raw = data.periods[i]?.values?.[indiceSerie];
    const valor = raw !== undefined ? Number(raw) : NaN;
    if (!Number.isNaN(valor)) return { indicePeriodo: i, valor };
  }
  return null;
}

function penultimoValor(data: BcrpSeries, indiceSerie: number, antesDe: number): number | null {
  for (let i = antesDe - 1; i >= 0; i--) {
    const raw = data.periods[i]?.values?.[indiceSerie];
    const valor = raw !== undefined ? Number(raw) : NaN;
    if (!Number.isNaN(valor)) return valor;
  }
  return null;
}

function direccionYCambio(
  actual: number,
  anterior: number | null,
  unidad: 'pp' | 'pb',
): { direccion: 'up' | 'down' | 'neutral'; cambio: string } {
  if (anterior === null) return { direccion: 'neutral', cambio: '' };
  const delta = actual - anterior;
  const direccion = delta > 0 ? 'up' : delta < 0 ? 'down' : 'neutral';
  if (delta === 0) return { direccion, cambio: 'Sin cambio' };
  const flecha = delta > 0 ? '▲' : '▼';
  const magnitud = unidad === 'pb' ? Math.round(Math.abs(delta)) : Math.abs(delta).toFixed(2);
  return { direccion, cambio: `${flecha} ${delta > 0 ? '+' : '-'}${magnitud}${unidad}` };
}

/** Ubica una serie por fragmento de nombre, toma su último valor válido y arma dirección/cambio contra el periodo anterior. */
function leerSerie(data: BcrpSeries, fragmentoNombre: string, unidad: 'pp' | 'pb') {
  const indiceSerie = indiceDeSerie(data, fragmentoNombre);
  if (indiceSerie === -1) return null;
  const ultimo = ultimoValor(data, indiceSerie);
  if (!ultimo) return null;
  const anterior = penultimoValor(data, indiceSerie, ultimo.indicePeriodo);
  return { valor: ultimo.valor, ...direccionYCambio(ultimo.valor, anterior, unidad) };
}

export async function GET(request: NextRequest) {
  // Sin el guard explícito, si CRON_SECRET no está configurada la
  // comparación se hace contra la cadena "Bearer undefined", que cualquiera
  // puede enviar: el endpoint quedaría abierto justo cuando falta el secreto.
  const secret = process.env.CRON_SECRET;
  if (!secret) {
    console.error('[api/indicadores/sync] CRON_SECRET no está configurada; se rechaza la petición.');
    return NextResponse.json({ error: 'Sincronización no configurada' }, { status: 503 });
  }

  const authHeader = request.headers.get('authorization');
  if (authHeader !== `Bearer ${secret}`) {
    return NextResponse.json({ error: 'No autorizado' }, { status: 401 });
  }

  const sp = GetServiceProvider();
  const handler = new UpsertIndicadorHandler(sp.indicadorRepository);
  const resultados: Record<string, string> = {};

  async function upsert(command: UpsertIndicadorCommand) {
    const result = await handler.Handle(command);
    resultados[command.simbolo] = result.isSuccess ? 'ok' : `error: ${result.error}`;
  }

  // Tipo de cambio PEN/USD — valor en vivo, más actualizado que el promedio
  // mensual que publica BCRP.
  try {
    const resp = await fetch('https://open.er-api.com/v6/latest/USD');
    const data = await resp.json();
    const pen = data?.rates?.PEN;

    if (typeof pen === 'number') {
      await upsert({
        simbolo: 'PEN/USD',
        etiqueta: 'Tipo de Cambio',
        valor: `S/ ${pen.toFixed(3)}`,
        cambio: '',
        direccion: 'neutral',
        fuente: 'api',
        visibleEnTicker: true,
        visibleEnDashboard: true,
        orden: 0,
      });
    } else {
      resultados['PEN/USD'] = 'error: respuesta sin campo rates.PEN';
    }
  } catch (error) {
    resultados['PEN/USD'] = `error: ${error instanceof Error ? error.message : String(error)}`;
  }

  // Series mensuales del BCRP (misma frecuencia, se piden en una sola llamada):
  // tasa de referencia, inflación IPC interanual, desempleo Lima, riesgo país.
  try {
    const data = await fetchBcrp('PD04722MM-PN01273PM-PN38063GM-PN01129XM');

    if (data) {
      const tasaRef = leerSerie(data, 'Tasa de Referencia de la Política Monetaria', 'pp');
      if (tasaRef) {
        await upsert({
          simbolo: 'BCRP-TASA-REF',
          etiqueta: 'Tasa de Interés de Referencia',
          valor: `${tasaRef.valor.toFixed(2)}%`,
          cambio: tasaRef.cambio,
          direccion: tasaRef.direccion,
          fuente: 'api',
          visibleEnTicker: true,
          visibleEnDashboard: true,
          orden: 1,
        });
      } else {
        resultados['BCRP-TASA-REF'] = 'error: serie no encontrada o sin datos válidos';
      }

      const ipc = leerSerie(data, 'var% 12 meses) - IPC', 'pp');
      if (ipc) {
        await upsert({
          simbolo: 'IPC-INFLACION',
          etiqueta: 'Inflación (IPC)',
          valor: `${ipc.valor.toFixed(2)}%`,
          cambio: ipc.cambio,
          direccion: ipc.direccion,
          fuente: 'api',
          visibleEnTicker: true,
          visibleEnDashboard: true,
          orden: 2,
        });
      } else {
        resultados['IPC-INFLACION'] = 'error: serie no encontrada o sin datos válidos';
      }

      const desempleo = leerSerie(data, 'Tasa de Desempleo', 'pp');
      if (desempleo) {
        await upsert({
          simbolo: 'DESEMPLEO-LIMA',
          etiqueta: 'Desempleo (Lima)',
          valor: `${desempleo.valor.toFixed(1)}%`,
          cambio: desempleo.cambio,
          direccion: desempleo.direccion,
          fuente: 'api',
          visibleEnTicker: true,
          visibleEnDashboard: true,
          orden: 4,
        });
      } else {
        resultados['DESEMPLEO-LIMA'] = 'error: serie no encontrada o sin datos válidos';
      }

      const riesgoPais = leerSerie(data, 'EMBIG) - Perú', 'pb');
      if (riesgoPais) {
        await upsert({
          simbolo: 'RIESGO-PAIS',
          etiqueta: 'Riesgo País (EMBI)',
          valor: `${Math.round(riesgoPais.valor)} pb`,
          cambio: riesgoPais.cambio,
          direccion: riesgoPais.direccion,
          fuente: 'api',
          visibleEnTicker: true,
          visibleEnDashboard: true,
          orden: 5,
        });
      } else {
        resultados['RIESGO-PAIS'] = 'error: serie no encontrada o sin datos válidos';
      }
    } else {
      resultados['BCRP-mensuales'] = 'error: respuesta no OK de BCRP';
    }
  } catch (error) {
    const msg = `error: ${error instanceof Error ? error.message : String(error)}`;
    resultados['BCRP-TASA-REF'] ??= msg;
    resultados['IPC-INFLACION'] ??= msg;
    resultados['DESEMPLEO-LIMA'] ??= msg;
    resultados['RIESGO-PAIS'] ??= msg;
  }

  // PBI trimestral — frecuencia distinta (BCRP solo permite mezclar series de
  // la misma frecuencia en una consulta), va en llamada aparte.
  try {
    const data = await fetchBcrp('PN02526AQ');
    const pbi = data ? leerSerie(data, 'PBI', 'pp') : null;

    if (pbi) {
      await upsert({
        simbolo: 'PBI-PERU',
        etiqueta: 'PBI Perú',
        valor: `${pbi.valor > 0 ? '+' : ''}${pbi.valor.toFixed(1)}%`,
        cambio: pbi.cambio,
        direccion: pbi.direccion,
        fuente: 'api',
        visibleEnTicker: true,
        visibleEnDashboard: true,
        orden: 3,
      });
    } else {
      resultados['PBI-PERU'] = 'error: serie no encontrada o sin datos válidos';
    }
  } catch (error) {
    resultados['PBI-PERU'] = `error: ${error instanceof Error ? error.message : String(error)}`;
  }

  // Sin esto el cron actualizaba la base pero el ticker y la home seguían
  // sirviendo la copia cacheada: los datos nuevos no llegaban a nadie.
  revalidateTag(CacheTags.indicadores, 'max');

  return NextResponse.json({ sincronizado: new Date().toISOString(), resultados });
}

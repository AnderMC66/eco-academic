import { revalidateTag } from 'next/cache';
import { CacheTags } from '@/lib/cache-tags';
import { GetServiceProvider } from '@/infrastructure/DependencyInjection';
import { UpsertIndicadorHandler, type UpsertIndicadorCommand } from '@/application/indicadores';
import {
  fetchSerieBcrp,
  indiceDeSerie,
  ultimoValor,
  valorAnterior,
  type BcrpApiResponse,
} from '@/lib/bcrp/client';

/**
 * Sincroniza los indicadores con `fuente: 'api'` desde el BCRP y el tipo de
 * cambio en vivo. NUNCA toca filas `fuente: 'manual'`.
 */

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

function leerSerie(data: BcrpApiResponse, fragmentoNombre: string, unidad: 'pp' | 'pb') {
  const indiceSerie = indiceDeSerie(data, fragmentoNombre);
  if (indiceSerie === -1) return null;
  const ultimo = ultimoValor(data, indiceSerie);
  if (!ultimo) return null;
  const anterior = valorAnterior(data, indiceSerie, ultimo.indicePeriodo);
  return { valor: ultimo.valor, ...direccionYCambio(ultimo.valor, anterior, unidad) };
}

async function fetchBcrp(codigos: string): Promise<BcrpApiResponse | null> {
  try {
    return await fetchSerieBcrp(codigos);
  } catch {
    return null;
  }
}

export async function sincronizarIndicadores(): Promise<{
  sincronizado: string;
  resultados: Record<string, string>;
}> {
  const sp = GetServiceProvider();
  const handler = new UpsertIndicadorHandler(sp.indicadorRepository);
  const resultados: Record<string, string> = {};

  async function upsert(command: UpsertIndicadorCommand) {
    const result = await handler.Handle(command);
    resultados[command.simbolo] = result.isSuccess ? 'ok' : `error: ${result.error}`;
  }

  // Tipo de cambio PEN/USD en vivo.
  try {
    const resp = await fetch('https://open.er-api.com/v6/latest/USD', {
      signal: AbortSignal.timeout(8000),
    });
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

  // Series mensuales del BCRP (misma frecuencia, una sola llamada).
  try {
    const data = await fetchBcrp('PD04722MM-PN01273PM-PN38063GM-PN01129XM');

    if (data) {
      const seriesMensuales: {
        fragmento: string;
        unidad: 'pp' | 'pb';
        simbolo: string;
        etiqueta: string;
        orden: number;
        formato: (v: number) => string;
      }[] = [
        {
          fragmento: 'Tasa de Referencia de la Política Monetaria',
          unidad: 'pp',
          simbolo: 'BCRP-TASA-REF',
          etiqueta: 'Tasa de Interés de Referencia',
          orden: 1,
          formato: (v) => `${v.toFixed(2)}%`,
        },
        {
          fragmento: 'var% 12 meses) - IPC',
          unidad: 'pp',
          simbolo: 'IPC-INFLACION',
          etiqueta: 'Inflación (IPC)',
          orden: 2,
          formato: (v) => `${v.toFixed(2)}%`,
        },
        {
          fragmento: 'Tasa de Desempleo',
          unidad: 'pp',
          simbolo: 'DESEMPLEO-LIMA',
          etiqueta: 'Desempleo (Lima)',
          orden: 4,
          formato: (v) => `${v.toFixed(1)}%`,
        },
        {
          fragmento: 'EMBIG) - Perú',
          unidad: 'pb',
          simbolo: 'RIESGO-PAIS',
          etiqueta: 'Riesgo País (EMBI)',
          orden: 5,
          formato: (v) => `${Math.round(v)} pb`,
        },
      ];

      for (const s of seriesMensuales) {
        const lectura = leerSerie(data, s.fragmento, s.unidad);
        if (lectura) {
          await upsert({
            simbolo: s.simbolo,
            etiqueta: s.etiqueta,
            valor: s.formato(lectura.valor),
            cambio: lectura.cambio,
            direccion: lectura.direccion,
            fuente: 'api',
            visibleEnTicker: true,
            visibleEnDashboard: true,
            orden: s.orden,
          });
        } else {
          resultados[s.simbolo] = 'error: serie no encontrada o sin datos válidos';
        }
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

  // PBI trimestral (frecuencia distinta, llamada aparte).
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

  revalidateTag(CacheTags.indicadores, 'max');

  return { sincronizado: new Date().toISOString(), resultados };
}

import { cacheLife, cacheTag } from 'next/cache';
import { fetchSerieBcrp, indiceDeSerie } from '@/lib/bcrp/client';
import { CacheTags } from './cache-tags';

/**
 * Serie macro trimestral del Perú para el gráfico de la portada.
 *
 * Antes esto era un array hardcodeado que terminaba en Q4 2024 y se
 * presentaba bajo una insignia "BCRP DATA". El ticker de la misma pantalla
 * mostraba las cifras reales del cron: la portada decía PBI +3.9% e inflación
 * bajando a 2.4% mientras el ticker decía +2.6% y 4.44%. Dos números distintos
 * para el mismo indicador, en la misma vista.
 *
 * Se comparte el tag de caché con `indicadores`, así el cron diario
 * (`/api/indicadores/sync`) refresca de paso este gráfico.
 */

// PBI por tipo de gasto, variación % real anualizada, trimestral.
const SERIE_PBI_TRIMESTRAL = 'PN02526AQ';
// IPC Lima Metropolitana, variación % 12 meses, mensual.
const SERIE_IPC_INTERANUAL = 'PN01273PM';

const TRIMESTRES_EN_GRAFICO = 8;

export interface PuntoTrimestral {
  /** Etiqueta corta para el eje: "T2 26". */
  q: string;
  /** Crecimiento real del PBI, % anualizado. */
  pbi: number;
  /** Inflación interanual al cierre del trimestre, %. `null` si aún no se publica. */
  inf: number | null;
}

export interface MacroTrimestral {
  puntos: PuntoTrimestral[];
  /** Último trimestre con PBI publicado. */
  ultimo: PuntoTrimestral | null;
}

const MES_A_NUMERO: Record<string, number> = {
  Ene: 1, Feb: 2, Mar: 3, Abr: 4, May: 5, Jun: 6,
  Jul: 7, Ago: 8, Sep: 9, Oct: 10, Nov: 11, Dic: 12,
};

/** "T2.26" -> { trimestre: 2, anio: 2026 }. El BCRP usa año de 2 dígitos aquí. */
function parseTrimestre(nombre: string): { trimestre: number; anio: number } | null {
  const match = /^T([1-4])\.(\d{2}|\d{4})$/.exec(nombre.trim());
  if (!match) return null;
  const anioRaw = Number(match[2]);
  return { trimestre: Number(match[1]), anio: anioRaw < 100 ? 2000 + anioRaw : anioRaw };
}

/** "Ago.2026" -> { mes: 8, anio: 2026 }. */
function parseMes(nombre: string): { mes: number; anio: number } | null {
  const [mesTxt, anioTxt] = nombre.trim().split('.');
  const mes = MES_A_NUMERO[mesTxt];
  if (!mes || !anioTxt) return null;
  return { mes, anio: Number(anioTxt) };
}

function aNumero(raw: string | undefined): number | null {
  if (raw === undefined) return null;
  const n = Number(raw);
  return Number.isNaN(n) ? null : n;
}

export async function getMacroTrimestralPeru(): Promise<MacroTrimestral> {
  'use cache';
  cacheTag(CacheTags.indicadores);
  cacheLife('hours');

  try {
    // Frecuencias distintas: el BCRP no permite mezclarlas en una consulta.
    const [dataPbi, dataIpc] = await Promise.all([
      fetchSerieBcrp(SERIE_PBI_TRIMESTRAL),
      fetchSerieBcrp(SERIE_IPC_INTERANUAL),
    ]);

    const idxPbi = indiceDeSerie(dataPbi, 'PBI');
    const idxIpc = indiceDeSerie(dataIpc, 'IPC');
    if (idxPbi === -1 || idxIpc === -1) return { puntos: [], ultimo: null };

    // Inflación interanual indexada por (año, mes) para alinearla al cierre
    // de cada trimestre.
    const ipcPorMes = new Map<string, number>();
    for (const periodo of dataIpc.periods) {
      const fecha = parseMes(periodo.name);
      const valor = aNumero(periodo.values?.[idxIpc]);
      if (fecha && valor !== null) ipcPorMes.set(`${fecha.anio}-${fecha.mes}`, valor);
    }

    const puntos: PuntoTrimestral[] = [];
    for (const periodo of dataPbi.periods) {
      const fecha = parseTrimestre(periodo.name);
      const pbi = aNumero(periodo.values?.[idxPbi]);
      if (!fecha || pbi === null) continue;

      // La inflación del trimestre es la interanual del mes de cierre (T1→Mar,
      // T2→Jun, T3→Sep, T4→Dic); si ese mes aún no se publicó, queda en null y
      // la línea simplemente no llega hasta ahí.
      const mesCierre = fecha.trimestre * 3;
      puntos.push({
        q: `T${fecha.trimestre} ${String(fecha.anio).slice(-2)}`,
        pbi,
        inf: ipcPorMes.get(`${fecha.anio}-${mesCierre}`) ?? null,
      });
    }

    const ultimos = puntos.slice(-TRIMESTRES_EN_GRAFICO);
    return { puntos: ultimos, ultimo: ultimos[ultimos.length - 1] ?? null };
  } catch (error) {
    // Un BCRP caído no debe tumbar la portada: se devuelve vacío y la home
    // renderiza sin el gráfico en vez de fallar el prerender entero.
    console.error('[macro-peru] No se pudo cargar la serie trimestral del BCRP:', error);
    return { puntos: [], ultimo: null };
  }
}

// Series de IPC Lima Metropolitana por rubro, para el mapa de inflación
// desigual. El transporte HTTP y el saneado del JSON viven en
// `@/lib/bcrp/client` (compartidos con el cron de indicadores).
import { fetchSerieBcrp } from '@/lib/bcrp/client';
import type { RubroKey, SeriesBcrpResult } from './series';

export {
  inflacionAcumulada,
  inflacionInteranual,
  toIndiceAcumulado,
  type RubroKey,
  type SerieMensual,
  type SeriesBcrpResult,
} from './series';

// Códigos de series IPC Lima Metropolitana (variación % mensual), verificados contra la API real.
export const BCRP_SERIES = {
  general: 'PN01271PM',
  alimentosBebidas: 'PN01313PM',
  sinAlimentosBebidas: 'PN01314PM',
  alquileres: 'PN01305PM',
  transportes: 'PN01310PM',
} as const satisfies Record<RubroKey, string>;

const MESES: Record<string, string> = {
  Ene: '01', Feb: '02', Mar: '03', Abr: '04', May: '05', Jun: '06',
  Jul: '07', Ago: '08', Sep: '09', Oct: '10', Nov: '11', Dic: '12',
};

function parsePeriodo(nombre: string): string {
  const [mes, anio] = nombre.split('.');
  return `${anio}-${MESES[mes] ?? '01'}`;
}

/**
 * Trae las series de IPC por rubro desde la API del BCRP para un rango de fechas.
 * fechaIni/fechaFin en formato "YYYY-M" (ej. "2023-1").
 *
 * IMPORTANTE: se pide UN código por request (en vez de los 5 juntos en una sola
 * llamada). La API del BCRP no respeta el orden de los códigos pedidos cuando se
 * consultan varios a la vez (reordena la respuesta por su propio criterio interno),
 * lo que rompía el mapeo posicional código->serie. Pedir de a uno evita esa
 * ambigüedad por completo.
 */
export async function fetchSeriesIPC(
  fechaIni: string,
  fechaFin: string,
): Promise<SeriesBcrpResult[]> {
  const rubros = Object.keys(BCRP_SERIES) as RubroKey[];

  const resultados = await Promise.all(
    rubros.map(async (rubro, idx) => {
      // Pequeño escalonamiento entre requests: el WAF del BCRP bloquea ráfagas
      // simultáneas con más frecuencia que requests levemente espaciados.
      await new Promise((r) => setTimeout(r, idx * 150));
      const codigo = BCRP_SERIES[rubro];
      const data = await fetchSerieBcrp(codigo, { desde: fechaIni, hasta: fechaFin });

      return {
        rubro,
        codigo,
        nombre: data.config.series[0]?.name ?? rubro,
        datos: data.periods.map((p) => ({
          periodo: parsePeriodo(p.name),
          varPorcentual: parseFloat(p.values[0]) || 0,
        })),
      };
    }),
  );

  return resultados;
}

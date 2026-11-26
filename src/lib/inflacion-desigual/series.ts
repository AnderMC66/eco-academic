/** Tipos y funciones puras sobre series mensuales de IPC (sin dependencias de Node). */

export type RubroKey =
  | 'general'
  | 'alimentosBebidas'
  | 'sinAlimentosBebidas'
  | 'alquileres'
  | 'transportes';

export interface SerieMensual {
  periodo: string; // "YYYY-MM"
  varPorcentual: number;
}

export interface SeriesBcrpResult {
  rubro: RubroKey;
  codigo: string;
  nombre: string;
  datos: SerieMensual[];
}

/** Compone el índice acumulado (base 100 al primer periodo) a partir de variaciones % mensuales. */
export function toIndiceAcumulado(datos: SerieMensual[]): { periodo: string; indice: number }[] {
  let indice = 100;
  return datos.map((d) => {
    indice = indice * (1 + d.varPorcentual / 100);
    return { periodo: d.periodo, indice };
  });
}

/** Inflación acumulada % entre el primer y último periodo de una serie de variaciones mensuales. */
export function inflacionAcumulada(datos: SerieMensual[]): number {
  const factor = datos.reduce((acc, d) => acc * (1 + d.varPorcentual / 100), 1);
  return (factor - 1) * 100;
}

/** Inflación interanual (12 meses) a partir de las últimas variaciones mensuales disponibles. */
export function inflacionInteranual(datos: SerieMensual[]): number {
  const ultimos12 = datos.slice(-12);
  return inflacionAcumulada(ultimos12);
}

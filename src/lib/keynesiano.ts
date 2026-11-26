/**
 * Modelo keynesiano simple de multiplicador fiscal y de inversión en economía cerrada.
 * k = 1 / (1 - PMC * (1 - t))
 */

export interface KeynesianoParams {
  pmc: number; // Propensión marginal a consumir (0 - 0.95)
  t: number; // Tasa impositiva marginal (0 - 0.6)
  deltaG: number; // Impulso fiscal (millones S/)
  deltaI: number; // Impulso inversión privada (millones S/)
  pibBase: number; // PIB inicial de referencia
}

export interface RondaGasto {
  ronda: number;
  gastoRonda: number;
  acumulado: number;
}

export interface KeynesianoResultado {
  multiplicador: number;
  impulsoInicial: number;
  impactoTotal: number;
  pibFinal: number;
  variacionPct: number;
  recaudacionInducida: number;
  rondas: RondaGasto[];
}

export function simularMultiplicador(params: KeynesianoParams, numRondas = 8): KeynesianoResultado {
  const pmc = Math.min(0.95, Math.max(0, params.pmc));
  const t = Math.min(0.8, Math.max(0, params.t));
  const filtroGasto = pmc * (1 - t);
  const multiplicador = 1 / (1 - filtroGasto);
  const impulsoInicial = params.deltaG + params.deltaI;
  const impactoTotal = impulsoInicial * multiplicador;
  const pibFinal = params.pibBase + impactoTotal;
  const variacionPct = params.pibBase > 0 ? (impactoTotal / params.pibBase) * 100 : 0;
  const recaudacionInducida = impactoTotal * t;

  const rondas: RondaGasto[] = [];
  let gastoActual = impulsoInicial;
  let acumulado = 0;

  for (let r = 1; r <= numRondas; r++) {
    acumulado += gastoActual;
    rondas.push({ ronda: r, gastoRonda: gastoActual, acumulado });
    gastoActual = gastoActual * filtroGasto;
  }

  return {
    multiplicador,
    impulsoInicial,
    impactoTotal,
    pibFinal,
    variacionPct,
    recaudacionInducida,
    rondas,
  };
}

/**
 * Matemática financiera pura, sin React.
 *
 * Estaba embebida dentro de `components/tools/Calculadoras.tsx`, un
 * Client Component, así que no había forma razonable de ponerla bajo test: la
 * única suite del proyecto era Playwright y solo comprobaba que las páginas
 * devolvieran 200. En un sitio educativo la corrección de estas fórmulas es
 * justamente lo que hay que proteger de una regresión.
 *
 * Ver `tests/unit/finanzas.test.ts`.
 */

/** Valor Actual Neto. El flujo del índice 0 es el periodo 0 y no se descuenta. */
export function van(flujos: number[], tasa: number): number {
  return flujos.reduce((acc, fc, t) => acc + fc / Math.pow(1 + tasa, t), 0);
}

/**
 * Cuenta los cambios de signo de la serie de flujos.
 *
 * Con más de uno la TIR puede tener varias raíces y la regla
 * "TIR > tasa de descuento ⇒ crea valor" deja de ser válida. Los ceros se
 * ignoran: un periodo sin flujo no invierte el signo de la serie.
 */
export function cambiosDeSigno(flujos: number[]): number {
  let cambios = 0;
  let signoPrevio = 0;

  for (const fc of flujos) {
    const signo = Math.sign(fc);
    if (signo === 0) continue;
    if (signoPrevio !== 0 && signo !== signoPrevio) cambios++;
    signoPrevio = signo;
  }

  return cambios;
}

/**
 * Tasa Interna de Retorno por bisección en [-99.99%, 1000%].
 *
 * Devuelve null cuando el VAN no cambia de signo en ese intervalo: o no existe
 * TIR (todos los flujos del mismo signo) o cae fuera del rango, y en ambos
 * casos inventar un número sería peor que admitir que no se puede.
 */
export function tir(flujos: number[]): number | null {
  let lo = -0.9999;
  let hi = 10;
  let fLo = van(flujos, lo);
  const fHi = van(flujos, hi);

  if (fLo * fHi > 0) return null;

  for (let k = 0; k < 200; k++) {
    const mid = (lo + hi) / 2;
    const fMid = van(flujos, mid);
    if (Math.abs(fMid) < 1e-9) return mid;

    if (fLo * fMid < 0) {
      hi = mid;
    } else {
      lo = mid;
      fLo = fMid;
    }
  }

  return (lo + hi) / 2;
}

export interface WaccEntrada {
  /** Valor de mercado del patrimonio. */
  equity: number;
  /** Valor de mercado de la deuda. */
  deuda: number;
  /** Costo del patrimonio, en tanto por uno (0.14 = 14%). */
  costeEquity: number;
  /** Costo de la deuda antes de impuestos, en tanto por uno. */
  costeDeuda: number;
  /** Tasa impositiva, en tanto por uno. */
  impuesto: number;
}

export interface WaccResultado {
  wacc: number;
  pesoEquity: number;
  pesoDeuda: number;
  rdDespuesImpuestos: number;
  /** Cuánto baja el WACC por poder deducir los intereses, en tanto por uno. */
  escudoFiscal: number;
  /** Valor total de la empresa, E + D. */
  V: number;
}

/**
 * Costo promedio ponderado de capital:
 *
 *     WACC = (E/V)·Re + (D/V)·Rd·(1 − Tc),  con V = E + D
 *
 * Devuelve null si la empresa no tiene valor (E + D = 0): los pesos serían
 * una división por cero.
 */
export function wacc(entrada: WaccEntrada): WaccResultado | null {
  const { equity, deuda, costeEquity, costeDeuda, impuesto } = entrada;
  const V = equity + deuda;
  if (V <= 0) return null;

  const pesoEquity = equity / V;
  const pesoDeuda = deuda / V;
  const rdDespuesImpuestos = costeDeuda * (1 - impuesto);

  return {
    wacc: pesoEquity * costeEquity + pesoDeuda * rdDespuesImpuestos,
    pesoEquity,
    pesoDeuda,
    rdDespuesImpuestos,
    escudoFiscal: pesoDeuda * costeDeuda * impuesto,
    V,
  };
}

export interface InteresEntrada {
  capital: number;
  /** Tasa por periodo, en tanto por uno. */
  tasa: number;
  periodos: number;
  /** Aporte constante al final de cada periodo (renta vencida). */
  aporte: number;
}

export interface InteresResultado {
  monto: number;
  /** Valor futuro del capital inicial solo. */
  capitalFinal: number;
  /** Valor futuro de la serie de aportes. */
  aportes: number;
  interes: number;
  totalInvertido: number;
  /** Factor de capitalización (1+i)^n. */
  factor: number;
}

/**
 * Capital inicial capitalizado más una renta vencida de aportes constantes.
 * Con tasa 0 la fórmula del valor futuro de la anualidad se indetermina
 * (división por i), así que ese caso se resuelve como suma simple.
 */
export function interesCompuesto(entrada: InteresEntrada): InteresResultado {
  const { capital, tasa, periodos, aporte } = entrada;

  const factor = Math.pow(1 + tasa, periodos);
  const capitalFinal = capital * factor;
  const aportes = tasa === 0 ? aporte * periodos : aporte * ((factor - 1) / tasa);
  const monto = capitalFinal + aportes;
  const totalInvertido = capital + aporte * periodos;

  return {
    monto,
    capitalFinal,
    aportes,
    interes: monto - totalInvertido,
    totalInvertido,
    factor,
  };
}

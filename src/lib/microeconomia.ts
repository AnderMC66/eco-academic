/**
 * Modelos microeconómicos puros para el simulador de oferta y demanda y la
 * calculadora de elasticidad-precio por arco. Separados de React para poder
 * probarlos de forma unitaria sin DOM.
 */

export interface OfertaDemandaParams {
  a: number; // demanda: precio máximo (intercepto)
  b: number; // demanda: pendiente
  c: number; // oferta: precio mínimo (intercepto)
  d: number; // oferta: pendiente
  t: number; // impuesto por unidad al productor
}

export interface OfertaDemandaResultado extends OfertaDemandaParams {
  q0: number;
  p0: number;
  q: number;
  pc: number;
  pp: number;
  cs: number;
  ps: number;
  tax: number;
  dwl: number;
}

/**
 * Resuelve equilibrio competitivo, excedentes, recaudación y pérdida de peso
 * muerto en el modelo lineal P_d = a − b·Q y P_s = c + t + d·Q.
 */
export function resolverMercado(p: OfertaDemandaParams): OfertaDemandaResultado {
  const { a, b, c, d, t } = p;
  const q0 = Math.max(0, (a - c) / (b + d));
  const p0 = a - b * q0;
  const q = Math.max(0, (a - c - t) / (b + d));
  const pc = a - b * q;
  const pp = pc - t;
  const cs = 0.5 * (a - pc) * q;
  const ps = 0.5 * Math.max(0, pp - c) * q;
  const tax = t * q;
  const dwl = 0.5 * t * Math.max(0, q0 - q);
  return { q0, p0, q, pc, pp, cs, ps, tax, dwl, ...p };
}

export interface ElasticidadResultado {
  e: number;
  clase: string;
  interp: string;
  color: string;
}

/**
 * Elasticidad-precio de la demanda por el método del punto medio (arco):
 * |ΔQ / promedio(Q)| / |ΔP / promedio(P)|.
 */
export function elasticidadArco(
  q1: number,
  q2: number,
  p1: number,
  p2: number,
): ElasticidadResultado | null {
  if ([q1, q2, p1, p2].some((n) => Number.isNaN(n)) || q1 + q2 === 0 || p1 + p2 === 0 || p2 - p1 === 0) {
    return null;
  }

  const dQ = (q2 - q1) / ((q1 + q2) / 2);
  const dP = (p2 - p1) / ((p1 + p2) / 2);
  const e = Math.abs(dQ / dP);

  if (e > 1.0001) {
    return {
      e,
      clase: 'Demanda ELÁSTICA (E > 1)',
      interp: 'La cantidad responde más que proporcionalmente al precio. Bajar el precio aumentaría el ingreso total.',
      color: 'var(--brand)',
    };
  }
  if (e < 0.9999) {
    return {
      e,
      clase: 'Demanda INELÁSTICA (E < 1)',
      interp:
        'La cantidad responde poco al precio. Subir el precio aumentaría el ingreso total (típico de bienes de primera necesidad).',
      color: 'var(--data-down)',
    };
  }
  return {
    e,
    clase: 'Elasticidad UNITARIA (E = 1)',
    interp: 'El cambio porcentual en cantidad iguala al del precio. El ingreso total no cambia.',
    color: 'var(--accent)',
  };
}

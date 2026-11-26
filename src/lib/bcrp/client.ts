// Cliente único para la API pública del BCRP (Banco Central de Reserva del Perú).
// Docs: https://estadisticas.bcrp.gob.pe/estadisticas/series/ayuda/api
// Sin autenticación. Máx. 10 códigos por request, y todos de la misma frecuencia.
//
// Antes existían dos implementaciones separadas de esto — una en
// `lib/inflacion-desigual/bcrp.ts` y otra dentro de `api/indicadores/sync` —
// que resolvían el mismo problema con distinto grado de robustez. Esta es la
// versión buena de las dos, y ambas la consumen ahora.
//
// NOTA: se usa el módulo `https` de Node en vez del `fetch` global. El fetch
// instrumentado de Next.js (data cache) devolvía de forma intermitente
// respuestas corruptas/truncadas para este dominio concreto en desarrollo; con
// `https.get` directo el problema no se reproduce.
import https from 'node:https';

const BCRP_BASE = 'https://estadisticas.bcrp.gob.pe/estadisticas/series/api';

export interface BcrpApiResponse {
  config: {
    title?: string;
    series: { name: string; dec?: string }[];
  };
  periods: {
    name: string; // "Ene.2024", "T1.2024", "2024"…
    values: string[];
  }[];
}

/**
 * La API del BCRP a veces devuelve, pegado al JSON válido, un warning de PHP
 * o una página HTML (WAF/rate-limit). Se recorta el texto al primer objeto
 * JSON balanceado antes de parsear. Se respetan las comillas para no contar
 * llaves que aparezcan dentro de una cadena.
 */
export function extraerJsonBalanceado(texto: string): string {
  const inicio = texto.indexOf('{');
  if (inicio === -1) throw new Error('La respuesta del BCRP no contiene JSON');

  let profundidad = 0;
  let dentroDeString = false;

  for (let i = inicio; i < texto.length; i++) {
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
      if (profundidad === 0) return texto.slice(inicio, i + 1);
    }
  }

  throw new Error('JSON del BCRP truncado o desbalanceado');
}

function getTexto(url: string): Promise<string> {
  return new Promise((resolve, reject) => {
    https
      .get(
        url,
        {
          headers: {
            'User-Agent':
              'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36',
            Accept: 'application/json,text/plain,*/*',
          },
        },
        (res) => {
          if (res.statusCode && res.statusCode >= 400) {
            res.resume();
            reject(new Error(`BCRP API respondió ${res.statusCode} para ${url}`));
            return;
          }
          const chunks: Buffer[] = [];
          res.on('data', (c) => chunks.push(c));
          res.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')));
          res.on('error', reject);
        },
      )
      .on('error', reject);
  });
}

export interface RangoBcrp {
  desde: string; // "AAAA-M"
  hasta: string;
}

/**
 * Pide una o varias series al BCRP y devuelve el JSON ya saneado.
 * `codigos` va separado por guiones cuando son varias (ej. "PD04722MM-PN01273PM").
 * Reintenta con espera creciente: el WAF del BCRP rechaza ráfagas.
 */
export async function fetchSerieBcrp(
  codigos: string,
  rango?: RangoBcrp,
  intentos = 4,
): Promise<BcrpApiResponse> {
  const sufijo = rango ? `/${rango.desde}/${rango.hasta}` : '';
  const url = `${BCRP_BASE}/${codigos}/json${sufijo}`;

  let ultimoError: unknown;
  for (let i = 0; i < intentos; i++) {
    try {
      return JSON.parse(extraerJsonBalanceado(await getTexto(url)));
    } catch (err) {
      ultimoError = err;
      if (i < intentos - 1) await new Promise((r) => setTimeout(r, 500 * (i + 1)));
    }
  }

  throw ultimoError instanceof Error ? ultimoError : new Error('Fallo desconocido consultando BCRP');
}

/**
 * El BCRP NO respeta el orden de los códigos pedidos en la URL: el orden real
 * de `values` dentro de cada periodo sale de `config.series`. Por eso se
 * localiza el índice por un fragmento único del nombre en vez de asumir la
 * posición.
 */
export function indiceDeSerie(data: BcrpApiResponse, fragmentoNombre: string): number {
  return data.config.series.findIndex((s) => s.name.includes(fragmentoNombre));
}

/** Último periodo con valor numérico válido (el BCRP marca los faltantes como "n.d."). */
export function ultimoValor(
  data: BcrpApiResponse,
  indiceSerie: number,
): { indicePeriodo: number; valor: number } | null {
  for (let i = data.periods.length - 1; i >= 0; i--) {
    const raw = data.periods[i]?.values?.[indiceSerie];
    const valor = raw !== undefined ? Number(raw) : NaN;
    if (!Number.isNaN(valor)) return { indicePeriodo: i, valor };
  }
  return null;
}

export function valorAnterior(
  data: BcrpApiResponse,
  indiceSerie: number,
  antesDe: number,
): number | null {
  for (let i = antesDe - 1; i >= 0; i--) {
    const raw = data.periods[i]?.values?.[indiceSerie];
    const valor = raw !== undefined ? Number(raw) : NaN;
    if (!Number.isNaN(valor)) return valor;
  }
  return null;
}

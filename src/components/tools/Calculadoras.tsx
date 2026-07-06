'use client';

import { useState } from 'react';
import { jStat } from 'jstat';
import { Card, Button, Tag } from '@/components/ui';

// ── Helpers compartidos ─────────────────────────────────────────────────────

const nf = (n: number, d = 2) =>
  n.toLocaleString('es-PE', { minimumFractionDigits: d, maximumFractionDigits: d });

const inputStyle: React.CSSProperties = {
  padding: '8px 12px',
  background: 'var(--surface-input)',
  color: 'var(--text-primary)',
  border: '1px solid var(--border-hairline)',
  borderRadius: 'var(--radius)',
  fontSize: 13,
  width: '100%',
};

const labelStyle: React.CSSProperties = {
  fontSize: 12,
  fontWeight: 600,
  color: 'var(--text-muted)',
  display: 'block',
  marginBottom: 6,
};

const fieldGridStyle: React.CSSProperties = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
  gap: 16,
};

const errorStyle: React.CSSProperties = { color: 'var(--data-down)', fontWeight: 600, fontSize: 13, marginTop: 8 };

const resultBoxStyle: React.CSSProperties = {
  marginTop: 20,
  padding: '16px 20px',
  borderRadius: 'var(--radius)',
  background: 'var(--surface-well)',
  border: '1px solid var(--border-hairline)',
  borderLeft: '3px solid var(--brand)',
};

const headlineStyle: React.CSSProperties = {
  fontFamily: 'var(--font-display)',
  fontSize: 'var(--text-xl)',
  fontWeight: 800,
};

const tableStyle: React.CSSProperties = { width: '100%', marginTop: 12, fontSize: 13, borderCollapse: 'collapse' };
const tdStyle: React.CSSProperties = { padding: '6px 8px', borderBottom: '1px solid var(--border-soft)', textAlign: 'left' };
const interpStyle: React.CSSProperties = { marginTop: 10, color: 'var(--text-muted)', fontSize: 13, lineHeight: 1.6 };
const formulaStyle: React.CSSProperties = {
  fontFamily: 'var(--font-mono)',
  fontSize: 12,
  background: 'var(--surface-well)',
  border: '1px dashed var(--border-hairline)',
  padding: '6px 10px',
  borderRadius: 'var(--radius)',
  display: 'inline-block',
  marginTop: 8,
  color: 'var(--text-muted)',
};

function CalcCard({ title, sub, children }: { title: string; sub: string; children: React.ReactNode }) {
  return (
    <Card style={{ marginBottom: 24 }}>
      <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-lg)', marginBottom: 4 }}>{title}</h3>
      <p style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 20 }}>{sub}</p>
      {children}
    </Card>
  );
}

// ── Interés compuesto ────────────────────────────────────────────────────────

interface InteresResultado {
  M: number;
  capital: number;
  aportes: number;
  interes: number;
  totalInvertido: number;
  n: number;
  i: number;
  factor: number;
}

function InteresCompuesto() {
  const [capital, setCapital] = useState('1000');
  const [tasa, setTasa] = useState('5');
  const [n, setN] = useState('10');
  const [aporte, setAporte] = useState('0');
  const [resultado, setResultado] = useState<InteresResultado | null>(null);
  const [error, setError] = useState<string | null>(null);

  function calcular() {
    const C = parseFloat(capital);
    const i = parseFloat(tasa) / 100;
    const nn = parseInt(n, 10);
    const pago = parseFloat(aporte) || 0;

    if ([C, i, nn].some(Number.isNaN) || nn < 0) {
      setError('Revisa los valores ingresados.');
      setResultado(null);
      return;
    }

    const capitalFinal = C * Math.pow(1 + i, nn);
    const aportesFV = i === 0 ? pago * nn : pago * ((Math.pow(1 + i, nn) - 1) / i);
    const M = capitalFinal + aportesFV;
    const interes = M - C - pago * nn;

    setError(null);
    setResultado({
      M,
      capital: capitalFinal,
      aportes: aportesFV,
      interes,
      totalInvertido: C + pago * nn,
      n: nn,
      i,
      factor: Math.pow(1 + i, nn),
    });
  }

  return (
    <CalcCard title="Interés compuesto" sub="Cuánto crece un capital que reinvierte sus intereses cada periodo.">
      <div style={fieldGridStyle}>
        <div>
          <label style={labelStyle}>Capital inicial (C)</label>
          <input style={inputStyle} type="number" step="any" value={capital} onChange={(e) => setCapital(e.target.value)} />
        </div>
        <div>
          <label style={labelStyle}>Tasa por periodo (% i)</label>
          <input style={inputStyle} type="number" step="any" value={tasa} onChange={(e) => setTasa(e.target.value)} />
        </div>
        <div>
          <label style={labelStyle}>Nº de periodos (n)</label>
          <input style={inputStyle} type="number" step="1" min="0" value={n} onChange={(e) => setN(e.target.value)} />
        </div>
        <div>
          <label style={labelStyle}>Aporte por periodo (opcional)</label>
          <input style={inputStyle} type="number" step="any" value={aporte} onChange={(e) => setAporte(e.target.value)} />
        </div>
      </div>
      <span style={formulaStyle}>M = C·(1+i)ⁿ + aportes capitalizados</span>
      <div style={{ marginTop: 16 }}>
        <Button variant="solid" onClick={calcular}>
          Calcular
        </Button>
      </div>
      {error && <p style={errorStyle}>{error}</p>}
      {resultado && (
        <div style={resultBoxStyle}>
          <div style={headlineStyle}>{nf(resultado.M)}</div>
          <table style={tableStyle}>
            <tbody>
              <tr>
                <td style={tdStyle}>Capital final (solo C)</td>
                <td style={tdStyle}>{nf(resultado.capital)}</td>
              </tr>
              <tr>
                <td style={tdStyle}>Valor futuro de los aportes</td>
                <td style={tdStyle}>{nf(resultado.aportes)}</td>
              </tr>
              <tr>
                <td style={tdStyle}>Interés total ganado</td>
                <td style={tdStyle}>{nf(resultado.interes)}</td>
              </tr>
              <tr>
                <td style={tdStyle}>Total invertido</td>
                <td style={tdStyle}>{nf(resultado.totalInvertido)}</td>
              </tr>
            </tbody>
          </table>
          <p style={interpStyle}>
            Tras <strong>{resultado.n}</strong> periodos al <strong>{nf(resultado.i * 100)}%</strong>, el capital se
            multiplica por <strong>{nf(resultado.factor, 3)}</strong>.
          </p>
        </div>
      )}
    </CalcCard>
  );
}

// ── VAN y TIR ────────────────────────────────────────────────────────────────

function parseFlujos(txt: string): number[] {
  return txt
    .split(/\n/)
    .map((l) => l.trim())
    .filter((l) => l !== '')
    .map(Number);
}

function van(flujos: number[], r: number): number {
  return flujos.reduce((acc, fc, t) => acc + fc / Math.pow(1 + r, t), 0);
}

function tir(flujos: number[]): number | null {
  let lo = -0.9999;
  let hi = 10;
  let fLo = van(flujos, lo);
  let fHi = van(flujos, hi);
  if (fLo * fHi > 0) return null;

  for (let k = 0; k < 200; k++) {
    const mid = (lo + hi) / 2;
    const fMid = van(flujos, mid);
    if (Math.abs(fMid) < 1e-7) return mid;
    if (fLo * fMid < 0) {
      hi = mid;
      fHi = fMid;
    } else {
      lo = mid;
      fLo = fMid;
    }
  }
  return (lo + hi) / 2;
}

interface VanTirResultado {
  van0: number;
  t: number | null;
  r: number;
  periodos: number;
}

function VanTir() {
  const [flujosTxt, setFlujosTxt] = useState('-1000\n300\n400\n500\n600');
  const [tasa, setTasa] = useState('10');
  const [resultado, setResultado] = useState<VanTirResultado | null>(null);
  const [error, setError] = useState<string | null>(null);

  function calcular() {
    const flujos = parseFlujos(flujosTxt);
    const r = parseFloat(tasa) / 100;

    if (flujos.length < 2 || flujos.some(Number.isNaN) || Number.isNaN(r)) {
      setError('Ingresa al menos 2 flujos válidos y una tasa.');
      setResultado(null);
      return;
    }

    setError(null);
    setResultado({ van0: van(flujos, r), t: tir(flujos), r, periodos: flujos.length - 1 });
  }

  return (
    <CalcCard
      title="VAN y TIR — evaluación de proyectos"
      sub="Escribe los flujos de caja, uno por línea, empezando por la inversión inicial en el año 0 (normalmente negativa)."
    >
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 200px', gap: 16 }}>
        <div>
          <label style={labelStyle}>Flujos de caja (uno por línea)</label>
          <textarea
            style={{ ...inputStyle, fontFamily: 'var(--font-mono)', minHeight: 100, resize: 'vertical' }}
            value={flujosTxt}
            onChange={(e) => setFlujosTxt(e.target.value)}
          />
        </div>
        <div>
          <label style={labelStyle}>Tasa de descuento (% anual)</label>
          <input style={inputStyle} type="number" step="any" value={tasa} onChange={(e) => setTasa(e.target.value)} />
        </div>
      </div>
      <span style={formulaStyle}>VAN = Σ FCₜ / (1+r)ᵗ · TIR: r tal que VAN = 0</span>
      <div style={{ marginTop: 16 }}>
        <Button variant="solid" onClick={calcular}>
          Calcular VAN y TIR
        </Button>
      </div>
      {error && <p style={errorStyle}>{error}</p>}
      {resultado && (
        <div style={resultBoxStyle}>
          <div style={headlineStyle}>VAN = {nf(resultado.van0)}</div>
          <table style={tableStyle}>
            <tbody>
              <tr>
                <td style={tdStyle}>TIR</td>
                <td style={tdStyle}>{resultado.t === null ? 'no definida (sin cambio de signo)' : `${nf(resultado.t * 100)}%`}</td>
              </tr>
              <tr>
                <td style={tdStyle}>Tasa de descuento</td>
                <td style={tdStyle}>{nf(resultado.r * 100)}%</td>
              </tr>
              <tr>
                <td style={tdStyle}>Nº de periodos</td>
                <td style={tdStyle}>{resultado.periodos}</td>
              </tr>
            </tbody>
          </table>
          <p style={interpStyle}>
            A esta tasa, el proyecto{' '}
            <strong>
              {resultado.van0 > 0 ? 'conviene (VAN > 0)' : resultado.van0 < 0 ? 'no conviene (VAN < 0)' : 'es indiferente (VAN = 0)'}
            </strong>
            .{' '}
            {resultado.t !== null &&
              (resultado.t > resultado.r
                ? `Como la TIR (${nf(resultado.t * 100)}%) supera la tasa de descuento (${nf(resultado.r * 100)}%), el proyecto crea valor.`
                : `Como la TIR (${nf(resultado.t * 100)}%) es menor que la tasa de descuento (${nf(resultado.r * 100)}%), el proyecto destruye valor.`)}
          </p>
        </div>
      )}
    </CalcCard>
  );
}

// ── Prueba de hipótesis para la media (Z / t) ────────────────────────────────

interface HipotesisResultado {
  stat: number;
  se: number;
  df: number;
  p: number;
  alfa: number;
  tipo: 'z' | 't';
  rechaza: boolean;
}

function PruebaHipotesis() {
  const [tipo, setTipo] = useState<'z' | 't'>('z');
  const [media, setMedia] = useState('52');
  const [mu, setMu] = useState('50');
  const [sd, setSd] = useState('6');
  const [n, setN] = useState('36');
  const [cola, setCola] = useState<'two' | 'right' | 'left'>('two');
  const [alfa, setAlfa] = useState('0.05');
  const [resultado, setResultado] = useState<HipotesisResultado | null>(null);
  const [error, setError] = useState<string | null>(null);

  function calcular() {
    const xbar = parseFloat(media);
    const mu0 = parseFloat(mu);
    const s = parseFloat(sd);
    const nn = parseInt(n, 10);
    const a = parseFloat(alfa);

    if ([xbar, mu0, s, nn, a].some(Number.isNaN) || s <= 0 || nn < 2) {
      setError('Revisa los valores (σ/s > 0, n ≥ 2).');
      setResultado(null);
      return;
    }

    const se = s / Math.sqrt(nn);
    const stat = (xbar - mu0) / se;
    const df = nn - 1;
    const cdf = (x: number) => (tipo === 'z' ? jStat.normal.cdf(x, 0, 1) : jStat.studentt.cdf(x, df));

    let p: number;
    if (cola === 'two') p = 2 * (1 - cdf(Math.abs(stat)));
    else if (cola === 'right') p = 1 - cdf(stat);
    else p = cdf(stat);
    p = Math.min(1, Math.max(0, p));

    setError(null);
    setResultado({ stat, se, df, p, alfa: a, tipo, rechaza: p < a });
  }

  return (
    <CalcCard
      title="Prueba de hipótesis para la media"
      sub="Usa Z cuando conoces la desviación poblacional (σ) o la muestra es grande; usa t de Student cuando estimas la desviación con la muestra (s) y n es pequeño."
    >
      <div style={fieldGridStyle}>
        <div>
          <label style={labelStyle}>Estadístico</label>
          <select style={inputStyle} value={tipo} onChange={(e) => setTipo(e.target.value as 'z' | 't')}>
            <option value="z">Z (σ conocida)</option>
            <option value="t">t de Student (s muestral)</option>
          </select>
        </div>
        <div>
          <label style={labelStyle}>Media muestral (x̄)</label>
          <input style={inputStyle} type="number" step="any" value={media} onChange={(e) => setMedia(e.target.value)} />
        </div>
        <div>
          <label style={labelStyle}>Media hipotética (μ₀)</label>
          <input style={inputStyle} type="number" step="any" value={mu} onChange={(e) => setMu(e.target.value)} />
        </div>
        <div>
          <label style={labelStyle}>{tipo === 'z' ? 'Desviación poblacional (σ)' : 'Desviación muestral (s)'}</label>
          <input style={inputStyle} type="number" step="any" min="0" value={sd} onChange={(e) => setSd(e.target.value)} />
        </div>
        <div>
          <label style={labelStyle}>Tamaño muestral (n)</label>
          <input style={inputStyle} type="number" step="1" min="2" value={n} onChange={(e) => setN(e.target.value)} />
        </div>
        <div>
          <label style={labelStyle}>Hipótesis alternativa</label>
          <select style={inputStyle} value={cola} onChange={(e) => setCola(e.target.value as 'two' | 'right' | 'left')}>
            <option value="two">≠ (bilateral)</option>
            <option value="right">&gt; (cola derecha)</option>
            <option value="left">&lt; (cola izquierda)</option>
          </select>
        </div>
        <div>
          <label style={labelStyle}>Nivel α</label>
          <input style={inputStyle} type="number" step="0.01" min="0.001" max="0.5" value={alfa} onChange={(e) => setAlfa(e.target.value)} />
        </div>
      </div>
      <div style={{ marginTop: 16 }}>
        <Button variant="solid" onClick={calcular}>
          Contrastar hipótesis
        </Button>
      </div>
      {error && <p style={errorStyle}>{error}</p>}
      {resultado && (
        <div style={resultBoxStyle}>
          <div style={headlineStyle}>
            {resultado.tipo === 'z' ? 'Z' : 't'} = {nf(resultado.stat, 3)}
          </div>
          <table style={tableStyle}>
            <tbody>
              <tr>
                <td style={tdStyle}>Error estándar</td>
                <td style={tdStyle}>{nf(resultado.se, 4)}</td>
              </tr>
              {resultado.tipo === 't' && (
                <tr>
                  <td style={tdStyle}>Grados de libertad</td>
                  <td style={tdStyle}>{resultado.df}</td>
                </tr>
              )}
              <tr>
                <td style={tdStyle}>Valor-p</td>
                <td style={tdStyle}>{resultado.p < 0.0001 ? '< 0.0001' : nf(resultado.p, 4)}</td>
              </tr>
              <tr>
                <td style={tdStyle}>Nivel α</td>
                <td style={tdStyle}>{nf(resultado.alfa, 3)}</td>
              </tr>
            </tbody>
          </table>
          <Tag color={resultado.rechaza ? '#FF4757' : '#00C47A'}>
            {resultado.rechaza ? '✗ Se rechaza H₀' : '✓ No se rechaza H₀'}
          </Tag>
          <p style={interpStyle}>
            Como el valor-p ({resultado.p < 0.0001 ? '<0.0001' : nf(resultado.p, 4)}){' '}
            {resultado.rechaza ? 'es menor' : 'no es menor'} que α ({nf(resultado.alfa, 3)}),{' '}
            {resultado.rechaza
              ? 'hay evidencia estadística suficiente para afirmar la hipótesis alternativa.'
              : 'no hay evidencia suficiente para rechazar la media hipotética.'}
          </p>
        </div>
      )}
    </CalcCard>
  );
}

// ── ANOVA de una vía ─────────────────────────────────────────────────────────

interface AnovaResultado {
  F: number;
  k: number;
  N: number;
  ssb: number;
  ssw: number;
  dfB: number;
  dfW: number;
  msb: number;
  msw: number;
  p: number;
  alfa: number;
  rechaza: boolean;
}

function Anova() {
  const [datosTxt, setDatosTxt] = useState('23, 25, 21, 24, 22\n30, 28, 27, 31, 29\n19, 22, 20, 18, 21');
  const [alfa, setAlfa] = useState('0.05');
  const [resultado, setResultado] = useState<AnovaResultado | null>(null);
  const [error, setError] = useState<string | null>(null);

  function calcular() {
    const a = parseFloat(alfa);
    const grupos = datosTxt
      .split(/\n/)
      .map((l) =>
        l
          .split(/[,\s]+/)
          .map(Number)
          .filter((v) => !Number.isNaN(v)),
      )
      .filter((g) => g.length > 0);

    if (grupos.length < 2 || grupos.some((g) => g.length < 2) || Number.isNaN(a)) {
      setError('Necesitas al menos 2 grupos con 2+ datos cada uno.');
      setResultado(null);
      return;
    }

    const k = grupos.length;
    const todos = grupos.flat();
    const N = todos.length;
    const granMedia = todos.reduce((x, y) => x + y, 0) / N;

    let ssb = 0;
    let ssw = 0;
    grupos.forEach((g) => {
      const media = g.reduce((x, y) => x + y, 0) / g.length;
      ssb += g.length * Math.pow(media - granMedia, 2);
      g.forEach((v) => (ssw += Math.pow(v - media, 2)));
    });

    const dfB = k - 1;
    const dfW = N - k;
    const msb = ssb / dfB;
    const msw = ssw / dfW;
    const F = msb / msw;
    const p = Math.min(1, Math.max(0, 1 - jStat.centralF.cdf(F, dfB, dfW)));

    setError(null);
    setResultado({ F, k, N, ssb, ssw, dfB, dfW, msb, msw, p, alfa: a, rechaza: p < a });
  }

  return (
    <CalcCard title="ANOVA de una vía" sub="Compara las medias de 3 o más grupos. Escribe cada grupo en una línea, con los datos separados por comas o espacios.">
      <div>
        <label style={labelStyle}>Grupos (uno por línea)</label>
        <textarea
          style={{ ...inputStyle, fontFamily: 'var(--font-mono)', minHeight: 90, resize: 'vertical' }}
          value={datosTxt}
          onChange={(e) => setDatosTxt(e.target.value)}
        />
      </div>
      <div style={{ maxWidth: 200, marginTop: 16 }}>
        <label style={labelStyle}>Nivel α</label>
        <input style={inputStyle} type="number" step="0.01" min="0.001" max="0.5" value={alfa} onChange={(e) => setAlfa(e.target.value)} />
      </div>
      <div style={{ marginTop: 16 }}>
        <Button variant="solid" onClick={calcular}>
          Calcular ANOVA
        </Button>
      </div>
      {error && <p style={errorStyle}>{error}</p>}
      {resultado && (
        <div style={resultBoxStyle}>
          <div style={headlineStyle}>F = {nf(resultado.F, 3)}</div>
          <table style={tableStyle}>
            <thead>
              <tr>
                <th style={tdStyle}>Fuente</th>
                <th style={tdStyle}>SC</th>
                <th style={tdStyle}>gl</th>
                <th style={tdStyle}>MC</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style={tdStyle}>Entre grupos</td>
                <td style={tdStyle}>{nf(resultado.ssb)}</td>
                <td style={tdStyle}>{resultado.dfB}</td>
                <td style={tdStyle}>{nf(resultado.msb)}</td>
              </tr>
              <tr>
                <td style={tdStyle}>Dentro grupos</td>
                <td style={tdStyle}>{nf(resultado.ssw)}</td>
                <td style={tdStyle}>{resultado.dfW}</td>
                <td style={tdStyle}>{nf(resultado.msw)}</td>
              </tr>
              <tr>
                <td style={tdStyle}>Total</td>
                <td style={tdStyle}>{nf(resultado.ssb + resultado.ssw)}</td>
                <td style={tdStyle}>{resultado.N - 1}</td>
                <td style={tdStyle}>—</td>
              </tr>
            </tbody>
          </table>
          <table style={tableStyle}>
            <tbody>
              <tr>
                <td style={tdStyle}>Valor-p</td>
                <td style={tdStyle}>{resultado.p < 0.0001 ? '< 0.0001' : nf(resultado.p, 4)}</td>
              </tr>
              <tr>
                <td style={tdStyle}>Nivel α</td>
                <td style={tdStyle}>{nf(resultado.alfa, 3)}</td>
              </tr>
            </tbody>
          </table>
          <Tag color={resultado.rechaza ? '#FF4757' : '#00C47A'}>
            {resultado.rechaza ? '✗ Se rechaza H₀ (las medias difieren)' : '✓ No se rechaza H₀ (medias sin diferencia significativa)'}
          </Tag>
          <p style={interpStyle}>
            Con <strong>{resultado.k}</strong> grupos y <strong>{resultado.N}</strong> observaciones, el valor-p (
            {resultado.p < 0.0001 ? '<0.0001' : nf(resultado.p, 4)}) {resultado.rechaza ? 'es menor' : 'no es menor'} que α, por lo
            que {resultado.rechaza ? 'al menos una media grupal difiere significativamente de las demás.' : 'no hay evidencia de diferencias entre las medias de los grupos.'}
          </p>
        </div>
      )}
    </CalcCard>
  );
}

// ── Soles históricos (IPC anual fin de periodo, BCRPData PM05197PA) ─────────

const IPC: Record<number, number> = {
  1950: 7.6, 1951: 7.9, 1952: 6.8, 1953: 8.6, 1954: 4.8, 1955: 4.4, 1956: 6.1, 1957: 6.9, 1958: 9.0, 1959: 16.8,
  1960: 2.4, 1961: 8.8, 1962: 4.8, 1963: 8.8, 1964: 11.2, 1965: 14.9, 1966: 7.7, 1967: 20.7, 1968: 9.8, 1969: 5.7,
  1970: 5.6, 1971: 7.7, 1972: 4.3, 1973: 13.8, 1974: 19.1, 1975: 24.0, 1976: 44.7, 1977: 32.4, 1978: 73.7, 1979: 66.7,
  1980: 60.8, 1981: 72.7, 1982: 72.9, 1983: 125.1, 1984: 111.5, 1985: 158.3, 1986: 62.9, 1987: 114.5, 1988: 1722.3, 1989: 2775.0,
  1990: 7649.6, 1991: 139.2, 1992: 56.7, 1993: 39.5, 1994: 15.4, 1995: 10.2, 1996: 11.8, 1997: 6.5, 1998: 6.0, 1999: 3.7,
  2000: 3.7, 2001: -0.1, 2002: 1.5, 2003: 2.5, 2004: 3.5, 2005: 1.5, 2006: 1.1, 2007: 3.9, 2008: 6.7, 2009: 0.2,
  2010: 2.1, 2011: 4.7, 2012: 2.6, 2013: 2.9, 2014: 3.2, 2015: 4.4, 2016: 3.2, 2017: 1.4, 2018: 2.2, 2019: 1.9,
  2020: 2.0, 2021: 6.4, 2022: 8.5, 2023: 3.2, 2024: 2.0, 2025: 1.5,
};
const SH_FIN = 2025;
const SH_ANIOS = Array.from({ length: SH_FIN - 1950 + 1 }, (_, i) => 1950 + i);

function shMoneda(a: number) {
  return a <= 1984 ? 'Soles de oro (S/o)' : a <= 1990 ? 'Intis (I/.)' : 'Soles (S/)';
}
function shFactorMoneda(a: number) {
  return a <= 1984 ? 1e9 : a <= 1990 ? 1e6 : 1;
}

interface SolesResultado {
  headline: string;
  acumTexto: string;
  factorTexto: string;
  nota: string;
}

function SolesHistoricos() {
  const [monto, setMonto] = useState('100');
  const [anio, setAnio] = useState('1990');
  const [resultado, setResultado] = useState<SolesResultado | null>(null);

  const anioNum = parseInt(anio, 10);

  function fmt(n: number): string {
    return n >= 0.01
      ? n.toLocaleString('es-PE', { maximumFractionDigits: 2 })
      : n.toExponential(2).replace('e', ' × 10^');
  }

  function calcular() {
    const montoNum = parseFloat(monto) || 0;
    let indice = 1;
    for (let t = anioNum + 1; t <= SH_FIN; t++) indice *= 1 + IPC[t] / 100;
    const hoy = (montoNum / shFactorMoneda(anioNum)) * indice;

    const acumTexto =
      indice - 1 < 100
        ? `${((indice - 1) * 100).toLocaleString('es-PE', { maximumFractionDigits: 1 })} %`
        : `×${fmt(indice)} (¡${((indice - 1) * 100).toExponential(1).replace('e+', ' × 10^')} %!)`;

    const nota =
      anioNum <= 1990
        ? 'Nota: incluye la conversión de signo monetario. La hiperinflación de 1988–1990 pulverizó el valor del inti: por eso montos enormes de esa época valen centavos hoy.'
        : `Cálculo con inflación acumulada del IPC entre fin de ${anioNum} y fin de ${SH_FIN}.`;

    setResultado({
      headline: `${montoNum.toLocaleString('es-PE')} ${shMoneda(anioNum).toLowerCase()} de ${anioNum} ≈ S/ ${fmt(hoy)} de hoy`,
      acumTexto,
      factorTexto: `×${fmt(indice)}`,
      nota,
    });
  }

  return (
    <CalcCard
      title="Conversor histórico: ¿cuánto vale ese dinero hoy?"
      sub="Ajusta un monto del pasado por la inflación acumulada del Perú (serie oficial del IPC, BCRP). Maneja los tres signos monetarios: sol de oro (hasta 1984), inti (1985–1990) y sol actual (desde 1991)."
    >
      <div style={fieldGridStyle}>
        <div>
          <label style={labelStyle}>Monto</label>
          <input style={inputStyle} type="number" min="0" step="any" value={monto} onChange={(e) => setMonto(e.target.value)} />
        </div>
        <div>
          <label style={labelStyle}>Año</label>
          <select style={inputStyle} value={anio} onChange={(e) => setAnio(e.target.value)}>
            {SH_ANIOS.map((a) => (
              <option key={a} value={a}>
                {a}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label style={labelStyle}>Moneda de ese año</label>
          <input style={inputStyle} type="text" value={shMoneda(anioNum)} disabled />
        </div>
      </div>
      <div style={{ marginTop: 16 }}>
        <Button variant="solid" onClick={calcular}>
          Convertir a soles de hoy
        </Button>
      </div>
      {resultado && (
        <div style={resultBoxStyle}>
          <div style={headlineStyle}>{resultado.headline}</div>
          <table style={tableStyle}>
            <tbody>
              <tr>
                <td style={tdStyle}>Inflación acumulada desde ese año</td>
                <td style={tdStyle}>{resultado.acumTexto}</td>
              </tr>
              <tr>
                <td style={tdStyle}>Equivale a multiplicar precios por</td>
                <td style={tdStyle}>{resultado.factorTexto}</td>
              </tr>
              <tr>
                <td style={{ ...tdStyle, color: 'var(--text-muted)' }} colSpan={2}>
                  {resultado.nota}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      )}
      <p style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 16 }}>
        Fuente: variación anual del IPC fin de periodo,{' '}
        <a
          href="https://estadisticas.bcrp.gob.pe/estadisticas/series/anuales/resultados/PM05197PA/html"
          target="_blank"
          rel="noopener noreferrer"
          style={{ color: 'var(--brand)' }}
        >
          BCRPData, serie PM05197PA
        </a>
        . Conversión monetaria: 1 sol = 1 000 000 de intis = 1 000 000 000 de soles de oro. Cálculo referencial a fin de cada año.
      </p>
    </CalcCard>
  );
}

// ── Componente principal con tabs ───────────────────────────────────────────

type Tab = 'financiera' | 'estadistica' | 'soles';

const TABS: { id: Tab; label: string }[] = [
  { id: 'financiera', label: 'Matemática financiera' },
  { id: 'estadistica', label: 'Estadística inferencial' },
  { id: 'soles', label: 'Soles históricos' },
];

export function Calculadoras() {
  const [tab, setTab] = useState<Tab>('financiera');

  return (
    <div>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 32, justifyContent: 'center' }}>
        {TABS.map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            style={{
              padding: '10px 20px',
              border: `2px solid ${tab === t.id ? 'var(--brand)' : 'var(--border-hairline)'}`,
              borderRadius: 'var(--radius)',
              background: tab === t.id ? 'var(--brand)' : 'transparent',
              color: tab === t.id ? 'var(--brand-foreground)' : 'var(--text-primary)',
              cursor: 'pointer',
              fontWeight: 700,
              fontSize: 14,
            }}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === 'financiera' && (
        <div>
          <InteresCompuesto />
          <VanTir />
        </div>
      )}
      {tab === 'estadistica' && (
        <div>
          <PruebaHipotesis />
          <Anova />
        </div>
      )}
      {tab === 'soles' && <SolesHistoricos />}
    </div>
  );
}

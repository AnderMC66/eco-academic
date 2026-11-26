'use client';

import { useState } from 'react';
import { jStat } from 'jstat';
import { Button, Tag } from '@/components/ui';
import {
  CalcCard,
  errorStyle,
  fieldGridStyle,
  headlineStyle,
  inputStyle,
  interpStyle,
  labelStyle,
  nf,
  resultBoxStyle,
  tableStyle,
  tdStyle,
} from './shared';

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
              ? 'hay evidencia estadística suficiente para rechazar H₀ a favor de la alternativa. Rechazar H₀ no la demuestra: solo indica que los datos son poco compatibles con la media hipotética.'
              : 'no hay evidencia suficiente para rechazar la media hipotética. Eso no prueba que H₀ sea cierta, solo que los datos no la contradicen.'}
          </p>
        </div>
      )}
    </CalcCard>
  );
}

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
    <CalcCard
      title="ANOVA de una vía"
      sub="Compara las medias de 3 o más grupos. Escribe cada grupo en una línea, con los datos separados por comas o espacios."
    >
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

export function TabEstadistica() {
  return (
    <>
      <PruebaHipotesis />
      <Anova />
    </>
  );
}

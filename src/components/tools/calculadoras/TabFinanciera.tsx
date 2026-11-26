'use client';

import { useState } from 'react';
import { Button } from '@/components/ui';
// La matemática financiera vive en @/lib/finanzas para poder testearla sin React.
import { van, tir, cambiosDeSigno, wacc, interesCompuesto, type WaccResultado } from '@/lib/finanzas';
import {
  CalcCard,
  errorStyle,
  fieldGridStyle,
  formulaStyle,
  headlineStyle,
  inputStyle,
  interpStyle,
  labelStyle,
  nf,
  resultBoxStyle,
  tableStyle,
  tdStyle,
} from './shared';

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

    const calculo = interesCompuesto({ capital: C, tasa: i, periodos: nn, aporte: pago });

    setError(null);
    setResultado({
      M: calculo.monto,
      capital: calculo.capitalFinal,
      aportes: calculo.aportes,
      interes: calculo.interes,
      totalInvertido: calculo.totalInvertido,
      n: nn,
      i,
      factor: calculo.factor,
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

function parseFlujos(txt: string): number[] {
  return txt
    .split(/\n/)
    .map((l) => l.trim())
    .filter((l) => l !== '')
    .map(Number);
}

interface VanTirResultado {
  van0: number;
  t: number | null;
  r: number;
  periodos: number;
  convencional: boolean;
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
    setResultado({
      van0: van(flujos, r),
      t: tir(flujos),
      r,
      periodos: flujos.length - 1,
      convencional: cambiosDeSigno(flujos) === 1,
    });
  }

  return (
    <CalcCard
      title="VAN y TIR — evaluación de proyectos"
      sub="Escribe los flujos de caja, uno por línea, empezando por la inversión inicial en el año 0 (normalmente negativa)."
    >
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 16 }}>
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
              resultado.convencional &&
              (resultado.t > resultado.r
                ? `Como la TIR (${nf(resultado.t * 100)}%) supera la tasa de descuento (${nf(resultado.r * 100)}%), el proyecto crea valor.`
                : `Como la TIR (${nf(resultado.t * 100)}%) es menor que la tasa de descuento (${nf(resultado.r * 100)}%), el proyecto destruye valor.`)}
          </p>
          {resultado.t !== null && !resultado.convencional && (
            <p style={{ ...interpStyle, color: 'var(--accent)' }}>
              Ojo: tus flujos cambian de signo más de una vez (flujos no convencionales). En ese caso la TIR puede
              tener varias soluciones y la regla &laquo;TIR &gt; tasa de descuento = buen proyecto&raquo; deja de ser
              fiable. Decide con el VAN.
            </p>
          )}
        </div>
      )}
    </CalcCard>
  );
}

function Wacc() {
  const [equity, setEquity] = useState('600000');
  const [deuda, setDeuda] = useState('400000');
  const [re, setRe] = useState('14');
  const [rd, setRd] = useState('9');
  const [tc, setTc] = useState('29.5');
  const [resultado, setResultado] = useState<WaccResultado | null>(null);
  const [error, setError] = useState<string | null>(null);

  function calcular() {
    const E = parseFloat(equity);
    const D = parseFloat(deuda);
    const costeEquity = parseFloat(re) / 100;
    const costeDeuda = parseFloat(rd) / 100;
    const impuesto = parseFloat(tc) / 100;

    if ([E, D, costeEquity, costeDeuda, impuesto].some(Number.isNaN) || E < 0 || D < 0) {
      setError('Revisa los valores: E y D no pueden ser negativos.');
      setResultado(null);
      return;
    }

    if (impuesto < 0 || impuesto >= 1) {
      setError('La tasa impositiva debe estar entre 0 % y 99 %.');
      setResultado(null);
      return;
    }

    const calculo = wacc({ equity: E, deuda: D, costeEquity, costeDeuda, impuesto });
    if (!calculo) {
      setError('El valor total de la empresa (E + D) debe ser mayor que cero.');
      setResultado(null);
      return;
    }

    setError(null);
    setResultado(calculo);
  }

  return (
    <CalcCard
      title="WACC — costo promedio ponderado de capital"
      sub="La tasa mínima que un proyecto debe rendir para no destruir valor. Es la tasa de descuento natural para el VAN de arriba."
    >
      <div style={fieldGridStyle}>
        <div>
          <label style={labelStyle} htmlFor="wacc-e">
            Valor del patrimonio (E)
          </label>
          <input id="wacc-e" style={inputStyle} type="number" step="any" min="0" value={equity} onChange={(e) => setEquity(e.target.value)} />
        </div>
        <div>
          <label style={labelStyle} htmlFor="wacc-d">
            Valor de la deuda (D)
          </label>
          <input id="wacc-d" style={inputStyle} type="number" step="any" min="0" value={deuda} onChange={(e) => setDeuda(e.target.value)} />
        </div>
        <div>
          <label style={labelStyle} htmlFor="wacc-re">
            Costo del patrimonio (% Re)
          </label>
          <input id="wacc-re" style={inputStyle} type="number" step="any" value={re} onChange={(e) => setRe(e.target.value)} />
        </div>
        <div>
          <label style={labelStyle} htmlFor="wacc-rd">
            Costo de la deuda (% Rd)
          </label>
          <input id="wacc-rd" style={inputStyle} type="number" step="any" value={rd} onChange={(e) => setRd(e.target.value)} />
        </div>
        <div>
          <label style={labelStyle} htmlFor="wacc-tc">
            Tasa impositiva (% Tc)
          </label>
          <input id="wacc-tc" style={inputStyle} type="number" step="any" min="0" max="99" value={tc} onChange={(e) => setTc(e.target.value)} />
        </div>
      </div>
      <span style={formulaStyle}>WACC = (E/V)·Re + (D/V)·Rd·(1−Tc), con V = E + D</span>
      <div style={{ marginTop: 16 }}>
        <Button variant="solid" onClick={calcular}>
          Calcular WACC
        </Button>
      </div>
      {error && <p style={errorStyle}>{error}</p>}
      {resultado && (
        <div style={resultBoxStyle}>
          <div style={headlineStyle}>WACC = {nf(resultado.wacc * 100)}%</div>
          <table style={tableStyle}>
            <tbody>
              <tr>
                <td style={tdStyle}>Valor total de la empresa (V = E + D)</td>
                <td style={tdStyle}>{nf(resultado.V)}</td>
              </tr>
              <tr>
                <td style={tdStyle}>Peso del patrimonio (E/V)</td>
                <td style={tdStyle}>{nf(resultado.pesoEquity * 100, 1)}%</td>
              </tr>
              <tr>
                <td style={tdStyle}>Peso de la deuda (D/V)</td>
                <td style={tdStyle}>{nf(resultado.pesoDeuda * 100, 1)}%</td>
              </tr>
              <tr>
                <td style={tdStyle}>Costo de la deuda después de impuestos</td>
                <td style={tdStyle}>{nf(resultado.rdDespuesImpuestos * 100)}%</td>
              </tr>
              <tr>
                <td style={tdStyle}>Ahorro por escudo fiscal</td>
                <td style={tdStyle}>−{nf(resultado.escudoFiscal * 100)} pp</td>
              </tr>
            </tbody>
          </table>
          <p style={interpStyle}>
            Un proyecto de riesgo similar al de la empresa necesita rendir más de{' '}
            <strong>{nf(resultado.wacc * 100)}%</strong> para crear valor. Usa esta cifra como tasa de descuento en
            la calculadora de VAN. Los intereses de la deuda son deducibles, así que su costo efectivo baja de{' '}
            {nf(parseFloat(rd))}% a {nf(resultado.rdDespuesImpuestos * 100)}%: es el escudo fiscal.
          </p>
          <p style={{ ...interpStyle, fontSize: 12 }}>
            Supuestos: pesos a valor de mercado y estructura de capital estable. El WACC deja de ser la tasa correcta
            si el proyecto tiene un riesgo distinto al del negocio o si la deuda cambia mucho a lo largo de su vida.
          </p>
        </div>
      )}
    </CalcCard>
  );
}

export function TabFinanciera() {
  return (
    <>
      <InteresCompuesto />
      <VanTir />
      <Wacc />
    </>
  );
}

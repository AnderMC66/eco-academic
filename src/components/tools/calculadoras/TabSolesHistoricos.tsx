'use client';

import { useState } from 'react';
import { Button } from '@/components/ui';
import {
  CalcCard,
  errorStyle,
  fieldGridStyle,
  headlineStyle,
  inputStyle,
  labelStyle,
  resultBoxStyle,
  tableStyle,
  tdStyle,
} from './shared';

// IPC anual fin de periodo, BCRPData PM05197PA.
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

export function TabSolesHistoricos() {
  const [monto, setMonto] = useState('100');
  const [anio, setAnio] = useState('1990');
  const [resultado, setResultado] = useState<SolesResultado | null>(null);
  const [error, setError] = useState<string | null>(null);

  const anioNum = parseInt(anio, 10);

  function fmt(n: number): string {
    return n >= 0.01
      ? n.toLocaleString('es-PE', { maximumFractionDigits: 2 })
      : n.toExponential(2).replace('e', ' × 10^');
  }

  function calcular() {
    const montoNum = parseFloat(monto);
    if (Number.isNaN(montoNum) || montoNum < 0) {
      setError('Escribe un monto válido (un número mayor o igual que cero).');
      setResultado(null);
      return;
    }
    setError(null);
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
      headline: `${montoNum.toLocaleString('es-PE')} ${shMoneda(anioNum).toLowerCase()} de ${anioNum} ≈ S/ ${fmt(hoy)} de ${SH_FIN}`,
      acumTexto,
      factorTexto: `×${fmt(indice)}`,
      nota,
    });
  }

  return (
    <CalcCard
      title={`Conversor histórico: ¿cuánto valdría ese dinero en ${SH_FIN}?`}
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
          <label style={labelStyle} htmlFor="sh-moneda">
            Moneda de ese año
          </label>
          <input
            id="sh-moneda"
            style={{ ...inputStyle, color: 'var(--text-muted)' }}
            type="text"
            value={shMoneda(anioNum)}
            readOnly
          />
        </div>
      </div>
      <div style={{ marginTop: 16 }}>
        <Button variant="solid" onClick={calcular}>
          Convertir a soles de {SH_FIN}
        </Button>
      </div>
      {error && <p style={errorStyle}>{error}</p>}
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
        . Conversión monetaria: 1 sol = 1 000 000 de intis = 1 000 000 000 de soles de oro. Cálculo referencial a
        fin de cada año; la serie llega hasta el cierre de {SH_FIN}, el último año completo, así que el resultado
        está expresado en soles de ese momento y no incluye la inflación corrida del año en curso.
      </p>
    </CalcCard>
  );
}

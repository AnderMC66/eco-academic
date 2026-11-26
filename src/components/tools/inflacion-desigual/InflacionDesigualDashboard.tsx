'use client';

import { useMemo, useState } from 'react';
import PeruMap, { type DepartamentoValor } from './PeruMap';
import DecilChart from './DecilChart';
import ComposicionGastoChart from './ComposicionGastoChart';
import { Button, Card, MicroLabel } from '@/components/ui';
import { calcularDatosDashboard, type DatosDashboard } from '@/lib/inflacion-desigual/calcular';
import type { SeriesBcrpResult } from '@/lib/inflacion-desigual/series';

function fmtPct(v: number, withSign = true): string {
  const sign = withSign && v > 0 ? '+' : '';
  return `${sign}${v.toFixed(1)}%`;
}

type RangoId = '3y' | '1y' | 'crisis' | 'custom';

function rangoMesesAtras(meses: number): { desde: string; hasta: string } {
  const hoy = new Date();
  const fin = new Date(hoy.getFullYear(), hoy.getMonth(), 1);
  const ini = new Date(fin.getFullYear(), fin.getMonth() - meses, 1);
  return {
    desde: `${ini.getFullYear()}-${ini.getMonth() + 1}`,
    hasta: `${fin.getFullYear()}-${fin.getMonth() + 1}`,
  };
}

function toMonthInput(ym: string): string {
  const [y, m] = ym.split('-');
  return `${y}-${String(Number(m)).padStart(2, '0')}`;
}

function fromMonthInput(ym: string): string {
  const [y, m] = ym.split('-');
  return `${y}-${Number(m)}`;
}

export function InflacionDesigualDashboard({ datos: datosIniciales }: { datos: DatosDashboard }) {
  const [datos, setDatos] = useState<DatosDashboard>(datosIniciales);
  const [rangoActivo, setRangoActivo] = useState<RangoId>('3y');
  const [customDesde, setCustomDesde] = useState('2022-01');
  const [customHasta, setCustomHasta] = useState('2024-12');
  const [cargando, setCargando] = useState(false);
  const [errorRango, setErrorRango] = useState<string | null>(null);
  const [verTodos, setVerTodos] = useState(false);
  const [seleccionado, setSeleccionado] = useState<string>(datosIniciales.departamentos[0]?.nombreGeo ?? '');

  async function cargarRango(id: RangoId, desde: string, hasta: string) {
    if (id === '3y') {
      setRangoActivo('3y');
      setDatos(datosIniciales);
      setErrorRango(null);
      return;
    }

    setCargando(true);
    setErrorRango(null);
    try {
      const resp = await fetch(`/api/ipc?desde=${encodeURIComponent(desde)}&hasta=${encodeURIComponent(hasta)}`);
      const json = (await resp.json()) as { series?: SeriesBcrpResult[]; error?: string };
      if (!resp.ok || !json.series) {
        setErrorRango(json.error ?? 'No se pudo consultar el rango seleccionado en el BCRP.');
        return;
      }
      setDatos(calcularDatosDashboard(json.series));
      setRangoActivo(id);
    } catch {
      setErrorRango('Error de red al consultar las series del BCRP.');
    } finally {
      setCargando(false);
    }
  }

  const valoresMapa: DepartamentoValor[] = useMemo(
    () =>
      datos.departamentos.map((d) => ({
        nombreGeo: d.nombreGeo,
        nombre: d.nombre,
        valor: d.inflacionDecilMasBajo,
        oficial: datos.inflacionOficial,
      })),
    [datos],
  );

  const min = Math.min(...valoresMapa.map((d) => d.valor));
  const max = Math.max(...valoresMapa.map((d) => d.valor));

  const dep = datos.departamentos.find((d) => d.nombreGeo === seleccionado) ?? datos.departamentos[0];
  const decil1 = dep.deciles[0];
  const decil10 = dep.deciles[9];

  const rankingBrecha = useMemo(
    () => [...datos.departamentos].sort((a, b) => b.brechaDecilMasBajoVsOficial - a.brechaDecilMasBajoVsOficial),
    [datos.departamentos],
  );
  const filasRanking = verTodos ? rankingBrecha : rankingBrecha.slice(0, 8);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-8)' }}>
      {/* Selector de rango histórico conectado a /api/ipc */}
      <Card padding={16}>
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 12,
          }}
        >
          <div>
            <MicroLabel variant="plain">Ventana de precios BCRP</MicroLabel>
            <p style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 4 }}>
              Periodo analizado: <strong style={{ color: 'var(--text-primary)' }}>{datos.primerPeriodo || '—'}</strong> a{' '}
              <strong style={{ color: 'var(--text-primary)' }}>{datos.ultimoPeriodo || '—'}</strong> · Inflación
              acumulada oficial: <strong style={{ color: 'var(--text-primary)' }}>{fmtPct(datos.inflacionOficialAcumulada)}</strong>
            </p>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }} role="group" aria-label="Rango temporal de IPC">
            <Button
              size="sm"
              variant={rangoActivo === '3y' ? 'solid' : 'outline'}
              aria-pressed={rangoActivo === '3y'}
              disabled={cargando}
              onClick={() => cargarRango('3y', '', '')}
            >
              Últimos 3 años
            </Button>
            <Button
              size="sm"
              variant={rangoActivo === '1y' ? 'solid' : 'outline'}
              aria-pressed={rangoActivo === '1y'}
              disabled={cargando}
              onClick={() => {
                const { desde, hasta } = rangoMesesAtras(12);
                void cargarRango('1y', desde, hasta);
              }}
            >
              Últimos 12 meses
            </Button>
            <Button
              size="sm"
              variant={rangoActivo === 'crisis' ? 'solid' : 'outline'}
              aria-pressed={rangoActivo === 'crisis'}
              disabled={cargando}
              onClick={() => void cargarRango('crisis', '2021-1', '2023-12')}
            >
              Crisis 2021–2023
            </Button>
            <Button
              size="sm"
              variant={rangoActivo === 'custom' ? 'solid' : 'outline'}
              aria-pressed={rangoActivo === 'custom'}
              disabled={cargando}
              onClick={() => setRangoActivo('custom')}
            >
              Personalizado
            </Button>
          </div>
        </div>

        {rangoActivo === 'custom' && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              void cargarRango('custom', fromMonthInput(customDesde), fromMonthInput(customHasta));
            }}
            style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'end', gap: 12, marginTop: 14, paddingTop: 14, borderTop: '1px solid var(--border-soft)' }}
          >
            <div>
              <label className="form-label" htmlFor="ipc-desde">Desde</label>
              <input
                id="ipc-desde"
                type="month"
                className="form-input"
                value={toMonthInput(customDesde)}
                onChange={(e) => setCustomDesde(e.target.value)}
                required
              />
            </div>
            <div>
              <label className="form-label" htmlFor="ipc-hasta">Hasta</label>
              <input
                id="ipc-hasta"
                type="month"
                className="form-input"
                value={toMonthInput(customHasta)}
                onChange={(e) => setCustomHasta(e.target.value)}
                required
              />
            </div>
            <Button type="submit" size="sm" variant="solid" disabled={cargando}>
              {cargando ? 'Calculando…' : 'Aplicar rango'}
            </Button>
          </form>
        )}

        {cargando && rangoActivo !== 'custom' && (
          <p role="status" style={{ marginTop: 10, fontSize: 12, color: 'var(--brand)' }}>
            Consultando series del BCRP…
          </p>
        )}
        {errorRango && (
          <p role="alert" style={{ marginTop: 10, fontSize: 12, color: 'var(--data-down)' }}>
            {errorRango}
          </p>
        )}
      </Card>

      <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16 }}>
        <StatTile
          label="Inflación oficial (cierre 12m)"
          value={fmtPct(datos.inflacionOficial)}
          sub={`IPC Lima Metropolitana · cierre ${datos.ultimoPeriodo}`}
        />
        <StatTile
          label={`Inflación efectiva — Decil 1 (${dep.nombre})`}
          value={fmtPct(decil1.inflacionEfectiva)}
          sub={`Brecha vs. oficial: ${fmtPct(decil1.inflacionEfectiva - datos.inflacionOficial)}`}
          tono={decil1.inflacionEfectiva > datos.inflacionOficial ? 'critical' : 'good'}
        />
        <StatTile
          label={`Inflación efectiva — Decil 10 (${dep.nombre})`}
          value={fmtPct(decil10.inflacionEfectiva)}
          sub={`Brecha vs. oficial: ${fmtPct(decil10.inflacionEfectiva - datos.inflacionOficial)}`}
          tono={decil10.inflacionEfectiva > datos.inflacionOficial ? 'critical' : 'good'}
        />
      </section>

      <section className="inflacion-grid">
        <div>
          <MicroLabel variant="plain" style={{ marginBottom: 8 }}>
            Inflación efectiva del decil más pobre, por departamento
          </MicroLabel>
          <Card padding={12}>
            <PeruMap datos={valoresMapa} min={min} max={max} seleccionado={seleccionado} onSelect={setSeleccionado} />
            <Leyenda min={min} max={max} />
          </Card>
          <p style={{ marginTop: 8, fontSize: 12, color: 'var(--text-muted)' }}>
            Click o Enter en un departamento para ver el detalle por decil. Color = inflación efectiva interanual del
            decil 1 (más pobre) de ese departamento.
          </p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-8)' }}>
          <Card padding={16}>
            <DecilChart
              datos={dep.deciles.map((d) => ({ decil: d.decil, inflacionEfectiva: d.inflacionEfectiva }))}
              inflacionOficial={datos.inflacionOficial}
              etiquetaRegion={dep.nombre}
            />
          </Card>
          <Card padding={16}>
            <ComposicionGastoChart
              datos={dep.deciles.map((d) => ({
                decil: d.decil,
                alimentos: d.pesos.alimentos * 100,
                vivienda: d.pesos.vivienda * 100,
                transporte: d.pesos.transporte * 100,
                otros: d.pesos.otros * 100,
              }))}
            />
          </Card>
        </div>
      </section>

      <section>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, marginBottom: 12, flexWrap: 'wrap' }}>
          <MicroLabel variant="plain">
            Ranking: dónde la inflación golpea más al decil más pobre
          </MicroLabel>
          <Button type="button" size="sm" variant="ghost" onClick={() => setVerTodos((v) => !v)}>
            {verTodos ? 'Ver top 8' : `Ver los ${rankingBrecha.length} departamentos`}
          </Button>
        </div>
        <div style={{ overflowX: 'auto', border: '1px solid var(--border-hairline)', borderRadius: 'var(--radius)' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: 13 }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--border-hairline)' }}>
                {['#', 'Departamento', 'Inflación decil 1', 'Brecha vs. oficial', 'Gasto real decil 1 (S/ mes)'].map(
                  (h, i) => (
                    <th
                      key={h}
                      style={{
                        padding: '8px 12px',
                        fontFamily: 'var(--font-mono)',
                        fontSize: 10,
                        letterSpacing: 'var(--tracking-label)',
                        textTransform: 'uppercase',
                        color: 'var(--text-muted)',
                        textAlign: i >= 2 ? 'right' : 'left',
                      }}
                    >
                      {h}
                    </th>
                  ),
                )}
              </tr>
            </thead>
            <tbody>
              {filasRanking.map((d, i) => {
                const isSelected = d.nombreGeo === dep.nombreGeo;
                return (
                  <tr
                    key={d.nombreGeo}
                    style={{
                      borderBottom: '1px solid var(--border-soft)',
                      background: isSelected ? 'var(--cyan-a08)' : undefined,
                    }}
                  >
                    <td style={{ padding: '8px 12px', color: 'var(--text-muted)' }}>{i + 1}</td>
                    <td style={{ padding: '8px 12px', color: 'var(--text-primary)' }}>
                      <button
                        type="button"
                        onClick={() => setSeleccionado(d.nombreGeo)}
                        aria-pressed={isSelected}
                        style={{
                          appearance: 'none',
                          background: 'none',
                          border: 0,
                          padding: 0,
                          font: 'inherit',
                          color: isSelected ? 'var(--brand)' : 'inherit',
                          fontWeight: isSelected ? 700 : 500,
                          cursor: 'pointer',
                          textAlign: 'left',
                        }}
                      >
                        {d.nombre}
                      </button>
                    </td>
                    <td style={{ padding: '8px 12px', textAlign: 'right', fontFamily: 'var(--font-mono)' }}>
                      {fmtPct(d.inflacionDecilMasBajo)}
                    </td>
                    <td
                      style={{
                        padding: '8px 12px',
                        textAlign: 'right',
                        fontFamily: 'var(--font-mono)',
                        color: d.brechaDecilMasBajoVsOficial > 0 ? 'var(--data-down)' : 'var(--data-up)',
                      }}
                    >
                      {fmtPct(d.brechaDecilMasBajoVsOficial)}
                    </td>
                    <td style={{ padding: '8px 12px', textAlign: 'right', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
                      S/ {Math.round(d.deciles[0].gastoRealAprox)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      <footer style={{ borderTop: '1px solid var(--border-soft)', paddingTop: 24, fontSize: 12, lineHeight: 1.7, color: 'var(--text-muted)' }}>
        <p style={{ marginBottom: 8, fontWeight: 600, color: 'var(--text-primary)' }}>Metodología y fuentes</p>
        <p style={{ marginBottom: 8 }}>
          <strong>Precios (BCRP):</strong> IPC Lima Metropolitana por rubro, API pública del BCRP
          (estadisticas.bcrp.gob.pe). Alimentos: PN01313PM · Alquileres/vivienda: PN01305PM · Transporte: PN01310PM ·
          General: PN01271PM. &quot;Otros&quot; (salud, educación, vestido, etc.) se aproxima con el IPC general por
          no existir serie pública separada.
        </p>
        <p style={{ marginBottom: 8 }}>
          <strong>Gasto (INEI/ENAHO):</strong> estructura de gasto nacional por rubro y gasto real per cápita por
          decil x dominio geográfico, INEI &quot;Perú: Evolución de la Pobreza Monetaria, 2015-2024&quot; (2025). INEI
          publica el cruce decil x dominio (7 dominios: Costa/Sierra/Selva urbano-rural + Lima Metropolitana) pero NO
          publica el cruce rubro de gasto x decil ni decil x departamento — por eso el gradiente de gasto por rubro
          dentro de cada decil, y la mezcla de dominios por departamento, son aproximaciones metodológicas
          documentadas en el código fuente, calibradas para reproducir los promedios nacionales oficiales.
        </p>
        <p style={{ marginBottom: 8 }}>
          Este dashboard es una herramienta exploratoria/educativa, no una estadística oficial.
        </p>
      </footer>
    </div>
  );
}

function StatTile({
  label,
  value,
  sub,
  tono,
}: {
  label: string;
  value: string;
  sub: string;
  tono?: 'good' | 'critical';
}) {
  const color = tono === 'critical' ? 'var(--data-down)' : tono === 'good' ? 'var(--data-up)' : 'var(--text-primary)';
  return (
    <Card>
      <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{label}</div>
      <div style={{ marginTop: 4, fontSize: 28, fontFamily: 'var(--font-display)', fontWeight: 700, color }}>
        {value}
      </div>
      <div style={{ marginTop: 4, fontSize: 12, color: 'var(--text-muted)' }}>{sub}</div>
    </Card>
  );
}

function Leyenda({ min, max }: { min: number; max: number }) {
  return (
    <div style={{ marginTop: 8, display: 'flex', alignItems: 'center', gap: 8 }}>
      <span style={{ fontSize: 11, fontFamily: 'var(--font-mono)', color: 'var(--text-muted)' }}>{min.toFixed(1)}%</span>
      <div
        style={{
          height: 8,
          flex: 1,
          borderRadius: 'var(--radius-pill)',
          background: 'linear-gradient(to right, #0F2240, #14506D, #04809E, #00B4D2, #00C8E8)',
        }}
      />
      <span style={{ fontSize: 11, fontFamily: 'var(--font-mono)', color: 'var(--text-muted)' }}>{max.toFixed(1)}%</span>
    </div>
  );
}

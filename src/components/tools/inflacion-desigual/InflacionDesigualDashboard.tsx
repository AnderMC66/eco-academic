'use client';

import { useMemo, useState } from 'react';
import PeruMap, { type DepartamentoValor } from './PeruMap';
import DecilChart from './DecilChart';
import ComposicionGastoChart from './ComposicionGastoChart';
import { Card, MicroLabel } from '@/components/ui';
import type { DatosDashboard } from '@/lib/inflacion-desigual/modelo';

function fmtPct(v: number, withSign = true): string {
  const sign = withSign && v > 0 ? '+' : '';
  return `${sign}${v.toFixed(1)}%`;
}

export function InflacionDesigualDashboard({ datos }: { datos: DatosDashboard }) {
  const [seleccionado, setSeleccionado] = useState<string>(datos.departamentos[0]?.nombreGeo ?? '');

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

  const rankingBrecha = [...datos.departamentos].sort(
    (a, b) => b.brechaDecilMasBajoVsOficial - a.brechaDecilMasBajoVsOficial,
  );

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-8)' }}>
      <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16 }}>
        <StatTile
          label="Inflación oficial (interanual)"
          value={fmtPct(datos.inflacionOficial)}
          sub={`IPC Lima Metropolitana · último dato ${datos.ultimoPeriodo}`}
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
            Click en un departamento para ver el detalle por decil. Color = inflación efectiva interanual del decil 1
            (más pobre) de ese departamento.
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
        <MicroLabel variant="plain" style={{ marginBottom: 12 }}>
          Ranking: dónde la inflación golpea más al decil más pobre
        </MicroLabel>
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
              {rankingBrecha.slice(0, 8).map((d, i) => (
                <tr
                  key={d.nombreGeo}
                  onClick={() => setSeleccionado(d.nombreGeo)}
                  style={{ borderBottom: '1px solid var(--border-soft)', cursor: 'pointer' }}
                >
                  <td style={{ padding: '8px 12px', color: 'var(--text-muted)' }}>{i + 1}</td>
                  <td style={{ padding: '8px 12px', color: 'var(--text-primary)' }}>{d.nombre}</td>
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
              ))}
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

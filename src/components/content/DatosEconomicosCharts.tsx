'use client';

import { Bar } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Tooltip, type ChartOptions } from 'chart.js';
import { Card, MicroLabel } from '@/components/ui';

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip);

export interface SerieTrimestral {
  labels: string[];
  data: number[];
}

export interface FilaHistorico {
  indicador: string;
  valor: string;
  periodo: string;
  variacion: string;
}

function buildOptions(unit: string): ChartOptions<'bar'> {
  return {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: false } },
    scales: {
      y: {
        grid: { color: 'rgba(255,255,255,0.05)' },
        ticks: { color: '#5B7A9A', callback: (v) => `${v}${unit}` },
      },
      x: { grid: { display: false }, ticks: { color: '#5B7A9A' } },
    },
  };
}

function serieToChartData(serie: SerieTrimestral, color: string) {
  return {
    labels: serie.labels,
    datasets: [
      {
        label: 'Valor',
        data: serie.data,
        backgroundColor: serie.data.map((v) => (v >= 0 ? `${color}B3` : 'rgba(255,71,87,0.7)')),
        borderColor: serie.data.map((v) => (v >= 0 ? color : '#FF4757')),
        borderWidth: 2,
        borderRadius: 4,
      },
    ],
  };
}

export function DatosEconomicosCharts({
  pbiTrimestral,
  ipcMensual,
  historico,
}: {
  pbiTrimestral: SerieTrimestral | null;
  ipcMensual: SerieTrimestral | null;
  historico: FilaHistorico[];
}) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16, marginTop: 32 }}>
      {pbiTrimestral && (
        <Card>
          <MicroLabel>Crecimiento del PIB (últimos 8 trimestres)</MicroLabel>
          <div style={{ height: 280, marginTop: 16 }}>
            <Bar
              data={serieToChartData(pbiTrimestral, '#00C8E8')}
              options={buildOptions('%')}
              role="img"
              aria-label="Gráfico de barras: crecimiento del PIB de los últimos 8 trimestres"
            />
          </div>
        </Card>
      )}

      {ipcMensual && (
        <Card>
          <MicroLabel>Inflación mensual (IPC %)</MicroLabel>
          <div style={{ height: 280, marginTop: 16 }}>
            <Bar
              data={serieToChartData(ipcMensual, '#F0A500')}
              options={buildOptions('%')}
              role="img"
              aria-label="Gráfico de barras: inflación mensual medida por el IPC"
            />
          </div>
        </Card>
      )}

      {historico.length > 0 && (
        <Card>
          <MicroLabel>Tabla de indicadores históricos</MicroLabel>
          <div style={{ overflowX: 'auto', marginTop: 16 }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr>
                  {['Indicador', 'Valor Actual', 'Trimestre/Mes', 'Variación'].map((h) => (
                    <th
                      key={h}
                      style={{
                        textAlign: 'left',
                        padding: '10px 12px',
                        fontSize: 12,
                        color: 'var(--text-muted)',
                        textTransform: 'uppercase',
                        letterSpacing: '0.05em',
                        borderBottom: '1px solid var(--border-hairline)',
                      }}
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {historico.map((row) => (
                  <tr key={row.indicador}>
                    <td style={{ padding: '10px 12px', borderBottom: '1px solid var(--border-hairline)' }}>
                      <strong>{row.indicador}</strong>
                    </td>
                    <td style={{ padding: '10px 12px', borderBottom: '1px solid var(--border-hairline)' }}>
                      {row.valor}
                    </td>
                    <td style={{ padding: '10px 12px', borderBottom: '1px solid var(--border-hairline)' }}>
                      {row.periodo}
                    </td>
                    <td
                      style={{
                        padding: '10px 12px',
                        borderBottom: '1px solid var(--border-hairline)',
                        color: row.variacion.trim().startsWith('+') ? 'var(--data-up)' : 'var(--data-down)',
                      }}
                    >
                      {row.variacion}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}
    </div>
  );
}

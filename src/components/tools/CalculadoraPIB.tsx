'use client';

import { useMemo, useState } from 'react';
import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  type ChartOptions,
} from 'chart.js';
import { Card, Button } from '@/components/ui';

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip);

interface Componentes {
  c: number;
  i: number;
  g: number;
  x: number;
  m: number;
}

const ESCENARIOS: Record<string, Componentes> = {
  reset: { c: 60, i: 20, g: 15, x: 25, m: 20 },
  peru: { c: 65, i: 22, g: 12, x: 24, m: 23 },
  auge: { c: 80, i: 35, g: 20, x: 30, m: 25 },
  recesion: { c: 45, i: 10, g: 18, x: 20, m: 18 },
  crisis: { c: 30, i: 5, g: 25, x: 15, m: 20 },
};

const PERU_TOTAL = 65 + 22 + 12 + (24 - 23);

const sliderConfig: { key: keyof Componentes; label: string; max: number; color: string }[] = [
  { key: 'c', label: 'Consumo (C)', max: 200, color: 'var(--brand)' },
  { key: 'i', label: 'Inversión (I)', max: 100, color: 'var(--data-up)' },
  { key: 'g', label: 'Gasto Público (G)', max: 100, color: '#0dcaf0' },
  { key: 'x', label: 'Exportaciones (X)', max: 100, color: 'var(--accent)' },
  { key: 'm', label: 'Importaciones (M)', max: 100, color: 'var(--data-down)' },
];

export function CalculadoraPIB() {
  const [valores, setValores] = useState<Componentes>(ESCENARIOS.reset);

  const { c, i, g, x, m } = valores;
  const total = c + i + g + (x - m);

  const composicion = useMemo(() => {
    const totalGasto = c + i + g + x;
    if (totalGasto <= 0) return null;
    return {
      pctC: ((c / totalGasto) * 100).toFixed(0),
      pctI: ((i / totalGasto) * 100).toFixed(0),
      pctG: ((g / totalGasto) * 100).toFixed(0),
      pctNX: (((x - m) / totalGasto) * 100).toFixed(0),
    };
  }, [c, i, g, x, m]);

  const diff = total - PERU_TOTAL;

  const chartData = {
    labels: ['Consumo (C)', 'Inversión (I)', 'Gasto Púb. (G)', 'Export. (X)', 'Import. (M)'],
    datasets: [
      {
        label: 'Valor',
        data: [c, i, g, x, -m],
        backgroundColor: [
          'rgba(0, 200, 232, 0.7)',
          'rgba(0, 196, 122, 0.7)',
          'rgba(13, 202, 240, 0.7)',
          'rgba(240, 165, 0, 0.7)',
          'rgba(255, 71, 87, 0.7)',
        ],
        borderColor: ['#00C8E8', '#00C47A', '#0dcaf0', '#F0A500', '#FF4757'],
        borderWidth: 2,
        borderRadius: 6,
      },
    ],
  };

  const chartOptions: ChartOptions<'bar'> = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: false } },
    scales: {
      y: { beginAtZero: true, grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: '#5B7A9A' } },
      x: { grid: { display: false }, ticks: { color: '#5B7A9A' } },
    },
  };

  return (
    <Card>
      <p style={{ color: 'var(--text-muted)', marginBottom: 16 }}>
        Mueve los controles o elige un escenario para ver cómo cambian los componentes del PIB por el método del
        gasto.
      </p>

      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 20 }}>
        {Object.keys(ESCENARIOS).map((nombre) => (
          <Button key={nombre} variant="outline" size="sm" onClick={() => setValores(ESCENARIOS[nombre])}>
            {nombre === 'reset' ? 'Reset' : nombre.charAt(0).toUpperCase() + nombre.slice(1)}
          </Button>
        ))}
      </div>

      <div style={{ display: 'flex', gap: 32, flexWrap: 'wrap' }}>
        <div style={{ flex: 1, minWidth: 280 }}>
          {sliderConfig.map(({ key, label, max, color }) => (
            <div key={key} style={{ marginBottom: 14 }}>
              <label style={{ fontWeight: 700, fontSize: 13 }}>
                {label}: <span style={{ color }}>{valores[key]}</span>
              </label>
              <input
                type="range"
                min={0}
                max={max}
                value={valores[key]}
                onChange={(e) => setValores((v) => ({ ...v, [key]: Number(e.target.value) }))}
                style={{ width: '100%' }}
              />
            </div>
          ))}

          <div
            style={{
              marginTop: 16,
              padding: 16,
              borderRadius: 'var(--radius)',
              border: '1px solid var(--border-hairline)',
              background: 'var(--surface-well)',
              textAlign: 'center',
            }}
          >
            <h5 style={{ marginBottom: 4, fontSize: 14, color: 'var(--text-muted)' }}>PIB Total</h5>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 40, fontWeight: 800, color: 'var(--data-up)' }}>
              {total}
            </div>
            {composicion && (
              <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 4 }}>
                C: {composicion.pctC}% · I: {composicion.pctI}% · G: {composicion.pctG}% · XN: {composicion.pctNX}%
              </div>
            )}
          </div>

          <div
            style={{
              marginTop: 10,
              fontSize: 13,
              color: Math.abs(diff) < 5 ? 'var(--text-muted)' : diff > 0 ? 'var(--data-up)' : 'var(--data-down)',
            }}
          >
            {Math.abs(diff) < 5
              ? `Similar al PIB real de Perú (~${PERU_TOTAL} unidades)`
              : diff > 0
                ? `${diff} unidades por encima del nivel real de Perú`
                : `${Math.abs(diff)} unidades por debajo del nivel real de Perú`}
          </div>
        </div>

        <div style={{ flex: 1, minWidth: 280, height: 320 }}>
          <Bar data={chartData} options={chartOptions} />
        </div>
      </div>
    </Card>
  );
}

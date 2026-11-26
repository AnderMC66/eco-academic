'use client';

import { useMemo, useState } from 'react';
import { Bar } from 'react-chartjs-2';
import {
  BarElement,
  CategoryScale,
  Chart as ChartJS,
  LinearScale,
  Tooltip,
  type ChartOptions,
} from 'chart.js';
import { Button, Card } from '@/components/ui';
import { simularMultiplicador, type KeynesianoParams } from '@/lib/keynesiano';

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip);

const DEFAULTS: KeynesianoParams = {
  pmc: 0.75,
  t: 0.18,
  deltaG: 1000,
  deltaI: 0,
  pibBase: 100000,
};

const fmt = (n: number, dec = 0) => n.toLocaleString('es-PE', { maximumFractionDigits: dec, minimumFractionDigits: dec });

export function SimuladorKeynesiano() {
  const [params, setParams] = useState<KeynesianoParams>(DEFAULTS);
  const res = useMemo(() => simularMultiplicador(params, 8), [params]);

  function set<K extends keyof KeynesianoParams>(key: K, value: number) {
    setParams((prev) => ({ ...prev, [key]: value }));
  }

  const chartData = {
    labels: res.rondas.map((r) => `Ronda ${r.ronda}`),
    datasets: [
      {
        label: 'Gasto inducido en la ronda (S/ M)',
        data: res.rondas.map((r) => Math.round(r.gastoRonda)),
        backgroundColor: 'rgba(0, 200, 232, 0.75)',
        borderColor: '#00C8E8',
        borderWidth: 1.5,
        borderRadius: 4,
      },
    ],
  };

  const chartOptions: ChartOptions<'bar'> = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: false } },
    scales: {
      y: { grid: { color: 'rgba(255,255,255,0.06)' }, ticks: { color: '#7E9CBB' } },
      x: { grid: { display: false }, ticks: { color: '#7E9CBB' } },
    },
  };

  return (
    <div className="sim-grid">
      <Card>
        <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-lg)', marginBottom: 16 }}>
          Parámetros del modelo
        </h3>

        <SliderControl
          label="Propensión marginal a consumir (PMC)"
          value={params.pmc}
          min={0.1}
          max={0.95}
          step={0.05}
          decimals={2}
          hint="Fracción de cada sol adicional de ingreso disponible que los hogares consumen."
          onChange={(v) => set('pmc', v)}
        />
        <SliderControl
          label="Tasa impositiva efectiva (t)"
          value={params.t}
          min={0}
          max={0.5}
          step={0.01}
          decimals={2}
          hint="Proporción del ingreso absorbida por impuestos (reduce el multiplicador)."
          onChange={(v) => set('t', v)}
        />
        <SliderControl
          label="Impulso de gasto público (ΔG, S/ M)"
          value={params.deltaG}
          min={0}
          max={5000}
          step={100}
          hint="Inversión estatal en obras, transferencias o compras públicas."
          onChange={(v) => set('deltaG', v)}
        />
        <SliderControl
          label="Impulso de inversión privada (ΔI, S/ M)"
          value={params.deltaI}
          min={0}
          max={5000}
          step={100}
          hint="Aumento autónomo de inversión privada."
          onChange={(v) => set('deltaI', v)}
        />

        <div
          style={{
            marginBottom: 16,
            padding: '10px 12px',
            background: 'var(--surface-well)',
            border: '1px dashed var(--border-hairline)',
            borderRadius: 'var(--radius)',
            fontFamily: 'var(--font-mono)',
            fontSize: 12,
            color: 'var(--text-muted)',
          }}
        >
          k = 1 / [1 − PMC·(1 − t)] = <strong style={{ color: 'var(--brand)' }}>{res.multiplicador.toFixed(2)}×</strong>
        </div>

        <Button variant="outline" style={{ width: '100%' }} onClick={() => setParams(DEFAULTS)}>
          Restablecer valores
        </Button>
      </Card>

      <div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 12, marginBottom: 16 }}>
          <Tile label="Multiplicador (k)" value={`${res.multiplicador.toFixed(2)}×`} color="var(--brand)" />
          <Tile label="Impulso inicial (ΔG+ΔI)" value={`S/ ${fmt(res.impulsoInicial)} M`} />
          <Tile label="Impacto total en PIB" value={`S/ ${fmt(res.impactoTotal)} M`} color="var(--data-up)" />
          <Tile label="Recaudación inducida" value={`S/ ${fmt(res.recaudacionInducida)} M`} color="var(--accent)" />
        </div>

        <Card>
          <h4 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-lg)', marginBottom: 6 }}>
            Propagación por rondas de gasto
          </h4>
          <p style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 16 }}>
            Cada ronda refleja el ingreso que vuelve a circular después de impuestos y ahorro.
          </p>
          <div style={{ height: 280 }}>
            <Bar data={chartData} options={chartOptions} />
          </div>
        </Card>

        <Card style={{ marginTop: 16, borderLeft: '3px solid var(--brand)' }}>
          <p style={{ fontSize: 14, lineHeight: 'var(--leading-relaxed)' }}>
            Un impulso inicial de <strong>S/ {fmt(res.impulsoInicial)} millones</strong> se amplifica{' '}
            <strong>{res.multiplicador.toFixed(2)} veces</strong> hasta generar{' '}
            <strong>S/ {fmt(res.impactoTotal)} millones</strong> adicionales en el PIB (+{res.variacionPct.toFixed(2)}%
            sobre un PIB base de S/ {fmt(params.pibBase)} M). El mayor consumo también devuelve al Estado{' '}
            <strong>S/ {fmt(res.recaudacionInducida)} millones</strong> en impuestos inducidos.
          </p>
        </Card>
      </div>
    </div>
  );
}

function SliderControl({
  label,
  value,
  min,
  max,
  step,
  hint,
  onChange,
  decimals = 0,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  hint: string;
  onChange: (v: number) => void;
  decimals?: number;
}) {
  return (
    <div style={{ marginBottom: 18 }}>
      <label style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginBottom: 4 }}>
        <span>{label}</span>
        <span style={{ color: 'var(--brand)', fontFamily: 'var(--font-mono)' }}>{value.toFixed(decimals)}</span>
      </label>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(parseFloat(e.target.value))}
        style={{ width: '100%', accentColor: 'var(--brand)' }}
      />
      <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 4 }}>{hint}</div>
    </div>
  );
}

function Tile({ label, value, color }: { label: string; value: string; color?: string }) {
  return (
    <div
      style={{
        background: 'var(--surface-well)',
        border: '1px solid var(--border-hairline)',
        borderLeft: `3px solid ${color ?? 'var(--brand)'}`,
        borderRadius: 'var(--radius)',
        padding: '12px 14px',
      }}
    >
      <div style={{ fontSize: 10, textTransform: 'uppercase', letterSpacing: 'var(--tracking-tag)', color: 'var(--text-muted)' }}>
        {label}
      </div>
      <div style={{ fontSize: 22, fontWeight: 800, marginTop: 4, fontFamily: 'var(--font-mono)' }}>{value}</div>
    </div>
  );
}

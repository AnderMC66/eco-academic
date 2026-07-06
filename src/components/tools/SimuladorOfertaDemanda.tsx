'use client';

import { useMemo, useState } from 'react';
import {
  Chart as ChartJS,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
  type ChartOptions,
  type ChartDataset,
} from 'chart.js';
import { Scatter } from 'react-chartjs-2';
import { Card, Button } from '@/components/ui';

ChartJS.register(LinearScale, PointElement, LineElement, Tooltip, Legend);

interface Params {
  a: number; // demanda: precio máximo (intercepto)
  b: number; // demanda: pendiente
  c: number; // oferta: precio mínimo (intercepto)
  d: number; // oferta: pendiente
  t: number; // impuesto por unidad
}

const DEFAULTS: Params = { a: 100, b: 1, c: 20, d: 1, t: 0 };

const fmt = (n: number) => n.toLocaleString('es-PE', { maximumFractionDigits: 1 });
const money = (n: number) => 'S/ ' + n.toLocaleString('es-PE', { maximumFractionDigits: 0 });

/**
 * Núcleo económico: modelo lineal de oferta y demanda.
 * Demanda: P = a − b·Q. Oferta: P = c + d·Q. Con impuesto al productor,
 * la oferta efectiva sube a P = c + t + d·Q.
 */
function solve(p: Params) {
  const { a, b, c, d, t } = p;
  const q0 = (a - c) / (b + d);
  const p0 = a - b * q0;
  const q = Math.max(0, (a - c - t) / (b + d));
  const pc = a - b * q; // precio que paga el consumidor
  const pp = pc - t; // precio que recibe el productor
  const cs = 0.5 * (a - pc) * q; // excedente del consumidor
  const ps = 0.5 * (pp - c) * q; // excedente del productor
  const tax = t * q; // recaudación fiscal
  const dwl = 0.5 * t * Math.max(0, q0 - q); // pérdida de peso muerto
  return { q0, p0, q, pc, pp, cs, ps, tax, dwl, ...p };
}

type Resultado = ReturnType<typeof solve>;

const COLORS = {
  demanda: '#FF4757',
  oferta: '#00C8E8',
  eq: '#F0A500',
  grid: '#26324a',
  text: '#94a3b8',
};

function buildChartData(r: Resultado) {
  const qMax = Math.max(r.a / r.b, (r.a - r.c) / (r.b + r.d)) * 1.15;
  const step = qMax / 40;
  const demanda: { x: number; y: number }[] = [];
  const oferta: { x: number; y: number }[] = [];
  const ofertaImp: { x: number; y: number }[] = [];

  for (let x = 0; x <= qMax; x += step) {
    demanda.push({ x, y: r.a - r.b * x });
    oferta.push({ x, y: r.c + r.d * x });
    ofertaImp.push({ x, y: r.c + r.t + r.d * x });
  }

  const datasets: ChartDataset<'scatter'>[] = [
    {
      label: 'Demanda (P = a − b·Q)',
      data: demanda,
      borderColor: COLORS.demanda,
      backgroundColor: COLORS.demanda,
      borderWidth: 2.5,
      pointRadius: 0,
      showLine: true,
      borderDash: r.t > 0 ? [6, 4] : [],
    },
    {
      label: 'Oferta (P = c + d·Q)',
      data: oferta,
      borderColor: COLORS.oferta,
      backgroundColor: COLORS.oferta,
      borderWidth: 2.5,
      pointRadius: 0,
      showLine: true,
      borderDash: r.t > 0 ? [6, 4] : [],
    },
  ];

  if (r.t > 0) {
    datasets.push({
      label: 'Oferta con impuesto',
      data: ofertaImp,
      borderColor: COLORS.oferta,
      backgroundColor: COLORS.oferta,
      borderWidth: 2.5,
      pointRadius: 0,
      showLine: true,
    });
  }

  datasets.push({
    label: 'Equilibrio',
    data: [{ x: r.q, y: r.pc }],
    borderColor: COLORS.eq,
    backgroundColor: COLORS.eq,
    pointRadius: 6,
    pointHoverRadius: 8,
    showLine: false,
  });

  return { datasets };
}

const CHART_OPTIONS: ChartOptions<'scatter'> = {
  responsive: true,
  maintainAspectRatio: false,
  interaction: { mode: 'nearest', intersect: false },
  plugins: {
    legend: { labels: { color: COLORS.text, usePointStyle: true, boxWidth: 8, font: { size: 12 } } },
    tooltip: {
      callbacks: {
        label: (ctx) => `Q=${fmt(Number(ctx.parsed.x ?? 0))}, P=${money(Number(ctx.parsed.y ?? 0))}`,
      },
    },
  },
  scales: {
    x: {
      type: 'linear',
      min: 0,
      title: { display: true, text: 'Cantidad (Q)', color: COLORS.text },
      grid: { color: COLORS.grid },
      ticks: { color: COLORS.text },
    },
    y: {
      min: 0,
      title: { display: true, text: 'Precio (P)', color: COLORS.text },
      grid: { color: COLORS.grid },
      ticks: { color: COLORS.text },
    },
  },
};

const inputStyle: React.CSSProperties = {
  padding: '8px 10px',
  background: 'var(--surface-input)',
  color: 'var(--text-primary)',
  border: '1px solid var(--border-hairline)',
  borderRadius: 'var(--radius)',
  fontSize: 13,
  width: '100%',
};

function Slider({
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
    <div style={{ marginBottom: 20 }}>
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

function StatTile({ label, value, sub, color }: { label: string; value: string; sub?: string; color?: string }) {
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
      {sub && <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{sub}</div>}
    </div>
  );
}

export function SimuladorOfertaDemanda() {
  const [params, setParams] = useState<Params>(DEFAULTS);
  const r = useMemo(() => solve(params), [params]);
  const chartData = useMemo(() => buildChartData(r), [r]);

  function set<K extends keyof Params>(key: K, value: number) {
    setParams((prev) => ({ ...prev, [key]: value }));
  }

  const interpretacion = useMemo(() => {
    if (r.t === 0) {
      const elasDem = r.b < 0.8 ? 'elástica' : r.b > 1.5 ? 'inelástica' : 'de elasticidad intermedia';
      return `Mercado en libre competencia. El equilibrio se alcanza donde oferta y demanda se cruzan: ${fmt(r.q)} unidades a ${money(r.pc)}. Con la pendiente actual, la demanda es ${elasDem}. El bienestar total (excedente del consumidor + productor) es ${money(r.cs + r.ps)} y no hay pérdida de eficiencia.`;
    }
    const pctConsumidor = r.p0 > 0 ? ((r.pc - r.p0) / r.t) * 100 : 0;
    return `Con un impuesto de ${money(r.t)} por unidad, la cantidad transada cae de ${fmt(r.q0)} a ${fmt(r.q)}. El consumidor absorbe cerca del ${fmt(pctConsumidor)}% del impuesto (paga ${money(r.pc)} en vez de ${money(r.p0)}). El Estado recauda ${money(r.tax)}, pero se genera una pérdida de peso muerto de ${money(r.dwl)}: valor que ya nadie captura porque esas transacciones dejaron de ocurrir.`;
  }, [r]);

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '340px 1fr', gap: 32, alignItems: 'start' }}>
      <Card>
        <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-lg)', marginBottom: 16 }}>Controles</h3>
        <Slider label="Demanda: precio máximo (a)" value={params.a} min={40} max={140} step={1} hint="Cuánto pagaría el primer consumidor (intercepto)." onChange={(v) => set('a', v)} />
        <Slider label="Demanda: pendiente (b)" value={params.b} min={0.3} max={3} step={0.1} decimals={1} hint="Mayor pendiente = demanda más inelástica (más vertical)." onChange={(v) => set('b', v)} />
        <Slider label="Oferta: precio mínimo (c)" value={params.c} min={0} max={60} step={1} hint="Costo del productor más eficiente (intercepto)." onChange={(v) => set('c', v)} />
        <Slider label="Oferta: pendiente (d)" value={params.d} min={0.3} max={3} step={0.1} decimals={1} hint="Mayor pendiente = oferta más inelástica." onChange={(v) => set('d', v)} />
        <Slider label="Impuesto por unidad (t)" value={params.t} min={0} max={60} step={1} hint="Impuesto cobrado al productor. En 0 el mercado es libre." onChange={(v) => set('t', v)} />
        <Button variant="outline" style={{ width: '100%' }} onClick={() => setParams(DEFAULTS)}>
          Restablecer valores
        </Button>
      </Card>

      <div>
        <Card>
          <div style={{ position: 'relative', height: 380 }}>
            <Scatter data={chartData} options={CHART_OPTIONS} />
          </div>
        </Card>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: 12, marginTop: 16 }}>
          <StatTile label="Equilibrio" value={`${money(r.pc)} × ${fmt(r.q)}`} sub={r.t > 0 ? `productor recibe ${money(r.pp)}` : 'mercado libre'} color="var(--accent)" />
          <StatTile label="Excedente consumidor" value={money(r.cs)} />
          <StatTile label="Excedente productor" value={money(r.ps)} />
          <StatTile label="Recaudación fiscal" value={money(r.tax)} color="var(--cyan-500)" />
          <StatTile label="Pérdida peso muerto" value={money(r.dwl)} color="var(--data-down)" />
        </div>

        <Card style={{ marginTop: 16, borderLeft: '3px solid var(--brand)' }}>
          <p style={{ lineHeight: 'var(--leading-relaxed)' }}>{interpretacion}</p>
        </Card>
      </div>
    </div>
  );
}

/**
 * Calculadora de elasticidad-precio de la demanda por el método del punto
 * medio (arco): evita que el resultado dependa de la dirección del cambio.
 */
export function CalculadoraElasticidad() {
  const [q1, setQ1] = useState(100);
  const [q2, setQ2] = useState(120);
  const [p1, setP1] = useState(10);
  const [p2, setP2] = useState(8);

  const resultado = useMemo(() => {
    if ([q1, q2, p1, p2].some((n) => Number.isNaN(n)) || q1 + q2 === 0 || p1 + p2 === 0 || p2 - p1 === 0) {
      return null;
    }
    const dQ = (q2 - q1) / ((q1 + q2) / 2);
    const dP = (p2 - p1) / ((p1 + p2) / 2);
    const e = Math.abs(dQ / dP);

    let clase: string;
    let interp: string;
    let color: string;
    if (e > 1.0001) {
      clase = 'Demanda ELÁSTICA (E > 1)';
      interp = 'La cantidad responde más que proporcionalmente al precio. Bajar el precio aumentaría el ingreso total.';
      color = 'var(--brand)';
    } else if (e < 0.9999) {
      clase = 'Demanda INELÁSTICA (E < 1)';
      interp = 'La cantidad responde poco al precio. Subir el precio aumentaría el ingreso total (típico de bienes de primera necesidad).';
      color = 'var(--data-down)';
    } else {
      clase = 'Elasticidad UNITARIA (E = 1)';
      interp = 'El cambio porcentual en cantidad iguala al del precio. El ingreso total no cambia.';
      color = 'var(--accent)';
    }
    return { e, clase, interp, color };
  }, [q1, q2, p1, p2]);

  return (
    <Card style={{ marginTop: 32 }}>
      <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-lg)', marginBottom: 8 }}>
        Calculadora de elasticidad-precio de la demanda
      </h3>
      <p style={{ fontSize: 13, color: 'var(--text-muted)', maxWidth: '65ch', marginBottom: 16 }}>
        Usa el método del punto medio (arco) para evitar que el resultado dependa de la dirección del cambio. Ingresa
        cantidades y precios inicial y final.
      </p>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 16 }}>
        <div>
          <label style={{ display: 'block', fontSize: 12, color: 'var(--text-muted)', marginBottom: 6 }}>
            Cantidad inicial (Q₁)
          </label>
          <input type="number" value={q1} onChange={(e) => setQ1(parseFloat(e.target.value))} style={inputStyle} />
        </div>
        <div>
          <label style={{ display: 'block', fontSize: 12, color: 'var(--text-muted)', marginBottom: 6 }}>
            Cantidad final (Q₂)
          </label>
          <input type="number" value={q2} onChange={(e) => setQ2(parseFloat(e.target.value))} style={inputStyle} />
        </div>
        <div>
          <label style={{ display: 'block', fontSize: 12, color: 'var(--text-muted)', marginBottom: 6 }}>
            Precio inicial (P₁)
          </label>
          <input type="number" value={p1} onChange={(e) => setP1(parseFloat(e.target.value))} style={inputStyle} />
        </div>
        <div>
          <label style={{ display: 'block', fontSize: 12, color: 'var(--text-muted)', marginBottom: 6 }}>
            Precio final (P₂)
          </label>
          <input type="number" value={p2} onChange={(e) => setP2(parseFloat(e.target.value))} style={inputStyle} />
        </div>
      </div>
      <div
        style={{
          marginTop: 20,
          padding: '16px 20px',
          borderRadius: 'var(--radius)',
          background: 'var(--surface-well)',
          border: '1px solid var(--border-hairline)',
        }}
      >
        <div>
          Elasticidad (valor absoluto):{' '}
          <span style={{ fontSize: 24, fontWeight: 800, color: 'var(--accent)', fontFamily: 'var(--font-mono)' }}>
            {resultado ? resultado.e.toFixed(2) : '—'}
          </span>
        </div>
        {resultado ? (
          <>
            <div style={{ marginTop: 6, fontWeight: 600, color: resultado.color }}>{resultado.clase}</div>
            <div style={{ marginTop: 6, fontSize: 13, color: 'var(--text-muted)' }}>{resultado.interp}</div>
          </>
        ) : (
          <div style={{ marginTop: 6, fontSize: 13, color: 'var(--text-muted)' }}>
            Ingresa valores válidos y con un cambio de precio distinto de cero.
          </div>
        )}
      </div>
    </Card>
  );
}

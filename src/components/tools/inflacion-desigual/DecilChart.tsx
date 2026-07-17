'use client';

import {
  Bar,
  BarChart,
  CartesianGrid,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';

export interface DecilPunto {
  decil: number;
  inflacionEfectiva: number;
}

interface DecilChartProps {
  datos: DecilPunto[];
  inflacionOficial: number;
  etiquetaRegion: string;
}

export default function DecilChart({ datos, inflacionOficial, etiquetaRegion }: DecilChartProps) {
  return (
    <div style={{ width: '100%' }}>
      <div style={{ marginBottom: 8, display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: 12 }}>
        <h3 style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)' }}>
          Inflación efectiva por decil de gasto — {etiquetaRegion}
        </h3>
        <span style={{ fontSize: 11, color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>variación interanual, %</span>
      </div>
      <ResponsiveContainer width="100%" height={320}>
        <BarChart data={datos} margin={{ top: 8, right: 60, left: 0, bottom: 0 }}>
          <CartesianGrid stroke="var(--border-soft)" vertical={false} />
          <XAxis
            dataKey="decil"
            tickFormatter={(d) => `D${d}`}
            stroke="var(--text-muted)"
            tick={{ fill: 'var(--text-muted)', fontSize: 12 }}
            tickLine={false}
          />
          <YAxis
            stroke="var(--text-muted)"
            tick={{ fill: 'var(--text-muted)', fontSize: 12 }}
            tickLine={false}
            axisLine={false}
            tickFormatter={(v) => `${v}%`}
            width={44}
          />
          <Tooltip
            cursor={{ fill: 'var(--border-soft)' }}
            contentStyle={{
              background: 'var(--surface-card)',
              border: '1px solid var(--border-hairline)',
              borderRadius: 8,
              color: 'var(--text-primary)',
              fontSize: 13,
            }}
            formatter={(value) => [`${Number(value).toFixed(1)}%`, 'Inflación efectiva']}
            labelFormatter={(d) => `Decil ${d} (1 = más pobre, 10 = más rico)`}
          />
          <ReferenceLine
            y={inflacionOficial}
            stroke="var(--text-muted)"
            strokeDasharray="4 4"
            label={{
              value: `Oficial ${inflacionOficial.toFixed(1)}%`,
              position: 'right',
              offset: 8,
              fill: 'var(--text-muted)',
              fontSize: 11,
            }}
          />
          <Bar dataKey="inflacionEfectiva" radius={[4, 4, 0, 0]} fill="var(--cyan-500)" maxBarSize={40} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

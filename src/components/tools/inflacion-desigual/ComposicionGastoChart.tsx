'use client';

import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { RUBRO_COLOR } from '@/lib/inflacion-desigual/colors';

export interface ComposicionPunto {
  decil: number;
  alimentos: number;
  vivienda: number;
  transporte: number;
  otros: number;
}

const RUBRO_LABEL: Record<keyof typeof RUBRO_COLOR, string> = {
  alimentos: 'Alimentos y bebidas',
  vivienda: 'Vivienda y alquiler',
  transporte: 'Transporte',
  otros: 'Salud, educación y otros',
};

export default function ComposicionGastoChart({ datos }: { datos: ComposicionPunto[] }) {
  return (
    <div style={{ width: '100%' }}>
      <div style={{ marginBottom: 8, display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: 12 }}>
        <h3 style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)' }}>Estructura del gasto por decil</h3>
        <span style={{ fontSize: 11, color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>% del gasto total</span>
      </div>
      <ResponsiveContainer width="100%" height={280}>
        <BarChart data={datos} margin={{ top: 8, right: 12, left: 0, bottom: 0 }} stackOffset="expand">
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
            tickFormatter={(v) => `${Math.round(v * 100)}%`}
            width={40}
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
            formatter={(value, name) => [`${Number(value).toFixed(1)}%`, RUBRO_LABEL[name as keyof typeof RUBRO_LABEL]]}
            labelFormatter={(d) => `Decil ${d}`}
          />
          <Legend
            verticalAlign="top"
            align="right"
            iconType="circle"
            wrapperStyle={{ fontSize: 12, color: 'var(--text-muted)' }}
            formatter={(value) => RUBRO_LABEL[value as keyof typeof RUBRO_LABEL]}
          />
          <Bar dataKey="alimentos" stackId="a" fill={RUBRO_COLOR.alimentos} />
          <Bar dataKey="vivienda" stackId="a" fill={RUBRO_COLOR.vivienda} />
          <Bar dataKey="transporte" stackId="a" fill={RUBRO_COLOR.transporte} />
          <Bar dataKey="otros" stackId="a" fill={RUBRO_COLOR.otros} radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

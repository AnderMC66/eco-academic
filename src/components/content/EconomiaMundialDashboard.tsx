'use client';

import { useMemo, useState } from 'react';
import {
  BarElement,
  CategoryScale,
  Chart as ChartJS,
  LinearScale,
  Tooltip,
  type ChartOptions,
} from 'chart.js';
import { Bar } from 'react-chartjs-2';
import { Button } from '@/components/ui';
import { getIcon } from '@/lib/icon-map';
import styles from '@/app/(public)/economia-mundial/page.module.css';

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip);

const TrendingIcon = getIcon('trending-up');
const DollarIcon = getIcon('dollar-sign');
const GlobeIcon = getIcon('globe');
const BarIcon = getIcon('chart-bar');

export interface WorldBankRow {
  countryId: string;
  countryName: string;
  value: number | null;
  year: string;
}

export interface PaisMeta {
  flag: string;
  grupo: 'latam' | 'global';
}

export interface EconomiaMundialDashboardProps {
  paises: Record<string, PaisMeta>;
  gdpData: WorldBankRow[];
  gdpGrowthData: WorldBankRow[];
  gdpPerCapitaData: WorldBankRow[];
  inflationData: WorldBankRow[];
}

type GrupoFiltro = 'todos' | 'latam' | 'global';
type VistaChart = 'growth' | 'inflation' | 'gdpPerCapita';

const formatMilesDeMillones = (value: number | null) => {
  if (value == null) return 'N/D';
  return `$${(value / 1e9).toLocaleString('es-PE', { maximumFractionDigits: 1 })} mil M`;
};

const formatUsd = (value: number | null) => {
  if (value == null) return 'N/D';
  return `$${Math.round(value).toLocaleString('es-PE')}`;
};

const formatPercent = (value: number | null) => {
  if (value == null) return 'N/D';
  return `${value.toLocaleString('es-PE', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}%`;
};

function TableCard({
  title,
  icon,
  valueHeader,
  rows,
  paises,
  formatter,
}: {
  title: string;
  icon: React.ReactNode;
  valueHeader: string;
  rows: WorldBankRow[];
  paises: Record<string, PaisMeta>;
  formatter: (v: number | null) => string;
}) {
  return (
    <section className={styles.card}>
      <h2 className={styles.cardTitle}>
        {icon}
        {title}
      </h2>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>País</th>
            <th>Año Ref.</th>
            <th>{valueHeader}</th>
          </tr>
        </thead>
        <tbody>
          {rows.length > 0 ? (
            rows.map((row) => (
              <tr key={row.countryId}>
                <td>
                  <div className={styles.countryRow}>
                    <span className={styles.flag}>{paises[row.countryId]?.flag || '🌎'}</span>
                    <span>{row.countryName}</span>
                  </div>
                </td>
                <td style={{ color: 'var(--text-muted)' }}>{row.year}</td>
                <td>{formatter(row.value)}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={3}>No se pudieron cargar los datos del Banco Mundial. Intenta de nuevo más tarde.</td>
            </tr>
          )}
        </tbody>
      </table>
    </section>
  );
}

export function EconomiaMundialDashboard({
  paises,
  gdpData,
  gdpGrowthData,
  gdpPerCapitaData,
  inflationData,
}: EconomiaMundialDashboardProps) {
  const [grupo, setGrupo] = useState<GrupoFiltro>('todos');
  const [vista, setVista] = useState<VistaChart>('growth');

  const filterRows = useMemo(
    () => (rows: WorldBankRow[]) =>
      grupo === 'todos' ? rows : rows.filter((r) => paises[r.countryId]?.grupo === grupo),
    [grupo, paises],
  );

  const gdpVisibles = filterRows(gdpData);
  const growthVisibles = filterRows(gdpGrowthData);
  const perCapitaVisibles = filterRows(gdpPerCapitaData);
  const inflationVisibles = filterRows(inflationData);

  const chartSource =
    vista === 'growth' ? growthVisibles : vista === 'inflation' ? inflationVisibles : perCapitaVisibles;

  const chartData = useMemo(() => {
    const valid = chartSource.filter((r) => r.value != null);
    const color =
      vista === 'growth'
        ? 'rgba(0, 200, 232, 0.75)'
        : vista === 'inflation'
          ? 'rgba(240, 165, 0, 0.75)'
          : 'rgba(0, 196, 122, 0.75)';
    const border = vista === 'growth' ? '#00C8E8' : vista === 'inflation' ? '#F0A500' : '#00C47A';

    return {
      labels: valid.map((r) => r.countryName),
      datasets: [
        {
          label:
            vista === 'growth'
              ? 'Crecimiento del PIB (% anual)'
              : vista === 'inflation'
                ? 'Inflación anual (%)'
                : 'PIB per cápita (USD)',
          data: valid.map((r) => r.value ?? 0),
          backgroundColor: color,
          borderColor: border,
          borderWidth: 1.5,
          borderRadius: 4,
        },
      ],
    };
  }, [chartSource, vista]);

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
    <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
      <div className={styles.controlsBar}>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }} role="group" aria-label="Filtrar bloque de países">
          {(
            [
              { id: 'todos', label: 'Todos los países' },
              { id: 'latam', label: 'Latinoamérica' },
              { id: 'global', label: 'Economías globales' },
            ] as const
          ).map((item) => (
            <Button
              key={item.id}
              size="sm"
              variant={grupo === item.id ? 'solid' : 'outline'}
              aria-pressed={grupo === item.id}
              onClick={() => setGrupo(item.id)}
            >
              {item.label}
            </Button>
          ))}
        </div>

        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }} role="group" aria-label="Métrica del gráfico">
          {(
            [
              { id: 'growth', label: 'Crecimiento PIB (%)' },
              { id: 'inflation', label: 'Inflación (%)' },
              { id: 'gdpPerCapita', label: 'PIB per cápita (USD)' },
            ] as const
          ).map((item) => (
            <Button
              key={item.id}
              size="sm"
              variant={vista === item.id ? 'solid' : 'ghost'}
              aria-pressed={vista === item.id}
              onClick={() => setVista(item.id)}
            >
              {item.label}
            </Button>
          ))}
        </div>
      </div>

      {chartSource.length > 0 && (
        <section className={styles.card}>
          <h2 className={styles.cardTitle}>
            <BarIcon size={18} />
            {vista === 'growth'
              ? 'Comparativa: Crecimiento del PIB (% anual)'
              : vista === 'inflation'
                ? 'Comparativa: Inflación anual (%)'
                : 'Comparativa: PIB per cápita (USD actuales)'}
          </h2>
          <div style={{ height: 260 }}>
            <Bar data={chartData} options={chartOptions} />
          </div>
        </section>
      )}

      <div className={styles.dashboardGrid}>
        <TableCard
          title="Producto Interno Bruto (PIB)"
          icon={<DollarIcon size={18} />}
          valueHeader="PIB (Miles de Millones USD)"
          rows={gdpVisibles}
          paises={paises}
          formatter={formatMilesDeMillones}
        />
        <TableCard
          title="Crecimiento Real del PIB"
          icon={<GlobeIcon size={18} />}
          valueHeader="Variación (% anual)"
          rows={growthVisibles}
          paises={paises}
          formatter={formatPercent}
        />
        <TableCard
          title="PIB per Cápita"
          icon={<DollarIcon size={18} />}
          valueHeader="USD por habitante"
          rows={perCapitaVisibles}
          paises={paises}
          formatter={formatUsd}
        />
        <TableCard
          title="Inflación Anual (Precios al Consumidor)"
          icon={<TrendingIcon size={18} />}
          valueHeader="Inflación (%)"
          rows={inflationVisibles}
          paises={paises}
          formatter={formatPercent}
        />
      </div>
    </div>
  );
}

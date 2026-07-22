import { getIcon } from '@/lib/icon-map';
import styles from './page.module.css';

export const metadata = {
  title: 'Economía Mundial',
  description: 'Perspectiva macroeconómica global y ranking comparativo de países con datos del Banco Mundial.',
};

// Map de países a su bandera para la interfaz
const FLAGS: Record<string, string> = {
  'PE': '🇵🇪',
  'CL': '🇨🇱',
  'CO': '🇨🇴',
  'MX': '🇲🇽',
  'US': '🇺🇸',
  'AR': '🇦🇷',
  'BR': '🇧🇷',
};

// Formateadores
const formatBillions = (value: number | null) => {
  if (!value) return 'N/D';
  return `$${(value / 1e9).toFixed(1)} B`;
};

const formatPercent = (value: number | null) => {
  if (!value) return 'N/D';
  return `${value.toFixed(2)}%`;
};

async function fetchWorldBankIndicator(indicatorCode: string) {
  // mrnev=1 trae el valor más reciente disponible para cada país
  const url = `https://api.worldbank.org/v2/country/pe;cl;co;mx;ar;br/indicator/${indicatorCode}?format=json&mrnev=1`;
  try {
    const res = await fetch(url, { next: { revalidate: 86400 } }); // Revalida diario (World bank cambia lento)
    const data = await res.json();
    
    // World Bank retorna un array donde index 1 tiene los datos
    if (!data || !data[1]) return [];
    
    return data[1].map((item: any) => ({
      countryId: item.country.id, // Código ISO2 (PE, CL, etc.)
      countryName: item.country.value,
      value: item.value,
      year: item.date
    })).sort((a: any, b: any) => (b.value || 0) - (a.value || 0)); // Sort descending

  } catch (error) {
    console.error('Error fetching World Bank data:', error);
    return [];
  }
}

export default async function EconomiaMundialPage() {
  // NY.GDP.MKTP.CD = PIB (US$ a precios actuales)
  // FP.CPI.TOTL.ZG = Inflación, precios al consumidor (% anual)
  
  const [gdpData, inflationData] = await Promise.all([
    fetchWorldBankIndicator('NY.GDP.MKTP.CD'),
    fetchWorldBankIndicator('FP.CPI.TOTL.ZG')
  ]);

  const GlobeIcon = getIcon('globe');
  const TrendingIcon = getIcon('trending-up');
  const DollarIcon = getIcon('dollar-sign');

  return (
    <main className={styles.container}>
      <header className={styles.header}>
        <GlobeIcon size={48} color="var(--brand)" style={{ marginBottom: 16 }} />
        <h1 className={styles.title}>Perspectiva Mundial</h1>
        <p className={styles.subtitle}>
          Compara el desempeño económico de los principales países de la región utilizando
          datos abiertos, actualizados y en tiempo real del Grupo Banco Mundial.
        </p>
      </header>

      <div className={styles.dashboardGrid}>
        
        {/* Tarjeta de PIB */}
        <section className={styles.card}>
          <h2 className={styles.cardTitle}>
            <DollarIcon size={18} />
            Producto Interno Bruto (PIB)
          </h2>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>País</th>
                <th>Año Ref.</th>
                <th>PIB (Miles de Millones USD)</th>
              </tr>
            </thead>
            <tbody>
              {gdpData.length > 0 ? (
                gdpData.map((row: any) => (
                  <tr key={row.countryId}>
                    <td>
                      <div className={styles.countryRow}>
                        <span className={styles.flag}>{FLAGS[row.countryId] || '🌎'}</span>
                        <span>{row.countryName}</span>
                      </div>
                    </td>
                    <td style={{ color: 'var(--text-muted)' }}>{row.year}</td>
                    <td>{formatBillions(row.value)}</td>
                  </tr>
                ))
              ) : (
                <tr><td colSpan={3}>Error cargando datos...</td></tr>
              )}
            </tbody>
          </table>
        </section>

        {/* Tarjeta de Inflación */}
        <section className={styles.card}>
          <h2 className={styles.cardTitle}>
            <TrendingIcon size={18} />
            Inflación Anual (Precios al Consumidor)
          </h2>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>País</th>
                <th>Año Ref.</th>
                <th>Inflación (%)</th>
              </tr>
            </thead>
            <tbody>
              {inflationData.length > 0 ? (
                inflationData.map((row: any) => (
                  <tr key={row.countryId}>
                    <td>
                      <div className={styles.countryRow}>
                        <span className={styles.flag}>{FLAGS[row.countryId] || '🌎'}</span>
                        <span>{row.countryName}</span>
                      </div>
                    </td>
                    <td style={{ color: 'var(--text-muted)' }}>{row.year}</td>
                    <td>{formatPercent(row.value)}</td>
                  </tr>
                ))
              ) : (
                <tr><td colSpan={3}>Error cargando datos...</td></tr>
              )}
            </tbody>
          </table>
        </section>

      </div>

      <div className={styles.sourceInfo}>
        <p>Datos proporcionados por la API pública del Banco Mundial (World Bank Group).</p>
        <p>Los valores corresponden al último año con registro oficial disponible ("Most Recent Non-Empty Value").</p>
      </div>
    </main>
  );
}

import Image from 'next/image';
import { cacheLife } from 'next/cache';
import { getIcon } from '@/lib/icon-map';
import styles from './page.module.css';

// Los iconos se resuelven a nivel de módulo: llamar a getIcon() dentro del
// render crea un componente nuevo en cada pasada, lo que rompe la
// reconciliación de React (regla react-hooks/static-components).
const TrendingIcon = getIcon('trending-up');
const DollarIcon = getIcon('dollar-sign');

export const metadata = {
  title: 'Economía Mundial',
  description: 'Perspectiva macroeconómica global y ranking comparativo de países con datos del Banco Mundial.',
};

// Países del panel. El orden aquí define el de la consulta; la tabla se
// reordena luego por valor. 'US' estaba en el mapa de banderas pero nunca se
// pedía a la API, así que era una entrada muerta.
const PAISES: Record<string, string> = {
  PE: '🇵🇪',
  CL: '🇨🇱',
  CO: '🇨🇴',
  MX: '🇲🇽',
  AR: '🇦🇷',
  BR: '🇧🇷',
};

const CODIGOS_PAIS = Object.keys(PAISES).map((c) => c.toLowerCase()).join(';');

// Formateadores.
//
// Ojo con `if (!value)`: 0 es un valor perfectamente válido para ambos
// indicadores (una inflación de 0.00% es un dato, no un fallo) y se estaba
// mostrando como 'N/D'. La comprobación correcta es contra null/undefined.
//
// Y `B`: en español un billón son 10¹², no 10⁹. La cifra está en miles de
// millones, así que se etiqueta como tal en vez de con una «B» que en un sitio
// de economía en español se lee mil veces más grande de lo que es.
const formatMilesDeMillones = (value: number | null) => {
  if (value == null) return 'N/D';
  return `$${(value / 1e9).toLocaleString('es-PE', { maximumFractionDigits: 1 })} mil M`;
};

const formatPercent = (value: number | null) => {
  if (value == null) return 'N/D';
  return `${value.toLocaleString('es-PE', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}%`;
};

interface WorldBankRow {
  countryId: string;
  countryName: string;
  value: number | null;
  year: string;
}

/** Forma cruda de la respuesta del Banco Mundial (data[1] es el array de filas). */
interface WorldBankApiRow {
  country: { id: string; value: string };
  value: number | null;
  date: string;
}

/**
 * Serie del Banco Mundial. Si la API falla devuelve `[]` y la página lo dice:
 * antes caía a un array de cifras inventadas indistinguibles de las reales,
 * lo que convertía un fallo de red en desinformación silenciosa.
 */
async function fetchWorldBankIndicator(indicatorCode: string): Promise<WorldBankRow[]> {
  'use cache';
  cacheLife('days');

  // `mrnev=1` = most recent non-empty value: el Banco Mundial devuelve, por
  // cada país, su último dato disponible con su año. Antes esto era
  // `date=2022` fijo, así que la página mostraba cifras de 2022 de forma
  // indefinida y el pie afirmaba que era "el último cierre comparable".
  const url = `https://api.worldbank.org/v2/country/${CODIGOS_PAIS}/indicator/${indicatorCode}?format=json&mrnev=1`;

  try {
    const res = await fetch(url, {
      // El resultado se cachea un día entero: vale más esperar un poco que
      // renderizar la tabla vacía porque el Banco Mundial tardó 4 segundos.
      signal: AbortSignal.timeout(8000),
      headers: { Accept: 'application/json' },
    });

    if (!res.ok) return [];

    const data = JSON.parse(await res.text());

    // World Bank retorna un array donde index 1 tiene los datos
    if (!Array.isArray(data) || !Array.isArray(data[1])) return [];

    return (data[1] as WorldBankApiRow[])
      .map((item) => ({
        countryId: item.country.id,
        countryName: item.country.value,
        value: item.value,
        year: item.date,
      }))
      .sort((a, b) => (b.value ?? 0) - (a.value ?? 0));
  } catch (error) {
    console.error(`Error fetching World Bank data for ${indicatorCode}:`, error);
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

  return (
    <main className={styles.container}>
      <header className={styles.header}>
        <div className={styles.heroIllustration}>
          <Image 
            src="/images/global-macro.jpg" 
            alt="Macroeconomía Global" 
            width={800} 
            height={450} 
            className={styles.heroImage}
            priority
          />
        </div>
        <h1 className={styles.title}>Perspectiva Mundial</h1>
        <p className={styles.subtitle}>
          Compara el desempeño económico de los principales países de la región utilizando
          datos abiertos del Grupo Banco Mundial.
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
                gdpData.map((row) => (
                  <tr key={row.countryId}>
                    <td>
                      <div className={styles.countryRow}>
                        <span className={styles.flag}>{PAISES[row.countryId] || '🌎'}</span>
                        <span>{row.countryName}</span>
                      </div>
                    </td>
                    <td style={{ color: 'var(--text-muted)' }}>{row.year}</td>
                    <td>{formatMilesDeMillones(row.value)}</td>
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
                inflationData.map((row) => (
                  <tr key={row.countryId}>
                    <td>
                      <div className={styles.countryRow}>
                        <span className={styles.flag}>{PAISES[row.countryId] || '🌎'}</span>
                        <span>{row.countryName}</span>
                      </div>
                    </td>
                    <td style={{ color: 'var(--text-muted)' }}>{row.year}</td>
                    <td>{formatPercent(row.value)}</td>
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

      </div>

      <div className={styles.sourceInfo}>
        <p>Datos proporcionados por la API pública del Banco Mundial (World Bank Group).</p>
        <p>
          Cada fila muestra el último dato disponible para ese país, con su año de referencia en la columna
          &quot;Año Ref.&quot;. El Banco Mundial no cierra todos los países a la vez, así que los años pueden
          diferir entre filas.
        </p>
      </div>
    </main>
  );
}

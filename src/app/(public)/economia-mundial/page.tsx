import Image from 'next/image';
import { cacheLife } from 'next/cache';
import {
  EconomiaMundialDashboard,
  type PaisMeta,
  type WorldBankRow,
} from '@/components/content/EconomiaMundialDashboard';
import styles from './page.module.css';

export const metadata = {
  title: 'Economía Mundial',
  description:
    'Perspectiva macroeconómica global y ranking comparativo de países (PIB, crecimiento, PIB per cápita e inflación) con datos del Banco Mundial.',
};

const PAISES: Record<string, PaisMeta> = {
  PE: { flag: '🇵🇪', grupo: 'latam' },
  CL: { flag: '🇨🇱', grupo: 'latam' },
  CO: { flag: '🇨🇴', grupo: 'latam' },
  MX: { flag: '🇲🇽', grupo: 'latam' },
  AR: { flag: '🇦🇷', grupo: 'latam' },
  BR: { flag: '🇧🇷', grupo: 'latam' },
  US: { flag: '🇺🇸', grupo: 'global' },
  CN: { flag: '🇨🇳', grupo: 'global' },
  DE: { flag: '🇩🇪', grupo: 'global' },
};

const CODIGOS_PAIS = Object.keys(PAISES)
  .map((c) => c.toLowerCase())
  .join(';');

interface WorldBankApiRow {
  country: { id: string; value: string };
  value: number | null;
  date: string;
}

async function fetchWorldBankIndicator(indicatorCode: string): Promise<WorldBankRow[]> {
  'use cache';
  cacheLife('days');

  const url = `https://api.worldbank.org/v2/country/${CODIGOS_PAIS}/indicator/${indicatorCode}?format=json&mrnev=1`;

  try {
    const res = await fetch(url, {
      signal: AbortSignal.timeout(8000),
      headers: { Accept: 'application/json' },
    });

    if (!res.ok) return [];

    const data = JSON.parse(await res.text());
    if (!Array.isArray(data) || !Array.isArray(data[1])) return [];

    return (data[1] as WorldBankApiRow[])
      .map((item) => ({
        countryId: item.country.id,
        countryName: item.country.value,
        value: item.value,
        year: item.date,
      }))
      .sort((a, b) => (b.value ?? -Infinity) - (a.value ?? -Infinity));
  } catch (error) {
    console.error(`Error fetching World Bank data for ${indicatorCode}:`, error);
    return [];
  }
}

export default async function EconomiaMundialPage() {
  const [gdpData, gdpGrowthData, gdpPerCapitaData, inflationData] = await Promise.all([
    fetchWorldBankIndicator('NY.GDP.MKTP.CD'), // PIB (US$ actuales)
    fetchWorldBankIndicator('NY.GDP.MKTP.KD.ZG'), // Crecimiento del PIB (% anual)
    fetchWorldBankIndicator('NY.GDP.PCAP.CD'), // PIB per cápita (US$ actuales)
    fetchWorldBankIndicator('FP.CPI.TOTL.ZG'), // Inflación al consumidor (% anual)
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
          Compara el desempeño económico de América Latina y las principales economías globales con datos abiertos del
          Grupo Banco Mundial.
        </p>
      </header>

      <EconomiaMundialDashboard
        paises={PAISES}
        gdpData={gdpData}
        gdpGrowthData={gdpGrowthData}
        gdpPerCapitaData={gdpPerCapitaData}
        inflationData={inflationData}
      />

      <div className={styles.sourceInfo}>
        <p>Datos proporcionados por la API pública del Banco Mundial (World Bank Group).</p>
        <p>
          Cada fila muestra el último dato disponible para ese país, con su año de referencia en la columna &quot;Año
          Ref.&quot;. El Banco Mundial no cierra todos los países a la vez, así que los años pueden diferir entre filas.
        </p>
      </div>
    </main>
  );
}

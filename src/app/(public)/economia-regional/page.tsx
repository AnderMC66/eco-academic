import { getIcon } from '@/lib/icon-map';
import { DEPARTAMENTOS } from '@/data/regional/departamentos';
import { ExploradorRegional } from '@/components/content/ExploradorRegional';
import styles from './page.module.css';

export const metadata = {
  title: 'Explorador Regional',
  description:
    'Indicadores económicos y demográficos de los 24 departamentos del Perú y la Provincia Constitucional del Callao: población, aporte al PBI y actividad principal.',
};

const MapIcon = getIcon('map');

/**
 * Server Component: la cabecera y los datos se prerenderizan (antes la página
 * entera era 'use client' y pedía un JSON al montar, así que los buscadores
 * solo veían una tabla vacía). La interactividad vive en ExploradorRegional.
 */
export default function EconomiaRegionalPage() {
  return (
    <main className={styles.container}>
      <header className={styles.header}>
        <MapIcon size={48} color="var(--brand)" style={{ marginBottom: 16 }} />
        <h1 className={styles.title}>Explorador Regional</h1>
        <p className={styles.subtitle}>
          Base de datos &quot;Open Admin Data Perú&quot;. Explora los indicadores económicos y demográficos de los 24
          departamentos y la provincia constitucional del Callao.
        </p>
      </header>

      <ExploradorRegional departamentos={DEPARTAMENTOS} />
    </main>
  );
}

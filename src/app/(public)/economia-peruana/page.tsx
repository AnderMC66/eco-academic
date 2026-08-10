import { cacheLife, cacheTag } from 'next/cache';
import { getCasosPeru } from '@/lib/content';
import { CacheTags } from '@/lib/cache-tags';
import { MarkdownRenderer } from '@/components/content/MarkdownRenderer';
import { getIcon } from '@/lib/icon-map';
import styles from './page.module.css';

export const metadata = {
  title: 'Economía Peruana',
  description: 'Casos aplicados de economía peruana: conceptos económicos explicados a través de la realidad del Perú.',
};

/**
 * Cifras del BCRP. Si la API falla se devuelve `null` por serie y la UI lo
 * dice explícitamente: antes se caía a valores inventados ("3.40", "2.15")
 * presentados como datos en vivo, que en un sitio académico es peor que no
 * mostrar nada.
 */
async function fetchBcrpData(): Promise<{
  dolar: string | null;
  inflacion: string | null;
  tasa: string | null;
}> {
  const fetchSerie = async (url: string): Promise<string | null> => {
    try {
      const res = await fetch(url);
      if (!res.ok) return null;
      const text = await res.text();
      // El API del BCRP a veces devuelve un error HTML de PHP al final del JSON
      const cleanJson = text.split('<br />')[0].split('<font')[0].trim();
      const data = JSON.parse(cleanJson);
      const valor = parseFloat(data.periods[data.periods.length - 1].values[0]);
      return Number.isNaN(valor) ? null : valor.toFixed(2);
    } catch (e) {
      console.error(`[economia-peruana] BCRP ${url}:`, e);
      return null;
    }
  };

  const [dolar, inflacion, tasa] = await Promise.all([
    fetchSerie('https://estadisticas.bcrp.gob.pe/estadisticas/series/api/PD04638PD/json'), // Tipo de Cambio
    fetchSerie('https://estadisticas.bcrp.gob.pe/estadisticas/series/api/PN01273PM/json'), // Inflación
    fetchSerie('https://estadisticas.bcrp.gob.pe/estadisticas/series/api/PD04722MM/json'), // Tasa Referencia
  ]);

  return { dolar, inflacion, tasa };
}

export default async function EconomiaPeruanaPage() {
  'use cache';
  cacheTag(CacheTags.casosPeru);
  cacheLife('hours');

  const casos = await getCasosPeru();
  const bcrpData = await fetchBcrpData();

  // Dentro del scope cacheado la fecha se congela junto al resto de la página
  // y se refresca con ella (perfil `hours`), en vez de romper el prerender.
  const today = new Date().toLocaleDateString('es-PE', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <main style={{ maxWidth: 'var(--container-max)', margin: '0 auto', padding: 'var(--space-16) 24px var(--space-24)' }}>
      
      <header className={styles.newspaperHeader}>
        <h1 className={styles.title}>El Correo<br/>Económico</h1>
        <div className={styles.dateline}>
          <span>Edición Nacional</span>
          <span>{today}</span>
          <span>Casos Aplicados</span>
        </div>
      </header>

      <div className={styles.newspaperLayout}>
        <div className={styles.mainContent}>
          <div className={styles.grid}>
            {casos.map((caso, index) => {
              const Icon = getIcon(caso.icono);
              
              // Lógica de layout: 1ro es featured, 2do es secondary, los demás standard
              let articleClass = styles.standard;
              if (index === 0) articleClass = styles.featured;
              else if (index === 1) articleClass = styles.secondary;

              return (
                <article key={caso.slug} className={`${styles.article} ${articleClass}`}>
                  <span className={styles.eyebrow}>{caso.eyebrow}</span>
                  <h2 className={styles.headline}>{caso.titulo}</h2>
                  
                  <div className={styles.bodyText}>
                    <MarkdownRenderer>{caso.cuerpoMd}</MarkdownRenderer>
                  </div>

                  {caso.conceptoAplicado && (
                    <div className={styles.conceptTag}>
                      <Icon size={14} />
                      <span>{caso.conceptoAplicado}</span>
                    </div>
                  )}

                  {caso.pregunta && (
                    <div className={styles.questionBox}>
                      {caso.pregunta}
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>

        {/* Barra lateral: Mercados y Cifras */}
        <aside className={styles.sidebar}>
          <div className={styles.widget}>
            <h3 className={styles.widgetTitle}>Cifras BCRP</h3>
            <div className={styles.marketItem}>
              <span className={styles.marketName}>Tipo de Cambio</span>
              <div>
                <span className={styles.marketValue}>
                  {bcrpData.dolar ? `S/ ${bcrpData.dolar}` : 'No disponible'}
                </span>
              </div>
            </div>
            <div className={styles.marketItem}>
              <span className={styles.marketName}>Inflación (Anual)</span>
              <div>
                <span className={styles.marketValue}>
                  {bcrpData.inflacion ? `${bcrpData.inflacion}%` : 'No disponible'}
                </span>
              </div>
            </div>
            <div className={styles.marketItem}>
              <span className={styles.marketName}>Tasa de Interés</span>
              <div>
                <span className={styles.marketValue}>
                  {bcrpData.tasa ? `${bcrpData.tasa}%` : 'No disponible'}
                </span>
              </div>
            </div>
            <p className={styles.widgetFootnote}>
              Fuente: series estadísticas del BCRP. Última lectura publicada de cada serie.
            </p>
          </div>

          <div className={styles.widget}>
            <h3 className={styles.widgetTitle}>Conceptos de esta edición</h3>
            {casos
              .filter((caso) => caso.conceptoAplicado)
              .map((caso) => (
                <div key={`concepto-${caso.slug}`} className={styles.marketItem}>
                  <span className={styles.marketName}>{caso.conceptoAplicado}</span>
                </div>
              ))}
          </div>
        </aside>
      </div>
    </main>
  );
}

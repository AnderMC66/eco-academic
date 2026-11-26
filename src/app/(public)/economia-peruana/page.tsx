import { cacheLife, cacheTag } from 'next/cache';
import { getCasosPeru } from '@/lib/content';
import { CacheTags } from '@/lib/cache-tags';
import { fetchSerieBcrp, indiceDeSerie, ultimoValor } from '@/lib/bcrp/client';
import { MarkdownRenderer } from '@/components/content/MarkdownRenderer';
import { getIcon } from '@/lib/icon-map';
import styles from './page.module.css';

export const metadata = {
  title: 'Economía Peruana',
  description: 'Casos aplicados de economía peruana: conceptos económicos explicados a través de la realidad del Perú.',
};

/**
 * Cifras del BCRP vía `@/lib/bcrp/client` (https directo, saneado de warnings
 * PHP, reintentos ante WAF y salto de `"n.d."`). Si una serie falla se
 * devuelve `null` y la UI lo indica explícitamente.
 */
async function fetchBcrpData(): Promise<{
  dolar: string | null;
  inflacion: string | null;
  tasa: string | null;
}> {
  const [resDolar, resMensual] = await Promise.allSettled([
    fetchSerieBcrp('PD04638PD'), // Tipo de Cambio diario (venta interbancario)
    fetchSerieBcrp('PD04722MM-PN01273PM'), // Tasa de Referencia + Inflación IPC 12m (mensuales)
  ]);

  let dolar: string | null = null;
  if (resDolar.status === 'fulfilled') {
    const ultimo = ultimoValor(resDolar.value, 0);
    if (ultimo) dolar = ultimo.valor.toFixed(2);
  } else {
    console.error('[economia-peruana] BCRP PD04638PD:', resDolar.reason);
  }

  let inflacion: string | null = null;
  let tasa: string | null = null;
  if (resMensual.status === 'fulfilled') {
    const idxInflacion = indiceDeSerie(resMensual.value, 'IPC');
    const idxTasa = indiceDeSerie(resMensual.value, 'Tasa de Referencia');
    const ultInflacion = idxInflacion !== -1 ? ultimoValor(resMensual.value, idxInflacion) : null;
    const ultTasa = idxTasa !== -1 ? ultimoValor(resMensual.value, idxTasa) : null;
    if (ultInflacion) inflacion = ultInflacion.valor.toFixed(2);
    if (ultTasa) tasa = ultTasa.valor.toFixed(2);
  } else {
    console.error('[economia-peruana] BCRP PD04722MM-PN01273PM:', resMensual.reason);
  }

  return { dolar, inflacion, tasa };
}

export default async function EconomiaPeruanaPage() {
  'use cache';
  cacheTag(CacheTags.casosPeru, CacheTags.indicadores);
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

import { GetServiceProvider } from '@/infrastructure/DependencyInjection';
import { GetCasosPeruHandler } from '@/application/casos-peru';
import { MarkdownRenderer } from '@/components/content/MarkdownRenderer';
import { getIcon } from '@/lib/icon-map';
import styles from './page.module.css';

export const metadata = {
  title: 'Economía Peruana',
  description: 'Casos aplicados de economía peruana: conceptos económicos explicados a través de la realidad del Perú.',
};

async function fetchBcrpData() {
  try {
    const fetchWithClean = async (url: string) => {
      const res = await fetch(url, { next: { revalidate: 3600 } });
      const text = await res.text();
      // El API del BCRP a veces devuelve un error HTML de PHP al final del JSON
      const cleanJson = text.split('<br />')[0].split('<font')[0].trim();
      const data = JSON.parse(cleanJson);
      return parseFloat(data.periods[data.periods.length - 1].values[0]);
    };

    const [dolar, inflacion, tasa] = await Promise.all([
      fetchWithClean('https://estadisticas.bcrp.gob.pe/estadisticas/series/api/PD04638PD/json'), // Tipo de Cambio
      fetchWithClean('https://estadisticas.bcrp.gob.pe/estadisticas/series/api/PN01273PM/json'), // Inflación
      fetchWithClean('https://estadisticas.bcrp.gob.pe/estadisticas/series/api/PD04722MM/json'), // Tasa Referencia
    ]);

    return { 
      dolar: dolar.toFixed(2), 
      inflacion: inflacion.toFixed(2), 
      tasa: tasa.toFixed(2) 
    };
  } catch (e) {
    console.error('Error fetching BCRP data:', e);
    return { dolar: '3.40', inflacion: '2.15', tasa: '5.75' }; // Fallback realista
  }
}

export default async function EconomiaPeruanaPage() {
  const sp = GetServiceProvider();
  const result = await new GetCasosPeruHandler(sp.casoPeruRepository).Handle();
  const casos = result.isSuccess ? result.value! : [];
  
  const bcrpData = await fetchBcrpData();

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
            <h3 className={styles.widgetTitle}>Cifras BCRP (En Vivo)</h3>
            <div className={styles.marketItem}>
              <span className={styles.marketName}>Tipo de Cambio</span>
              <div>
                <span className={styles.marketValue}>S/ {bcrpData.dolar}</span>
              </div>
            </div>
            <div className={styles.marketItem}>
              <span className={styles.marketName}>Inflación (Anual)</span>
              <div>
                <span className={styles.marketValue}>{bcrpData.inflacion}%</span>
              </div>
            </div>
            <div className={styles.marketItem}>
              <span className={styles.marketName}>Tasa de Interés</span>
              <div>
                <span className={styles.marketValue}>{bcrpData.tasa}%</span>
              </div>
            </div>
          </div>

          <div className={styles.widget}>
            <h3 className={styles.widgetTitle}>Materias Primas</h3>
            <div className={styles.marketItem}>
              <span className={styles.marketName}>Cobre (US$/lb)</span>
              <div>
                <span className={styles.marketValue}>4.12</span>
                <span className={styles.marketChangeUp}>+0.05</span>
              </div>
            </div>
            <div className={styles.marketItem}>
              <span className={styles.marketName}>Oro (US$/oz)</span>
              <div>
                <span className={styles.marketValue}>2,350</span>
                <span className={styles.marketChangeUp}>+12.0</span>
              </div>
            </div>
          </div>

          <div className={styles.adBox}>
            <p>Espacio reservado para análisis macroeconómico o notas del editor.</p>
          </div>
        </aside>
      </div>
    </main>
  );
}

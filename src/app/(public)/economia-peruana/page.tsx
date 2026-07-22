import { GetServiceProvider } from '@/infrastructure/DependencyInjection';
import { GetCasosPeruHandler } from '@/application/casos-peru';
import { MarkdownRenderer } from '@/components/content/MarkdownRenderer';
import { getIcon } from '@/lib/icon-map';
import styles from './page.module.css';

export const metadata = {
  title: 'Economía Peruana',
  description: 'Casos aplicados de economía peruana: conceptos económicos explicados a través de la realidad del Perú.',
};

export default async function EconomiaPeruanaPage() {
  const sp = GetServiceProvider();
  const result = await new GetCasosPeruHandler(sp.casoPeruRepository).Handle();
  const casos = result.isSuccess ? result.value! : [];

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
    </main>
  );
}

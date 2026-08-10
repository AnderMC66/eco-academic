import { createElement } from 'react';
import { notFound } from 'next/navigation';
import { getMateriaSlugsParaPrerender, getMateriaBySlug, getTemasByMateria } from '@/lib/content';
import { Card, MicroLabel } from '@/components/ui';
import { MarkdownRenderer } from '@/components/content/MarkdownRenderer';
import { getIcon } from '@/lib/icon-map';
import { HERRAMIENTAS_REGISTRY } from '@/components/tools/registry';
import { SITE_URL } from '@/lib/site';

interface MateriaPageParams {
  params: Promise<{ slug: string }>;
}

/**
 * Prerenderiza una página por materia. Además de la ganancia obvia de
 * rendimiento, con Cache Components esto es lo que permite que `params` deje
 * de contar como dato de request y la ruta entre al shell estático.
 */
export async function generateStaticParams() {
  const slugs = await getMateriaSlugsParaPrerender();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: MateriaPageParams) {
  const { slug } = await params;
  const materia = await getMateriaBySlug(slug);
  if (!materia) return { title: 'Materia' };

  return {
    title: materia.nombre,
    description: materia.descripcion,
    alternates: { canonical: `${SITE_URL}/materias/${materia.slug}` },
    openGraph: {
      title: materia.nombre,
      description: materia.descripcion,
      url: `${SITE_URL}/materias/${materia.slug}`,
      type: 'article',
    },
  };
}

export default async function MateriaPage({ params }: MateriaPageParams) {
  const { slug } = await params;

  const materia = await getMateriaBySlug(slug);
  if (!materia) {
    notFound();
  }

  const temas = await getTemasByMateria(materia.id);

  return (
    <main style={{ maxWidth: 'var(--container-max)', margin: '0 auto', padding: 'var(--space-16) 24px var(--space-24)' }}>
      <section style={{ marginBottom: 'var(--space-16)' }}>
        {createElement(getIcon(materia.icono), { size: 40, color: materia.color })}
        <h1
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'var(--text-display)',
            marginTop: 12,
          }}
        >
          {materia.nombre}
        </h1>
        <p style={{ marginTop: 8, color: 'var(--text-muted)', maxWidth: '60ch' }}>{materia.descripcion}</p>
      </section>

      {temas.map((tema) => (
        <section key={tema.id} id={tema.slug} style={{ marginBottom: 'var(--space-16)' }}>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-xl)', marginBottom: 12 }}>
            {tema.titulo}
          </h2>
          <MarkdownRenderer>{tema.bodyMd}</MarkdownRenderer>

          {tema.tieneHerramienta && tema.herramientaRef && HERRAMIENTAS_REGISTRY[tema.herramientaRef] && (
            <Card style={{ marginTop: 16 }}>
              <MicroLabel>Herramienta interactiva</MicroLabel>
              <div style={{ marginTop: 12 }}>{createElement(HERRAMIENTAS_REGISTRY[tema.herramientaRef])}</div>
            </Card>
          )}
        </section>
      ))}
    </main>
  );
}

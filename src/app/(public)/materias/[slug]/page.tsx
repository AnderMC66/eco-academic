import { createElement } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getMateriaSlugsParaPrerender, getMateriaBySlug, getMaterias, getTemasByMateria } from '@/lib/content';
import { Button, Card, MicroLabel } from '@/components/ui';
import { MarkdownRenderer } from '@/components/content/MarkdownRenderer';
import { MateriaIndiceProgreso, TemaCompletadoButton } from '@/components/content/MateriaProgreso';
import { getIcon } from '@/lib/icon-map';
import { HERRAMIENTAS_REGISTRY } from '@/components/tools/registry';
import { SITE_URL } from '@/lib/site';

interface MateriaPageParams {
  params: Promise<{ slug: string }>;
}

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

  const [temas, todasMaterias] = await Promise.all([getTemasByMateria(materia.id), getMaterias()]);
  const idxActual = todasMaterias.findIndex((m) => m.slug === materia.slug);
  const materiaAnterior = idxActual > 0 ? todasMaterias[idxActual - 1] : null;
  const materiaSiguiente = idxActual !== -1 && idxActual + 1 < todasMaterias.length ? todasMaterias[idxActual + 1] : null;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Course',
    name: materia.nombre,
    description: materia.descripcion,
    url: `${SITE_URL}/materias/${materia.slug}`,
    inLanguage: 'es',
    provider: {
      '@type': 'EducationalOrganization',
      name: 'EconoAcadémica',
      url: SITE_URL,
    },
    hasPart: temas.map((t) => ({
      '@type': 'LearningResource',
      name: t.titulo,
      url: `${SITE_URL}/materias/${materia.slug}#${t.slug}`,
    })),
  };

  return (
    <main style={{ maxWidth: 'var(--container-max)', margin: '0 auto', padding: 'var(--space-16) 24px var(--space-24)' }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <nav aria-label="Migas de pan" style={{ marginBottom: 24, fontSize: 13 }}>
        <Link href="/#materias" style={{ color: 'var(--text-muted)' }}>
          ← Materias
        </Link>
      </nav>

      <section style={{ marginBottom: 'var(--space-12)' }}>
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

      <MateriaIndiceProgreso
        materiaSlug={materia.slug}
        temas={temas.map((t) => ({ id: t.id, slug: t.slug, titulo: t.titulo }))}
      />

      {temas.map((tema) => (
        <section key={tema.id} id={tema.slug} style={{ marginBottom: 'var(--space-16)', scrollMarginTop: 88 }}>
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

          <TemaCompletadoButton materiaSlug={materia.slug} temaSlug={tema.slug} />
        </section>
      ))}

      {(materiaAnterior || materiaSiguiente) && (
        <nav
          aria-label="Navegación entre materias"
          style={{
            marginTop: 'var(--space-12)',
            paddingTop: 'var(--space-8)',
            borderTop: '1px solid var(--border-soft)',
            display: 'flex',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 12,
          }}
        >
          <div>
            {materiaAnterior && (
              <Button href={`/materias/${materiaAnterior.slug}`} variant="outline">
                ← {materiaAnterior.nombre}
              </Button>
            )}
          </div>
          <div>
            {materiaSiguiente && (
              <Button href={`/materias/${materiaSiguiente.slug}`} variant="solid">
                {materiaSiguiente.nombre} →
              </Button>
            )}
          </div>
        </nav>
      )}
    </main>
  );
}

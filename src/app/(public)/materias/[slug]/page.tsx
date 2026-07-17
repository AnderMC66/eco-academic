import { createElement } from 'react';
import { notFound } from 'next/navigation';
import { GetServiceProvider } from '@/infrastructure/DependencyInjection';
import { GetMateriaBySlugHandler } from '@/application/materias';
import { GetTemasByMateriaHandler } from '@/application/temas';
import { Card, MicroLabel } from '@/components/ui';
import { MarkdownRenderer } from '@/components/content/MarkdownRenderer';
import { getIcon } from '@/lib/icon-map';
import { HERRAMIENTAS_REGISTRY } from '@/components/tools/registry';

interface MateriaPageParams {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: MateriaPageParams) {
  const { slug } = await params;
  const sp = GetServiceProvider();
  const result = await new GetMateriaBySlugHandler(sp.materiaRepository).Handle({ slug });
  if (!result.isSuccess) return { title: 'Materia' };

  return { title: result.value!.nombre, description: result.value!.descripcion };
}

export default async function MateriaPage({ params }: MateriaPageParams) {
  const { slug } = await params;
  const sp = GetServiceProvider();

  const materiaResult = await new GetMateriaBySlugHandler(sp.materiaRepository).Handle({ slug });
  if (materiaResult.isFailure) {
    notFound();
  }
  const materia = materiaResult.value!;

  const temasResult = await new GetTemasByMateriaHandler(sp.temaRepository).Handle({ materiaId: materia.id });
  const temas = temasResult.isSuccess ? temasResult.value! : [];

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

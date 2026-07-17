import { GetServiceProvider } from '@/infrastructure/DependencyInjection';
import { GetRecursosHandler } from '@/application/recursos';
import { MicroLabel } from '@/components/ui';
import { RecursosList } from '@/components/content/RecursosList';

export const metadata = {
  title: 'Recursos',
  description: 'Biblioteca de recursos gratuitos para aprender economía: libros, artículos, datos y herramientas recomendadas.',
};

export default async function RecursosPage() {
  const handler = new GetRecursosHandler(
    GetServiceProvider().categoriaRecursoRepository,
    GetServiceProvider().recursoRepository,
  );
  const result = await handler.Handle();

  const grupos = (result.isSuccess ? result.value! : []).map(({ categoria, recursos }) => ({
    slug: categoria.slug,
    nombre: categoria.nombre,
    icono: categoria.icono,
    recursos: recursos.map((recurso) => ({
      id: recurso.id,
      titulo: recurso.titulo,
      tag: recurso.tag,
      descripcion: recurso.descripcion,
      highlightLabel: recurso.highlightLabel ?? null,
      highlightValue: recurso.highlightValue ?? null,
      urlExterna: recurso.urlExterna,
      icono: recurso.icono,
    })),
  }));

  return (
    <main style={{ maxWidth: 'var(--container-max)', margin: '0 auto', padding: 'var(--space-16) 24px var(--space-24)' }}>
      <MicroLabel>Biblioteca</MicroLabel>
      <h1
        style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'var(--text-display)',
          marginTop: 8,
          marginBottom: 32,
        }}
      >
        Recursos
      </h1>

      {grupos.length === 0 ? (
        <p style={{ color: 'var(--text-muted)' }}>No hay recursos disponibles todavía.</p>
      ) : (
        <RecursosList grupos={grupos} />
      )}
    </main>
  );
}

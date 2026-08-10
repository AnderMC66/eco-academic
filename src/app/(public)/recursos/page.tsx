import { getRecursosPorCategoria } from '@/lib/content';
import { MicroLabel } from '@/components/ui';
import { RecursosList } from '@/components/content/RecursosList';

export const metadata = {
  title: 'Recursos',
  description: 'Biblioteca de recursos gratuitos para aprender economía: libros, artículos, datos y herramientas recomendadas.',
};

export default async function RecursosPage() {
  const grupos = await getRecursosPorCategoria();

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

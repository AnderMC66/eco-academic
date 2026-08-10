import { getPensamientoEventos } from '@/lib/content';
import { MicroLabel } from '@/components/ui';
import { TimelinePensamiento } from '@/components/content/TimelinePensamiento';

export const metadata = {
  title: 'Pensamiento Económico',
  description:
    '400 años de ideas económicas: línea de tiempo de las escuelas de pensamiento, desde los clásicos hasta los debates actuales.',
};

export default async function PensamientoEconomicoPage() {
  const eventos = await getPensamientoEventos();

  return (
    <main style={{ maxWidth: 'var(--container-max)', margin: '0 auto', padding: 'var(--space-16) 24px var(--space-24)' }}>
      <MicroLabel>Historia de las ideas</MicroLabel>
      <h1
        style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'var(--text-display)',
          marginTop: 8,
          marginBottom: 16,
          textAlign: 'center',
        }}
      >
        Línea de Tiempo del Pensamiento Económico
      </h1>
      <p style={{ textAlign: 'center', color: 'var(--text-muted)', maxWidth: '60ch', margin: '0 auto 8px' }}>
        400 años de ideas: cada escuela respondió a los problemas de su época, y todas siguen vivas en los debates de
        hoy.
      </p>

      {eventos.length === 0 ? (
        <p style={{ color: 'var(--text-muted)', textAlign: 'center', marginTop: 32 }}>
          No hay eventos disponibles todavía.
        </p>
      ) : (
        <TimelinePensamiento eventos={eventos} />
      )}
    </main>
  );
}

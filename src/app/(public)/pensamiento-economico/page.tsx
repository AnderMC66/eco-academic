import { GetServiceProvider } from '@/infrastructure/DependencyInjection';
import { GetPensamientoEventosHandler } from '@/application/pensamiento-economico';
import { MicroLabel } from '@/components/ui';
import { TimelinePensamiento } from '@/components/content/TimelinePensamiento';

export const metadata = {
  title: 'Pensamiento Económico',
  description:
    '400 años de ideas económicas: línea de tiempo de las escuelas de pensamiento, desde los clásicos hasta los debates actuales.',
};

export default async function PensamientoEconomicoPage() {
  const handler = new GetPensamientoEventosHandler(GetServiceProvider().pensamientoEventoRepository);
  const result = await handler.Handle({});

  // Aplanar: son Server -> Client boundary y las entidades de dominio son
  // instancias de clase, que Next.js no permite pasar a un 'use client'.
  const eventos = (result.isSuccess ? result.value! : []).map((evento) => ({
    id: evento.id,
    escuela: evento.escuela,
    periodo: evento.periodo,
    titulo: evento.titulo,
    cuerpoMd: evento.cuerpoMd,
    cita: evento.cita ?? null,
    figuras: evento.figuras.map((figura) => ({
      nombre: figura.nombre,
      economistaSlug: figura.economista_slug,
    })),
  }));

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

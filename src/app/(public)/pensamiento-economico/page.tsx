import { GetServiceProvider } from '@/infrastructure/DependencyInjection';
import { GetPensamientoEventosHandler } from '@/application/pensamiento-economico';
import { Card, Tag, MicroLabel } from '@/components/ui';
import { MarkdownRenderer } from '@/components/content/MarkdownRenderer';

export const metadata = { title: 'Pensamiento Económico' };

export default async function PensamientoEconomicoPage() {
  const handler = new GetPensamientoEventosHandler(GetServiceProvider().pensamientoEventoRepository);
  const result = await handler.Handle({});

  const eventos = result.isSuccess ? result.value! : [];

  return (
    <main style={{ maxWidth: 'var(--container-max)', margin: '0 auto', padding: 'var(--space-16) 24px var(--space-24)' }}>
      <MicroLabel>Historia de las ideas</MicroLabel>
      <h1
        style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'var(--text-display)',
          marginTop: 8,
          marginBottom: 32,
        }}
      >
        Pensamiento Económico
      </h1>

      {eventos.length === 0 && (
        <p style={{ color: 'var(--text-muted)' }}>No hay eventos disponibles todavía.</p>
      )}

      <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
        {eventos.map((evento) => (
          <Card key={evento.id}>
            <MicroLabel variant="plain">{evento.periodo}</MicroLabel>
            <div style={{ marginTop: 8, marginBottom: 12 }}>
              <Tag>{evento.escuela}</Tag>
            </div>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-lg)' }}>{evento.titulo}</h2>
            <div style={{ marginTop: 12 }}>
              <MarkdownRenderer>{evento.cuerpoMd}</MarkdownRenderer>
            </div>
            {evento.cita && (
              <blockquote
                style={{
                  marginTop: 12,
                  paddingLeft: 16,
                  borderLeft: '2px solid var(--brand)',
                  color: 'var(--text-muted)',
                  fontStyle: 'italic',
                }}
              >
                {evento.cita}
              </blockquote>
            )}
            {evento.figuras.length > 0 && (
              <p style={{ marginTop: 12, fontSize: 12, color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
                {evento.figuras.map((figura) => figura.nombre).join(' · ')}
              </p>
            )}
          </Card>
        ))}
      </div>
    </main>
  );
}

import { GetServiceProvider } from '@/infrastructure/DependencyInjection';
import { GetRecursosHandler } from '@/application/recursos';
import { Card, Tag, StatBlock, MicroLabel } from '@/components/ui';
import { getIcon } from '@/lib/icon-map';

export const metadata = { title: 'Recursos' };

export default async function RecursosPage() {
  const handler = new GetRecursosHandler(
    GetServiceProvider().categoriaRecursoRepository,
    GetServiceProvider().recursoRepository,
  );
  const result = await handler.Handle();

  const grupos = result.isSuccess ? result.value! : [];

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

      {grupos.length === 0 && <p style={{ color: 'var(--text-muted)' }}>No hay recursos disponibles todavía.</p>}

      {grupos.map(({ categoria, recursos }) => {
        const CategoriaIcon = getIcon(categoria.icono);
        return (
          <section key={categoria.id} style={{ marginBottom: 40 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
              <CategoriaIcon size={20} color="var(--brand)" />
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-xl)' }}>{categoria.nombre}</h2>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 16 }}>
              {recursos.map((recurso) => {
                const RecursoIcon = getIcon(recurso.icono);
                return (
                  <Card key={recurso.id} hover>
                    <RecursoIcon size={20} />
                    <div style={{ marginTop: 10, marginBottom: 8 }}>
                      <Tag>{recurso.tag}</Tag>
                    </div>
                    <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-lg)' }}>{recurso.titulo}</h3>
                    <p style={{ marginTop: 8, fontSize: 13, color: 'var(--text-muted)' }}>{recurso.descripcion}</p>
                    {recurso.highlightLabel && recurso.highlightValue && (
                      <div style={{ marginTop: 12 }}>
                        <StatBlock label={recurso.highlightLabel} value={recurso.highlightValue} size="sm" />
                      </div>
                    )}
                    <a
                      href={recurso.urlExterna}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        display: 'inline-block',
                        marginTop: 14,
                        fontSize: 13,
                        color: 'var(--brand)',
                        fontWeight: 600,
                      }}
                    >
                      Ver recurso →
                    </a>
                  </Card>
                );
              })}
            </div>
          </section>
        );
      })}
    </main>
  );
}

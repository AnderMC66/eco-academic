import { GetServiceProvider } from '@/infrastructure/DependencyInjection';
import { GetEconomistasHandler } from '@/application/economistas';
import { Card, MicroLabel, Tag } from '@/components/ui';
import { MarkdownRenderer } from '@/components/content/MarkdownRenderer';
import { getIcon } from '@/lib/icon-map';

export const metadata = { title: 'Economistas' };

function rangoAnios(nacimiento?: number | null, fallecimiento?: number | null) {
  if (!nacimiento) return null;
  if (!fallecimiento) return `${nacimiento} – presente`;
  return `${nacimiento} – ${fallecimiento}`;
}

export default async function EconomistasPage() {
  const sp = GetServiceProvider();
  const result = await new GetEconomistasHandler(sp.economistaRepository).Handle();
  const economistas = result.isSuccess ? result.value! : [];

  const UserIcon = getIcon('user');

  return (
    <main style={{ maxWidth: 'var(--container-max)', margin: '0 auto', padding: 'var(--space-16) 24px var(--space-24)' }}>
      <MicroLabel>Economistas</MicroLabel>
      <h1
        style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'var(--text-display)',
          marginTop: 8,
          marginBottom: 32,
        }}
      >
        Las grandes ideas de la economía
      </h1>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
        {economistas.map((economista) => {
          const anios = rangoAnios(economista.anioNacimiento, economista.anioFallecimiento);
          return (
            <section key={economista.slug} id={economista.slug}>
              <Card cornerAccent>
                <div style={{ display: 'flex', gap: 20, flexWrap: 'wrap' }}>
                  <div
                    style={{
                      width: 96,
                      height: 96,
                      flexShrink: 0,
                      borderRadius: 'var(--radius)',
                      overflow: 'hidden',
                      background: 'var(--surface-well)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    {economista.fotoUrl ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={economista.fotoUrl}
                        alt={economista.nombre}
                        width={96}
                        height={96}
                        style={{ objectFit: 'cover', width: '100%', height: '100%' }}
                      />
                    ) : (
                      <UserIcon size={32} color="var(--text-muted)" />
                    )}
                  </div>

                  <div style={{ flex: 1, minWidth: 240 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
                      <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-xl)' }}>
                        {economista.nombre}
                      </h2>
                      <Tag>{economista.escuela}</Tag>
                    </div>
                    <p style={{ marginTop: 4, fontSize: 13, color: 'var(--text-muted)' }}>
                      {[anios, economista.pais].filter(Boolean).join(' · ')}
                    </p>

                    {economista.cita && (
                      <blockquote
                        style={{
                          marginTop: 16,
                          paddingLeft: 16,
                          borderLeft: '2px solid var(--brand)',
                          fontStyle: 'italic',
                          color: 'var(--text-primary)',
                        }}
                      >
                        “{economista.cita}”
                        {economista.citaAutor && (
                          <footer style={{ marginTop: 4, fontSize: 12, color: 'var(--text-muted)' }}>
                            — {economista.citaAutor}
                          </footer>
                        )}
                      </blockquote>
                    )}
                  </div>
                </div>

                <div style={{ marginTop: 20 }}>
                  <MarkdownRenderer>{economista.biografiaMd}</MarkdownRenderer>
                </div>

                {economista.aportes.length > 0 && (
                  <div style={{ marginTop: 16 }}>
                    <MicroLabel variant="plain">Aportes principales</MicroLabel>
                    <ul style={{ marginTop: 8, paddingLeft: 20 }}>
                      {economista.aportes.map((aporte, i) => (
                        <li key={i} style={{ marginTop: 4, fontSize: 13 }}>
                          {aporte}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {economista.obras.length > 0 && (
                  <p style={{ marginTop: 16, fontSize: 13, color: 'var(--text-muted)' }}>
                    <strong style={{ color: 'var(--text-primary)' }}>Obras: </strong>
                    {economista.obras.join(' · ')}
                  </p>
                )}
              </Card>
            </section>
          );
        })}
      </div>
    </main>
  );
}

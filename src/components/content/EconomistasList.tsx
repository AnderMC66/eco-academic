'use client';

import { useState } from 'react';
import { Card, MicroLabel, Tag, Button } from '@/components/ui';
import { MarkdownRenderer } from './MarkdownRenderer';
import { getIcon } from '@/lib/icon-map';

export interface EconomistaViewModel {
  slug: string;
  nombre: string;
  escuela: string;
  anioNacimiento: number | null;
  anioFallecimiento: number | null;
  pais: string | null;
  fotoUrl: string | null;
  cita: string | null;
  citaAutor: string | null;
  biografiaMd: string;
  aportes: string[];
  obras: string[];
}

const FILTROS = [
  { value: 'todas', label: 'Todas' },
  { value: 'clasica', label: 'Escuela Clásica' },
  { value: 'marxista', label: 'Marxismo' },
  { value: 'keynesiana', label: 'Keynesianismo' },
  { value: 'monetarista', label: 'Monetarismo' },
  { value: 'neoclasica', label: 'Neoclásico' },
];

function rangoAnios(nacimiento?: number | null, fallecimiento?: number | null) {
  if (!nacimiento) return null;
  if (!fallecimiento) return `${nacimiento} – presente`;
  return `${nacimiento} – ${fallecimiento}`;
}

export function EconomistasList({ economistas }: { economistas: EconomistaViewModel[] }) {
  const [filtro, setFiltro] = useState('todas');
  const UserIcon = getIcon('user');
  const visibles = economistas.filter((e) => filtro === 'todas' || e.escuela === filtro);

  return (
    <div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 32 }}>
        {FILTROS.map((f) => (
          <Button
            key={f.value}
            size="sm"
            variant={filtro === f.value ? 'solid' : 'outline'}
            onClick={() => setFiltro(f.value)}
          >
            {f.label}
          </Button>
        ))}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
        {visibles.map((economista) => {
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
    </div>
  );
}

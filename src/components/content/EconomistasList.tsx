'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Card, MicroLabel, Tag, Button } from '@/components/ui';
import { MarkdownRenderer } from './MarkdownRenderer';
import { getIcon } from '@/lib/icon-map';
import { etiquetaEscuela } from '@/lib/escuelas';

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

const UserIcon = getIcon('user');

function rangoAnios(nacimiento?: number | null, fallecimiento?: number | null) {
  if (!nacimiento) return null;
  if (!fallecimiento) return `${nacimiento} – presente`;
  return `${nacimiento} – ${fallecimiento}`;
}

export function EconomistasList({ economistas }: { economistas: EconomistaViewModel[] }) {
  const [filtro, setFiltro] = useState('todas');
  const [busqueda, setBusqueda] = useState('');

  // Los filtros salen de los datos: si el editor añade un economista de una
  // escuela nueva, su filtro aparece solo. La lista fija anterior dejaba
  // fuera 3 de las 8 escuelas del dominio.
  const filtros = useMemo(() => {
    const presentes = [...new Set(economistas.map((e) => e.escuela))].sort((a, b) =>
      etiquetaEscuela(a).localeCompare(etiquetaEscuela(b), 'es'),
    );
    return [
      { value: 'todas', label: 'Todas' },
      ...presentes.map((value) => ({ value, label: etiquetaEscuela(value) })),
    ];
  }, [economistas]);

  const visibles = useMemo(() => {
    const q = busqueda.trim().toLowerCase();
    return economistas.filter((e) => {
      if (filtro !== 'todas' && e.escuela !== filtro) return false;
      if (!q) return true;
      return `${e.nombre} ${e.pais ?? ''} ${e.aportes.join(' ')} ${e.obras.join(' ')}`
        .toLowerCase()
        .includes(q);
    });
  }, [economistas, filtro, busqueda]);

  return (
    <div>
      <div style={{ maxWidth: 420, marginBottom: 20 }}>
        <label htmlFor="buscar-economista" className="sr-only">
          Buscar economista
        </label>
        <input
          id="buscar-economista"
          type="search"
          className="field-input"
          placeholder="Buscar por nombre, país u obra…"
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
        />
      </div>

      <div
        style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 32 }}
        role="group"
        aria-label="Filtrar por escuela de pensamiento"
      >
        {filtros.map((f) => (
          <Button
            key={f.value}
            size="sm"
            variant={filtro === f.value ? 'solid' : 'outline'}
            aria-pressed={filtro === f.value}
            onClick={() => setFiltro(f.value)}
          >
            {f.label}
          </Button>
        ))}
      </div>

      <p style={{ marginBottom: 16, fontSize: 13, color: 'var(--text-muted)' }} aria-live="polite">
        {visibles.length} {visibles.length === 1 ? 'economista' : 'economistas'}
      </p>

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
                      <Image
                        src={economista.fotoUrl}
                        alt={`Retrato de ${economista.nombre}`}
                        width={96}
                        height={96}
                        sizes="96px"
                        style={{ objectFit: 'cover', width: '100%', height: '100%' }}
                      />
                    ) : (
                      <UserIcon size={32} color="var(--text-muted)" aria-hidden="true" />
                    )}
                  </div>

                  <div style={{ flex: 1, minWidth: 240 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
                      <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-xl)' }}>
                        <Link href={`/economistas/${economista.slug}`} className="link-underline">
                          {economista.nombre}
                        </Link>
                      </h2>
                      <Tag>{etiquetaEscuela(economista.escuela)}</Tag>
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

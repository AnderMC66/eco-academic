'use client';

import { useState } from 'react';
import { Card, Tag, MicroLabel } from '@/components/ui';
import { MarkdownRenderer } from '@/components/content/MarkdownRenderer';

interface EscuelaViewModel {
  id: string;
  slug: string;
  nombre: string;
  figuras: string;
  color: string;
  orden: number;
}

interface EscenarioRespuestaViewModel {
  id: string;
  escenarioId: string;
  escuelaId: string;
  diagnosticoMd: string;
  recetaMd: string;
  riesgoMd: string;
  frase: string;
}

interface EscenarioConRespuestasViewModel {
  escenario: {
    id: string;
    slug: string;
    titulo: string;
    descripcion: string;
    orden: number;
  };
  respuestas: EscenarioRespuestaViewModel[];
}

export interface ComparadorEscuelasProps {
  escuelas: EscuelaViewModel[];
  escenarios: EscenarioConRespuestasViewModel[];
}

export function ComparadorEscuelas({ escuelas, escenarios }: ComparadorEscuelasProps) {
  const [activeId, setActiveId] = useState(escenarios[0]?.escenario.id);
  const activo = escenarios.find((e) => e.escenario.id === activeId);

  if (escenarios.length === 0) {
    return <p style={{ color: 'var(--text-muted)' }}>Todavía no hay escenarios cargados.</p>;
  }

  function moverFoco(e: React.KeyboardEvent<HTMLDivElement>) {
    const dir = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    if (dir === 0 || escenarios.length === 0) return;
    e.preventDefault();
    const actual = escenarios.findIndex((item) => item.escenario.id === activeId);
    const siguiente = escenarios[(actual + dir + escenarios.length) % escenarios.length].escenario;
    setActiveId(siguiente.id);
    document.getElementById(`escenario-tab-${siguiente.id}`)?.focus();
  }

  return (
    <div>
      <div
        role="tablist"
        aria-label="Escenarios económicos"
        onKeyDown={moverFoco}
        style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 8 }}
      >
        {escenarios.map(({ escenario }) => {
          const isActive = escenario.id === activeId;
          return (
            <button
              key={escenario.id}
              id={`escenario-tab-${escenario.id}`}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls={`escenario-panel-${escenario.id}`}
              tabIndex={isActive ? 0 : -1}
              onClick={() => setActiveId(escenario.id)}
              style={{
                padding: '10px 18px',
                borderRadius: 'var(--radius)',
                border: '1px solid var(--border-hairline)',
                background: isActive ? 'var(--brand)' : 'transparent',
                color: isActive ? 'var(--brand-foreground)' : 'var(--text-primary)',
                fontWeight: 700,
                fontSize: 13,
                cursor: 'pointer',
              }}
            >
              {escenario.titulo}
            </button>
          );
        })}
      </div>

      {activo && (
        <div role="tabpanel" id={`escenario-panel-${activo.escenario.id}`} aria-labelledby={`escenario-tab-${activo.escenario.id}`}>
          <p style={{ color: 'var(--text-muted)', marginBottom: 24 }}>{activo.escenario.descripcion}</p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {escuelas.map((escuela) => {
              const respuesta = activo.respuestas.find((r) => r.escuelaId === escuela.id);
              return (
                <Card key={escuela.id} style={{ borderTop: `2px solid ${escuela.color}` }}>
                  <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-lg)' }}>{escuela.nombre}</h3>
                  <p style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 4, marginBottom: 12 }}>
                    {escuela.figuras}
                  </p>

                  {respuesta ? (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                      <div>
                        <Tag color={escuela.color}>Diagnóstico</Tag>
                        <MarkdownRenderer>{respuesta.diagnosticoMd}</MarkdownRenderer>
                      </div>
                      <div>
                        <Tag color={escuela.color}>Receta</Tag>
                        <MarkdownRenderer>{respuesta.recetaMd}</MarkdownRenderer>
                      </div>
                      <div>
                        <Tag color={escuela.color}>Su advertencia</Tag>
                        <MarkdownRenderer>{respuesta.riesgoMd}</MarkdownRenderer>
                      </div>
                      <div
                        style={{
                          fontFamily: 'var(--font-display)',
                          fontStyle: 'italic',
                          fontSize: 14,
                          color: escuela.color,
                          marginTop: 4,
                        }}
                      >
                        “{respuesta.frase}”
                      </div>
                    </div>
                  ) : (
                    <MicroLabel variant="plain">Sin respuesta cargada para este escenario todavía.</MicroLabel>
                  )}
                </Card>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

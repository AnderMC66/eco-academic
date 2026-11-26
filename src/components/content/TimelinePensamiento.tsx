'use client';

import { useState, type CSSProperties } from 'react';
import Link from 'next/link';
import { Card, Button } from '@/components/ui';
import { MarkdownRenderer } from './MarkdownRenderer';

interface FiguraViewModel {
  nombre: string;
  economistaSlug?: string | null;
}

export interface EventoPensamientoViewModel {
  id: string;
  escuela: string;
  periodo: string;
  titulo: string;
  cuerpoMd: string;
  cita: string | null;
  figuras: FiguraViewModel[];
}

const FILTROS = [
  { value: 'todas', label: 'Todas' },
  { value: 'preclasica', label: 'Preclásicos' },
  { value: 'clasica', label: 'Clásicos' },
  { value: 'marxista', label: 'Marxismo' },
  { value: 'neoclasica', label: 'Neoclásicos' },
  { value: 'keynesiana', label: 'Keynesianos' },
  { value: 'moderna', label: 'Contemporáneos' },
];

export function TimelinePensamiento({ eventos }: { eventos: EventoPensamientoViewModel[] }) {
  const [filtro, setFiltro] = useState('todas');
  const visibles = eventos.filter((e) => filtro === 'todas' || e.escuela === filtro);

  return (
    <div>
      <div
        role="group"
        aria-label="Filtrar eventos por corriente económica"
        style={{ display: 'flex', flexWrap: 'wrap', gap: 8, justifyContent: 'center', marginBottom: 16 }}
      >
        {FILTROS.map((f) => (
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

      <p style={{ textAlign: 'center', fontSize: 12, color: 'var(--text-muted)', marginBottom: 28 }} aria-live="polite">
        {visibles.length} {visibles.length === 1 ? 'hito' : 'hitos'}
      </p>

      <div className="tl-wrap">
        {visibles.map((evento, i) => {
          const izquierda = i % 2 === 0;
          return (
            <div key={evento.id} className={`tl-item ${izquierda ? 'tl-item-left' : 'tl-item-right'}`}>
              <span className="tl-dot" />
              <Card>
                <div
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontWeight: 800,
                    fontSize: 13,
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                    color: 'var(--accent)',
                    marginBottom: 6,
                  }}
                >
                  {evento.periodo}
                </div>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-xl)', marginBottom: 10 }}>
                  {evento.titulo}
                </h3>
                <div style={{ marginBottom: 14 }}>
                  <MarkdownRenderer>{evento.cuerpoMd}</MarkdownRenderer>
                </div>
                {evento.cita && (
                  <div
                    style={{
                      borderLeft: '3px solid var(--brand)',
                      padding: '10px 14px',
                      borderRadius: '0 8px 8px 0',
                      background: 'var(--cyan-a08, rgba(0,200,232,0.08))',
                      color: 'var(--text-primary)',
                      fontSize: 13,
                      fontStyle: 'italic',
                      marginBottom: 14,
                    }}
                  >
                    “{evento.cita}”
                  </div>
                )}
                {evento.figuras.length > 0 && (
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                    {evento.figuras.map((figura) => {
                      const pillStyle: CSSProperties = {
                        display: 'inline-block',
                        fontSize: 12,
                        fontWeight: 600,
                        padding: '4px 11px',
                        borderRadius: 20,
                        background: 'rgba(148,163,184,0.12)',
                        border: '1px solid var(--border-hairline)',
                        color: 'var(--text-primary)',
                        textDecoration: 'none',
                      };
                      return figura.economistaSlug ? (
                        <Link key={figura.nombre} href={`/economistas/${figura.economistaSlug}`} style={pillStyle}>
                          {figura.nombre}
                        </Link>
                      ) : (
                        <span key={figura.nombre} style={pillStyle}>
                          {figura.nombre}
                        </span>
                      );
                    })}
                  </div>
                )}
              </Card>
            </div>
          );
        })}
      </div>

      <style>{`
        .tl-wrap { position: relative; max-width: 1000px; margin: 0 auto; padding: 8px 0 40px; }
        .tl-wrap::before {
          content: ""; position: absolute; top: 0; bottom: 0; left: 50%; width: 2px;
          transform: translateX(-50%);
          background: linear-gradient(180deg, transparent, var(--brand) 8%, var(--brand) 92%, transparent);
          opacity: 0.55;
        }
        .tl-item { position: relative; width: calc(50% - 40px); margin-bottom: 32px; }
        .tl-item-left { margin-left: 0; }
        .tl-item-right { margin-left: calc(50% + 40px); }
        .tl-dot {
          position: absolute; top: 26px; width: 14px; height: 14px; border-radius: 50%;
          background: var(--background); border: 3px solid var(--brand);
          box-shadow: 0 0 0 4px rgba(0,200,232,0.16), 0 0 14px rgba(0,200,232,0.45);
        }
        .tl-item-left .tl-dot { right: -40px; transform: translateX(50%); }
        .tl-item-right .tl-dot { left: -40px; transform: translateX(-50%); }
        @media (max-width: 768px) {
          .tl-wrap::before { left: 12px; }
          .tl-item, .tl-item-right { width: calc(100% - 44px); margin-left: 44px; }
          .tl-item-left .tl-dot, .tl-item-right .tl-dot { left: -32px; right: auto; transform: translateX(-40%); }
        }
      `}</style>
    </div>
  );
}

'use client';

import { useSyncExternalStore } from 'react';
import { CheckCircle2, Circle } from 'lucide-react';
import { Card, MicroLabel } from '@/components/ui';

export interface TemaResumen {
  id: string;
  slug: string;
  titulo: string;
}

const PROGRESO_EVENT = 'econo:progreso-change';
const EMPTY_JSON = '[]';

function storageKey(materiaSlug: string): string {
  return `econoacademica:progreso:${materiaSlug}`;
}

function parseCompletados(raw: string): string[] {
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

function guardarCompletados(materiaSlug: string, slugs: string[]) {
  try {
    window.localStorage.setItem(storageKey(materiaSlug), JSON.stringify(slugs));
    window.dispatchEvent(new CustomEvent(PROGRESO_EVENT, { detail: materiaSlug }));
  } catch {
    // localStorage no disponible (modo privado estricto): se ignora sin romper la UI.
  }
}

function useCompletados(materiaSlug: string): string[] {
  const raw = useSyncExternalStore(
    (onStoreChange) => {
      const onCustom = (e: Event) => {
        if ((e as CustomEvent<string>).detail === materiaSlug) onStoreChange();
      };
      window.addEventListener(PROGRESO_EVENT, onCustom);
      window.addEventListener('storage', onStoreChange);
      return () => {
        window.removeEventListener(PROGRESO_EVENT, onCustom);
        window.removeEventListener('storage', onStoreChange);
      };
    },
    () => {
      try {
        return window.localStorage.getItem(storageKey(materiaSlug)) ?? EMPTY_JSON;
      } catch {
        return EMPTY_JSON;
      }
    },
    () => EMPTY_JSON,
  );

  return parseCompletados(raw);
}

export function MateriaIndiceProgreso({
  materiaSlug,
  temas,
}: {
  materiaSlug: string;
  temas: TemaResumen[];
}) {
  const completados = useCompletados(materiaSlug);

  if (temas.length === 0) return null;

  const total = temas.length;
  const hechos = temas.filter((t) => completados.includes(t.slug)).length;
  const pct = Math.round((hechos / total) * 100);

  return (
    <Card padding={20} style={{ marginBottom: 'var(--space-12)' }}>
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: 12,
          marginBottom: 12,
        }}
      >
        <MicroLabel variant="plain">Índice de temas</MicroLabel>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--text-muted)' }}>
          Progreso: <strong style={{ color: 'var(--brand)' }}>{hechos}/{total}</strong> ({pct}%)
        </span>
      </div>

      <div
        aria-hidden="true"
        style={{
          height: 6,
          width: '100%',
          background: 'var(--surface-well)',
          borderRadius: 'var(--radius-pill)',
          overflow: 'hidden',
          marginBottom: 16,
        }}
      >
        <div
          style={{
            height: '100%',
            width: `${pct}%`,
            background: 'var(--brand)',
            transition: 'width 0.3s ease',
          }}
        />
      </div>

      <nav aria-label="Temas de esta materia">
        <ol
          style={{
            listStyle: 'none',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: 8,
          }}
        >
          {temas.map((tema, idx) => {
            const done = completados.includes(tema.slug);
            return (
              <li key={tema.id}>
                <a
                  href={`#${tema.slug}`}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                    padding: '8px 10px',
                    borderRadius: 'var(--radius)',
                    border: '1px solid var(--border-soft)',
                    background: done ? 'var(--cyan-a05)' : 'var(--surface-well)',
                    fontSize: 13,
                    color: 'var(--text-primary)',
                  }}
                >
                  {done ? (
                    <CheckCircle2 size={15} color="var(--data-up)" aria-hidden="true" style={{ flexShrink: 0 }} />
                  ) : (
                    <Circle size={15} color="var(--text-muted)" aria-hidden="true" style={{ flexShrink: 0 }} />
                  )}
                  <span>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text-muted)' }}>
                      {idx + 1}.{' '}
                    </span>
                    {tema.titulo}
                  </span>
                </a>
              </li>
            );
          })}
        </ol>
      </nav>
    </Card>
  );
}

export function TemaCompletadoButton({
  materiaSlug,
  temaSlug,
}: {
  materiaSlug: string;
  temaSlug: string;
}) {
  const completados = useCompletados(materiaSlug);
  const completado = completados.includes(temaSlug);

  function toggle() {
    const siguientes = completado
      ? completados.filter((s) => s !== temaSlug)
      : [...completados, temaSlug];
    guardarCompletados(materiaSlug, siguientes);
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={completado}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 6,
        marginTop: 16,
        padding: '6px 12px',
        fontSize: 12,
        fontFamily: 'var(--font-mono)',
        borderRadius: 'var(--radius)',
        border: `1px solid ${completado ? 'var(--data-up)' : 'var(--border-hairline)'}`,
        background: completado ? 'rgba(0, 196, 122, 0.1)' : 'transparent',
        color: completado ? 'var(--data-up)' : 'var(--text-muted)',
        cursor: 'pointer',
      }}
    >
      {completado ? <CheckCircle2 size={14} aria-hidden="true" /> : <Circle size={14} aria-hidden="true" />}
      {completado ? 'Tema completado' : 'Marcar como leído'}
    </button>
  );
}

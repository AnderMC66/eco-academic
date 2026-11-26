'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Search, X } from 'lucide-react';
import type { SearchEntry } from '@/lib/search-index';

export function GlobalSearch({ entries }: { entries: SearchEntry[] }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  function abrirBuscador() {
    setQuery('');
    setActiveIndex(0);
    setOpen(true);
  }

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (open) {
          setOpen(false);
        } else {
          setQuery('');
          setActiveIndex(0);
          setOpen(true);
        }
      } else if (e.key === 'Escape' && open) {
        setOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  useEffect(() => {
    if (open) {
      const id = setTimeout(() => inputRef.current?.focus(), 0);
      return () => clearTimeout(id);
    }
  }, [open]);

  const resultados = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return entries.slice(0, 8);
    return entries
      .filter((e) => `${e.title} ${e.subtitle} ${e.category}`.toLowerCase().includes(q))
      .slice(0, 10);
  }, [entries, query]);

  function irA(href: string) {
    setOpen(false);
    router.push(href);
  }

  function onInputKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((i) => (resultados.length === 0 ? 0 : (i + 1) % resultados.length));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((i) => (resultados.length === 0 ? 0 : (i - 1 + resultados.length) % resultados.length));
    } else if (e.key === 'Enter' && resultados[activeIndex]) {
      e.preventDefault();
      irA(resultados[activeIndex].href);
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={abrirBuscador}
        aria-label="Buscar en el sitio (Ctrl+K)"
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 8,
          padding: '6px 10px',
          background: 'var(--surface-well)',
          color: 'var(--text-muted)',
          border: '1px solid var(--border-hairline)',
          borderRadius: 'var(--radius)',
          fontSize: 12,
          cursor: 'pointer',
        }}
      >
        <Search size={14} aria-hidden="true" />
        <span>Buscar</span>
        <kbd
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: 10,
            padding: '1px 5px',
            borderRadius: 2,
            background: 'var(--surface-card)',
            border: '1px solid var(--border-soft)',
          }}
        >
          Ctrl K
        </kbd>
      </button>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Buscador rápido"
          onClick={() => setOpen(false)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 120,
            background: 'rgba(3, 11, 20, 0.78)',
            backdropFilter: 'blur(6px)',
            display: 'flex',
            alignItems: 'flex-start',
            justifyContent: 'center',
            padding: '10vh 16px 24px',
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              width: '100%',
              maxWidth: 580,
              background: 'var(--surface-card)',
              border: '1px solid var(--border-strong)',
              borderRadius: 'var(--radius)',
              boxShadow: 'var(--shadow-float)',
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                padding: '12px 14px',
                borderBottom: '1px solid var(--border-hairline)',
              }}
            >
              <Search size={16} color="var(--brand)" aria-hidden="true" />
              <label htmlFor="global-search-input" className="sr-only">
                Buscar materias, economistas o herramientas
              </label>
              <input
                ref={inputRef}
                id="global-search-input"
                type="search"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setActiveIndex(0);
                }}
                onKeyDown={onInputKeyDown}
                placeholder="Buscar materias, economistas, datos BCRP o simuladores…"
                style={{
                  flex: 1,
                  background: 'transparent',
                  border: 0,
                  outline: 'none',
                  color: 'var(--text-primary)',
                  fontSize: 14,
                  fontFamily: 'inherit',
                }}
              />
              <button
                type="button"
                aria-label="Cerrar buscador"
                onClick={() => setOpen(false)}
                style={{
                  background: 'none',
                  border: 0,
                  color: 'var(--text-muted)',
                  cursor: 'pointer',
                  padding: 4,
                }}
              >
                <X size={16} />
              </button>
            </div>

            <div style={{ maxHeight: 360, overflowY: 'auto', padding: 8 }}>
              {resultados.length === 0 ? (
                <p style={{ padding: '20px 12px', textAlign: 'center', fontSize: 13, color: 'var(--text-muted)' }}>
                  No hay resultados para “{query}”.
                </p>
              ) : (
                <ul role="listbox" style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 2 }}>
                  {resultados.map((entry, idx) => {
                    const active = idx === activeIndex;
                    return (
                      <li key={entry.id}>
                        <button
                          type="button"
                          role="option"
                          aria-selected={active}
                          onMouseEnter={() => setActiveIndex(idx)}
                          onClick={() => irA(entry.href)}
                          style={{
                            width: '100%',
                            textAlign: 'left',
                            padding: '10px 12px',
                            borderRadius: 'var(--radius)',
                            border: 0,
                            background: active ? 'var(--cyan-a08)' : 'transparent',
                            cursor: 'pointer',
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            gap: 12,
                          }}
                        >
                          <div style={{ minWidth: 0 }}>
                            <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--text-primary)' }}>
                              {entry.title}
                            </div>
                            <div
                              style={{
                                fontSize: 12,
                                color: 'var(--text-muted)',
                                whiteSpace: 'nowrap',
                                overflow: 'hidden',
                                textOverflow: 'ellipsis',
                              }}
                            >
                              {entry.subtitle}
                            </div>
                          </div>
                          <span
                            style={{
                              flexShrink: 0,
                              fontFamily: 'var(--font-mono)',
                              fontSize: 10,
                              color: 'var(--brand)',
                              textTransform: 'uppercase',
                              letterSpacing: 'var(--tracking-tag)',
                            }}
                          >
                            {entry.category}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}

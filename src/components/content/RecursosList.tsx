'use client';

import { useMemo, useState } from 'react';
import { Card, Tag, StatBlock, Button } from '@/components/ui';
import { getIcon } from '@/lib/icon-map';

export interface RecursoViewModel {
  id: string;
  titulo: string;
  tag: string;
  descripcion: string;
  highlightLabel: string | null;
  highlightValue: string | null;
  urlExterna: string;
  icono: string;
}

export interface CategoriaConRecursosViewModel {
  slug: string;
  nombre: string;
  icono: string;
  recursos: RecursoViewModel[];
}

export function RecursosList({ grupos }: { grupos: CategoriaConRecursosViewModel[] }) {
  const [filtro, setFiltro] = useState('todas');
  const [busqueda, setBusqueda] = useState('');

  const gruposFiltrados = useMemo(() => {
    const q = busqueda.trim().toLowerCase();
    return grupos
      .filter((g) => filtro === 'todas' || g.slug === filtro)
      .map((g) => ({
        ...g,
        recursos: g.recursos.filter((r) =>
          q ? `${r.titulo} ${r.descripcion} ${r.tag}`.toLowerCase().includes(q) : true,
        ),
      }))
      .filter((g) => g.recursos.length > 0);
  }, [grupos, filtro, busqueda]);

  const totalRecursos = useMemo(
    () => gruposFiltrados.reduce((acc, g) => acc + g.recursos.length, 0),
    [gruposFiltrados],
  );

  return (
    <div>
      <div style={{ maxWidth: 480, margin: '0 auto 20px' }}>
        <label htmlFor="buscar-recurso" className="sr-only">
          Buscar recurso
        </label>
        <input
          id="buscar-recurso"
          type="search"
          className="field-input"
          placeholder="Buscar recurso (ej. BCRP, citas, econometría...)"
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
        />
      </div>

      <div
        role="group"
        aria-label="Filtrar recursos por categoría"
        style={{ display: 'flex', flexWrap: 'wrap', gap: 8, justifyContent: 'center', marginBottom: 16 }}
      >
        <Button
          size="sm"
          variant={filtro === 'todas' ? 'solid' : 'outline'}
          aria-pressed={filtro === 'todas'}
          onClick={() => setFiltro('todas')}
        >
          Todas
        </Button>
        {grupos.map((g) => (
          <Button
            key={g.slug}
            size="sm"
            variant={filtro === g.slug ? 'solid' : 'outline'}
            aria-pressed={filtro === g.slug}
            onClick={() => setFiltro(g.slug)}
          >
            {g.nombre}
          </Button>
        ))}
      </div>

      <p style={{ textAlign: 'center', fontSize: 12, color: 'var(--text-muted)', marginBottom: 24 }} aria-live="polite">
        {totalRecursos} {totalRecursos === 1 ? 'recurso' : 'recursos'}
      </p>

      {gruposFiltrados.length === 0 && (
        <p style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '24px 0' }}>
          Sin resultados para esa búsqueda. Prueba con otra palabra.
        </p>
      )}

      {gruposFiltrados.map((categoria) => {
        const CategoriaIcon = getIcon(categoria.icono);
        return (
          <section key={categoria.slug} style={{ marginBottom: 40 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
              <CategoriaIcon size={20} color="var(--brand)" />
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-xl)' }}>{categoria.nombre}</h2>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 16 }}>
              {categoria.recursos.map((recurso) => {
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
    </div>
  );
}

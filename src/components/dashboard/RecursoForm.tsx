'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui';
import type { CategoriaRecurso } from '@/domain/entities/CategoriaRecurso';

export interface RecursoFormValues {
  categoriaId: string;
  titulo: string;
  tag: string;
  descripcion: string;
  highlightLabel: string;
  highlightValue: string;
  urlExterna: string;
  icono: string;
  orden: number;
}

export interface RecursoFormProps {
  recursoId?: string;
  categorias: CategoriaRecurso[];
  defaultValues?: RecursoFormValues;
}

const EMPTY: RecursoFormValues = {
  categoriaId: '',
  titulo: '',
  tag: '',
  descripcion: '',
  highlightLabel: '',
  highlightValue: '',
  urlExterna: '',
  icono: 'link',
  orden: 0,
};

const inputStyle: React.CSSProperties = {
  background: 'var(--surface-input)',
  color: 'var(--text-primary)',
  border: '1px solid var(--border-hairline)',
  borderRadius: 'var(--radius)',
  padding: '8px 12px',
  fontSize: 13,
  width: '100%',
};
const labelStyle: React.CSSProperties = { fontSize: 12, color: 'var(--text-muted)', marginBottom: 6, display: 'block' };

export function RecursoForm({ recursoId, categorias, defaultValues }: RecursoFormProps) {
  const router = useRouter();
  const [values, setValues] = useState<RecursoFormValues>(
    defaultValues ?? { ...EMPTY, categoriaId: categorias[0]?.id ?? '' },
  );
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  function set<K extends keyof RecursoFormValues>(key: K, value: RecursoFormValues[K]) {
    setValues((prev) => ({ ...prev, [key]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSaving(true);

    const url = recursoId ? `/api/recursos/${recursoId}` : '/api/recursos';
    const method = recursoId ? 'PUT' : 'POST';

    const res = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...values,
        highlightLabel: values.highlightLabel || null,
        highlightValue: values.highlightValue || null,
      }),
    });

    if (!res.ok) {
      const body = await res.json().catch(() => ({}));
      setError(body.error ?? 'No se pudo guardar el recurso');
      setSaving(false);
      return;
    }

    router.push('/dashboard/recursos');
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16, maxWidth: 480 }}>
      <div>
        <label style={labelStyle} htmlFor="categoriaId">Categoría</label>
        <select
          id="categoriaId"
          style={inputStyle}
          required
          value={values.categoriaId}
          onChange={(e) => set('categoriaId', e.target.value)}
        >
          {categorias.map((c) => (
            <option key={c.id} value={c.id}>
              {c.nombre}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label style={labelStyle} htmlFor="titulo">Título</label>
        <input id="titulo" style={inputStyle} required value={values.titulo} onChange={(e) => set('titulo', e.target.value)} />
      </div>
      <div>
        <label style={labelStyle} htmlFor="tag">Tag</label>
        <input id="tag" style={inputStyle} required value={values.tag} onChange={(e) => set('tag', e.target.value)} />
      </div>
      <div>
        <label style={labelStyle} htmlFor="descripcion">Descripción</label>
        <textarea
          id="descripcion"
          style={{ ...inputStyle, resize: 'vertical' }}
          rows={3}
          required
          value={values.descripcion}
          onChange={(e) => set('descripcion', e.target.value)}
        />
      </div>
      <div>
        <label style={labelStyle} htmlFor="highlightLabel">Highlight — etiqueta (opcional)</label>
        <input
          id="highlightLabel"
          style={inputStyle}
          value={values.highlightLabel}
          onChange={(e) => set('highlightLabel', e.target.value)}
        />
      </div>
      <div>
        <label style={labelStyle} htmlFor="highlightValue">Highlight — valor (opcional)</label>
        <input
          id="highlightValue"
          style={inputStyle}
          value={values.highlightValue}
          onChange={(e) => set('highlightValue', e.target.value)}
        />
      </div>
      <div>
        <label style={labelStyle} htmlFor="urlExterna">URL externa</label>
        <input
          id="urlExterna"
          type="url"
          style={inputStyle}
          required
          value={values.urlExterna}
          onChange={(e) => set('urlExterna', e.target.value)}
        />
      </div>
      <div>
        <label style={labelStyle} htmlFor="icono">Ícono (lucide-react, kebab-case)</label>
        <input id="icono" style={inputStyle} required value={values.icono} onChange={(e) => set('icono', e.target.value)} />
      </div>
      <div>
        <label style={labelStyle} htmlFor="orden">Orden</label>
        <input
          id="orden"
          type="number"
          style={inputStyle}
          value={values.orden}
          onChange={(e) => set('orden', Number(e.target.value))}
        />
      </div>

      {error && <p style={{ color: 'var(--data-down)', fontSize: 13 }}>{error}</p>}

      <Button type="submit" variant="solid" disabled={saving}>
        {saving ? 'Guardando…' : recursoId ? 'Guardar cambios' : 'Crear recurso'}
      </Button>
    </form>
  );
}

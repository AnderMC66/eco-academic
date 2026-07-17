'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui';
import { requestJson } from '@/lib/api-client';

export interface MateriaFormValues {
  slug: string;
  nombre: string;
  descripcion: string;
  icono: string;
  color: string;
  orden: number;
}

export interface MateriaFormProps {
  materiaId?: string;
  defaultValues?: MateriaFormValues;
}

const EMPTY: MateriaFormValues = { slug: '', nombre: '', descripcion: '', icono: 'book-open', color: '#00C8E8', orden: 0 };

export function MateriaForm({ materiaId, defaultValues = EMPTY }: MateriaFormProps) {
  const router = useRouter();
  const [values, setValues] = useState(defaultValues);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  function set<K extends keyof MateriaFormValues>(key: K, value: MateriaFormValues[K]) {
    setValues((prev) => ({ ...prev, [key]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSaving(true);

    const url = materiaId ? `/api/materias/${materiaId}` : '/api/materias';
    const method = materiaId ? 'PUT' : 'POST';

    const res = await requestJson(url, { method, body: values });

    if (!res.ok) {
      setError(res.error ?? 'No se pudo guardar la materia');
      setSaving(false);
      return;
    }

    router.push('/dashboard/materias');
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16, maxWidth: 480 }}>
      <div>
        <label className="form-label" htmlFor="slug">Slug</label>
        <input id="slug" className="form-input" required value={values.slug} onChange={(e) => set('slug', e.target.value)} />
      </div>
      <div>
        <label className="form-label" htmlFor="nombre">Nombre</label>
        <input id="nombre" className="form-input" required value={values.nombre} onChange={(e) => set('nombre', e.target.value)} />
      </div>
      <div>
        <label className="form-label" htmlFor="descripcion">Descripción</label>
        <textarea
          id="descripcion"
          className="form-input"
          rows={3}
          required
          value={values.descripcion}
          onChange={(e) => set('descripcion', e.target.value)}
        />
      </div>
      <div>
        <label className="form-label" htmlFor="icono">Ícono (lucide-react, kebab-case)</label>
        <input id="icono" className="form-input" required value={values.icono} onChange={(e) => set('icono', e.target.value)} />
      </div>
      <div>
        <label className="form-label" htmlFor="color">Color</label>
        <input
          id="color"
          type="color"
          className="form-input" style={{ padding: 4, height: 40 }}
          value={values.color}
          onChange={(e) => set('color', e.target.value)}
        />
      </div>
      <div>
        <label className="form-label" htmlFor="orden">Orden</label>
        <input
          id="orden"
          type="number"
          className="form-input"
          value={values.orden}
          onChange={(e) => set('orden', Number(e.target.value))}
        />
      </div>

      {error && <p style={{ color: 'var(--data-down)', fontSize: 13 }}>{error}</p>}

      <Button type="submit" variant="solid" disabled={saving}>
        {saving ? 'Guardando…' : materiaId ? 'Guardar cambios' : 'Crear materia'}
      </Button>
    </form>
  );
}

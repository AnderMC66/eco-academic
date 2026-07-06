'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui';

export interface CategoriaRecursoFormProps {
  categoriaId?: string;
  defaultValues?: {
    slug: string;
    nombre: string;
    icono: string;
    orden: number;
  };
}

const fieldStyle: React.CSSProperties = {
  fontSize: 13,
  padding: 10,
  background: 'var(--surface-input)',
  color: 'var(--text-primary)',
  border: '1px solid var(--border-hairline)',
  borderRadius: 'var(--radius)',
};

export function CategoriaRecursoForm({ categoriaId, defaultValues }: CategoriaRecursoFormProps) {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setSaving(true);

    const formData = new FormData(e.currentTarget);
    const body = {
      slug: formData.get('slug'),
      nombre: formData.get('nombre'),
      icono: formData.get('icono'),
      orden: Number(formData.get('orden') || 0),
    };

    const url = categoriaId ? `/api/recursos/categorias/${categoriaId}` : '/api/recursos/categorias';
    const method = categoriaId ? 'PUT' : 'POST';

    const res = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(categoriaId ? { ...body, id: categoriaId } : body),
    });

    setSaving(false);

    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      setError(data.error ?? 'No se pudo guardar la categoría');
      return;
    }

    router.push('/dashboard/recursos/categorias');
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16, maxWidth: 480 }}>
      <label style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: 12, color: 'var(--text-muted)' }}>
        Slug
        <input name="slug" defaultValue={defaultValues?.slug} required style={fieldStyle} />
      </label>
      <label style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: 12, color: 'var(--text-muted)' }}>
        Nombre
        <input name="nombre" defaultValue={defaultValues?.nombre} required style={fieldStyle} />
      </label>
      <label style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: 12, color: 'var(--text-muted)' }}>
        Ícono (nombre lucide-react kebab-case)
        <input name="icono" defaultValue={defaultValues?.icono} required style={fieldStyle} />
      </label>
      <label style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: 12, color: 'var(--text-muted)' }}>
        Orden
        <input name="orden" type="number" defaultValue={defaultValues?.orden ?? 0} style={fieldStyle} />
      </label>

      {error && <p style={{ color: 'var(--data-down)', fontSize: 13 }}>{error}</p>}

      <Button type="submit" disabled={saving}>
        {saving ? 'Guardando…' : categoriaId ? 'Guardar cambios' : 'Crear categoría'}
      </Button>
    </form>
  );
}

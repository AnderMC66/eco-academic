'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui';

export interface EscuelaFormValues {
  slug: string;
  nombre: string;
  figuras: string;
  color: string;
  orden: number;
}

export function EscuelaForm({
  escuelaId,
  initialValues,
}: {
  escuelaId?: string;
  initialValues?: EscuelaFormValues;
}) {
  const router = useRouter();
  const [values, setValues] = useState<EscuelaFormValues>(
    initialValues ?? { slug: '', nombre: '', figuras: '', color: '#00C8E8', orden: 0 },
  );
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError(null);

    const url = escuelaId ? `/api/comparador/escuelas/${escuelaId}` : '/api/comparador/escuelas';
    const method = escuelaId ? 'PUT' : 'POST';

    const res = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(values),
    });

    if (!res.ok) {
      const body = await res.json().catch(() => ({}));
      setError(body.error ?? 'No se pudo guardar');
      setSaving(false);
      return;
    }

    router.push('/dashboard/comparador/escuelas');
    router.refresh();
  }

  async function handleDelete() {
    if (!escuelaId) return;
    if (!confirm('¿Borrar esta escuela?')) return;
    await fetch(`/api/comparador/escuelas/${escuelaId}`, { method: 'DELETE' });
    router.push('/dashboard/comparador/escuelas');
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16, maxWidth: 480 }}>
      <label style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: 12, color: 'var(--text-muted)' }}>
        Slug
        <input
          required
          value={values.slug}
          onChange={(e) => setValues({ ...values, slug: e.target.value })}
          style={inputStyle}
        />
      </label>
      <label style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: 12, color: 'var(--text-muted)' }}>
        Nombre
        <input
          required
          value={values.nombre}
          onChange={(e) => setValues({ ...values, nombre: e.target.value })}
          style={inputStyle}
        />
      </label>
      <label style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: 12, color: 'var(--text-muted)' }}>
        Figuras (ej. &quot;Smith · Ricardo · Hayek&quot;)
        <input
          required
          value={values.figuras}
          onChange={(e) => setValues({ ...values, figuras: e.target.value })}
          style={inputStyle}
        />
      </label>
      <label style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: 12, color: 'var(--text-muted)' }}>
        Color
        <input
          type="color"
          value={values.color}
          onChange={(e) => setValues({ ...values, color: e.target.value })}
          style={{ ...inputStyle, padding: 4, height: 40 }}
        />
      </label>
      <label style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: 12, color: 'var(--text-muted)' }}>
        Orden
        <input
          type="number"
          value={values.orden}
          onChange={(e) => setValues({ ...values, orden: Number(e.target.value) })}
          style={inputStyle}
        />
      </label>

      {error && <p style={{ color: '#c00', fontSize: 13 }}>{error}</p>}

      <div style={{ display: 'flex', gap: 12 }}>
        <Button type="submit" variant="solid" disabled={saving}>
          {saving ? 'Guardando…' : 'Guardar'}
        </Button>
        {escuelaId && (
          <Button type="button" variant="ghost" onClick={handleDelete}>
            Borrar
          </Button>
        )}
      </div>
    </form>
  );
}

const inputStyle: React.CSSProperties = {
  fontFamily: 'var(--font-body)',
  fontSize: 13,
  padding: '8px 10px',
  background: 'var(--surface-input)',
  color: 'var(--text-primary)',
  border: '1px solid var(--border-hairline)',
  borderRadius: 'var(--radius)',
};

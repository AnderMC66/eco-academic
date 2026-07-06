'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui';

export interface EscenarioFormValues {
  slug: string;
  titulo: string;
  descripcion: string;
  orden: number;
}

export function EscenarioForm({
  escenarioId,
  initialValues,
}: {
  escenarioId?: string;
  initialValues?: EscenarioFormValues;
}) {
  const router = useRouter();
  const [values, setValues] = useState<EscenarioFormValues>(
    initialValues ?? { slug: '', titulo: '', descripcion: '', orden: 0 },
  );
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError(null);

    const url = escenarioId ? `/api/comparador/escenarios/${escenarioId}` : '/api/comparador/escenarios';
    const method = escenarioId ? 'PUT' : 'POST';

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

    if (escenarioId) {
      router.refresh();
      setSaving(false);
    } else {
      router.push('/dashboard/comparador/escenarios');
      router.refresh();
    }
  }

  async function handleDelete() {
    if (!escenarioId) return;
    if (!confirm('¿Borrar este escenario? También se borrarán sus respuestas.')) return;
    await fetch(`/api/comparador/escenarios/${escenarioId}`, { method: 'DELETE' });
    router.push('/dashboard/comparador/escenarios');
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
        Título
        <input
          required
          value={values.titulo}
          onChange={(e) => setValues({ ...values, titulo: e.target.value })}
          style={inputStyle}
        />
      </label>
      <label style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: 12, color: 'var(--text-muted)' }}>
        Descripción
        <textarea
          required
          rows={3}
          value={values.descripcion}
          onChange={(e) => setValues({ ...values, descripcion: e.target.value })}
          style={{ ...inputStyle, resize: 'vertical' }}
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
        {escenarioId && (
          <Button type="button" variant="ghost" onClick={handleDelete}>
            Borrar escenario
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

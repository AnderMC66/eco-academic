'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui';
import { DeleteButton } from '@/components/dashboard/DeleteButton';
import { requestJson } from '@/lib/api-client';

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

    const res = await requestJson(url, { method, body: values });

    if (!res.ok) {
      setError(res.error ?? 'No se pudo guardar');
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

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16, maxWidth: 480 }}>
      <label style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: 12, color: 'var(--text-muted)' }}>
        Slug
        <input
          required
          value={values.slug}
          onChange={(e) => setValues({ ...values, slug: e.target.value })}
          className="form-input"
        />
      </label>
      <label style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: 12, color: 'var(--text-muted)' }}>
        Título
        <input
          required
          value={values.titulo}
          onChange={(e) => setValues({ ...values, titulo: e.target.value })}
          className="form-input"
        />
      </label>
      <label style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: 12, color: 'var(--text-muted)' }}>
        Descripción
        <textarea
          required
          rows={3}
          value={values.descripcion}
          onChange={(e) => setValues({ ...values, descripcion: e.target.value })}
          className="form-input"
        />
      </label>
      <label style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: 12, color: 'var(--text-muted)' }}>
        Orden
        <input
          type="number"
          value={values.orden}
          onChange={(e) => setValues({ ...values, orden: Number(e.target.value) })}
          className="form-input"
        />
      </label>

      {error && <p style={{ color: '#c00', fontSize: 13 }}>{error}</p>}

      <div style={{ display: 'flex', gap: 12 }}>
        <Button type="submit" variant="solid" disabled={saving}>
          {saving ? 'Guardando…' : 'Guardar'}
        </Button>
        {escenarioId && (
          <DeleteButton
            url={`/api/comparador/escenarios/${escenarioId}`}
            confirmMessage="¿Borrar este escenario? También se borrarán sus respuestas."
            redirectTo="/dashboard/comparador/escenarios"
            label="Borrar escenario"
          />
        )}
      </div>
    </form>
  );
}

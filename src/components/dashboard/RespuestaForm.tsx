'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button, Card } from '@/components/ui';
import { MarkdownField } from '@/components/dashboard/MarkdownField';

export interface RespuestaFormValues {
  id?: string;
  diagnosticoMd: string;
  recetaMd: string;
  riesgoMd: string;
  frase: string;
}

export function RespuestaForm({
  escenarioId,
  escuelaId,
  escuelaNombre,
  initialValues,
}: {
  escenarioId: string;
  escuelaId: string;
  escuelaNombre: string;
  initialValues?: RespuestaFormValues;
}) {
  const router = useRouter();
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSaving(true);
    setError(null);

    // MarkdownField mantiene su propio estado interno (para el preview en
    // vivo) — leemos los valores finales del FormData en el submit, no de
    // un useState duplicado que nunca vería sus cambios.
    const formData = new FormData(e.currentTarget);

    const res = await fetch('/api/comparador/respuestas', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        id: initialValues?.id,
        escenarioId,
        escuelaId,
        diagnosticoMd: formData.get('diagnosticoMd'),
        recetaMd: formData.get('recetaMd'),
        riesgoMd: formData.get('riesgoMd'),
        frase: formData.get('frase'),
      }),
    });

    if (!res.ok) {
      const body = await res.json().catch(() => ({}));
      setError(body.error ?? 'No se pudo guardar');
      setSaving(false);
      return;
    }

    setSaving(false);
    router.refresh();
  }

  return (
    <Card style={{ marginBottom: 16 }}>
      <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 16, marginBottom: 12 }}>{escuelaNombre}</h3>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <MarkdownField
          name="diagnosticoMd"
          label="Diagnóstico"
          defaultValue={initialValues?.diagnosticoMd}
          required
          rows={4}
        />
        <MarkdownField name="recetaMd" label="Receta" defaultValue={initialValues?.recetaMd} required rows={4} />
        <MarkdownField name="riesgoMd" label="Riesgo" defaultValue={initialValues?.riesgoMd} required rows={4} />
        <label style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: 12, color: 'var(--text-muted)' }}>
          Frase
          <input
            name="frase"
            required
            defaultValue={initialValues?.frase}
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: 13,
              padding: '8px 10px',
              background: 'var(--surface-input)',
              color: 'var(--text-primary)',
              border: '1px solid var(--border-hairline)',
              borderRadius: 'var(--radius)',
            }}
          />
        </label>
        {error && <p style={{ color: '#c00', fontSize: 13 }}>{error}</p>}
        <div>
          <Button type="submit" variant="solid" size="sm" disabled={saving}>
            {saving ? 'Guardando…' : 'Guardar respuesta'}
          </Button>
        </div>
      </form>
    </Card>
  );
}

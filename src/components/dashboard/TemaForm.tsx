'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui';
import { MarkdownField } from '@/components/dashboard/MarkdownField';

export interface TemaFormValues {
  slug: string;
  titulo: string;
  bodyMd: string;
  tieneHerramienta: boolean;
  herramientaRef: string;
  orden: number;
}

export interface TemaFormProps {
  materiaId: string;
  temaId?: string;
  defaultValues?: TemaFormValues;
}

const EMPTY: TemaFormValues = { slug: '', titulo: '', bodyMd: '', tieneHerramienta: false, herramientaRef: '', orden: 0 };

export function TemaForm({ materiaId, temaId, defaultValues = EMPTY }: TemaFormProps) {
  const router = useRouter();
  const [tieneHerramienta, setTieneHerramienta] = useState(defaultValues.tieneHerramienta);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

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

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setSaving(true);

    const formData = new FormData(e.currentTarget);
    const payload = {
      materiaId,
      slug: String(formData.get('slug')),
      titulo: String(formData.get('titulo')),
      bodyMd: String(formData.get('bodyMd') ?? ''),
      tieneHerramienta,
      herramientaRef: tieneHerramienta ? String(formData.get('herramientaRef') ?? '') || null : null,
      orden: Number(formData.get('orden') ?? 0),
    };

    const url = temaId ? `/api/temas/${temaId}` : '/api/temas';
    const method = temaId ? 'PUT' : 'POST';

    const res = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      const body = await res.json().catch(() => ({}));
      setError(body.error ?? 'No se pudo guardar el tema');
      setSaving(false);
      return;
    }

    router.push(`/dashboard/materias/${materiaId}`);
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16, maxWidth: 720 }}>
      <div>
        <label style={labelStyle} htmlFor="slug">Slug</label>
        <input id="slug" name="slug" style={inputStyle} required defaultValue={defaultValues.slug} />
      </div>
      <div>
        <label style={labelStyle} htmlFor="titulo">Título</label>
        <input id="titulo" name="titulo" style={inputStyle} required defaultValue={defaultValues.titulo} />
      </div>

      <MarkdownField name="bodyMd" label="Contenido (Markdown)" defaultValue={defaultValues.bodyMd} rows={14} />

      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <input
          id="tieneHerramienta"
          type="checkbox"
          checked={tieneHerramienta}
          onChange={(e) => setTieneHerramienta(e.target.checked)}
        />
        <label htmlFor="tieneHerramienta" style={{ fontSize: 13 }}>
          Este tema incluye una herramienta interactiva
        </label>
      </div>

      {tieneHerramienta && (
        <div>
          <label style={labelStyle} htmlFor="herramientaRef">
            Referencia de la herramienta (ej. &quot;calculadora-pib&quot;, &quot;quiz-macro&quot;)
          </label>
          <input id="herramientaRef" name="herramientaRef" style={inputStyle} defaultValue={defaultValues.herramientaRef} />
        </div>
      )}

      <div>
        <label style={labelStyle} htmlFor="orden">Orden</label>
        <input id="orden" name="orden" type="number" style={inputStyle} defaultValue={defaultValues.orden} />
      </div>

      {error && <p style={{ color: 'var(--data-down)', fontSize: 13 }}>{error}</p>}

      <Button type="submit" variant="solid" disabled={saving} style={{ alignSelf: 'flex-start' }}>
        {saving ? 'Guardando…' : temaId ? 'Guardar cambios' : 'Crear tema'}
      </Button>
    </form>
  );
}

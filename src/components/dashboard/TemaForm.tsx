'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui';
import { MarkdownField } from '@/components/dashboard/MarkdownField';
import { HERRAMIENTAS_OPCIONES } from '@/components/tools/herramientas-meta';
import { requestJson } from '@/lib/api-client';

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

    const res = await requestJson(url, { method, body: payload });

    if (!res.ok) {
      setError(res.error ?? 'No se pudo guardar el tema');
      setSaving(false);
      return;
    }

    router.push(`/dashboard/materias/${materiaId}`);
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16, maxWidth: 720 }}>
      <div>
        <label className="form-label" htmlFor="slug">Slug</label>
        <input id="slug" name="slug" className="form-input" required defaultValue={defaultValues.slug} />
      </div>
      <div>
        <label className="form-label" htmlFor="titulo">Título</label>
        <input id="titulo" name="titulo" className="form-input" required defaultValue={defaultValues.titulo} />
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
          <label className="form-label" htmlFor="herramientaRef">
            Herramienta interactiva
          </label>
          <select
            id="herramientaRef"
            name="herramientaRef"
            className="form-input"
            defaultValue={defaultValues.herramientaRef || HERRAMIENTAS_OPCIONES[0].id}
          >
            {HERRAMIENTAS_OPCIONES.map((op) => (
              <option key={op.id} value={op.id}>
                {op.label} ({op.id})
              </option>
            ))}
            {defaultValues.herramientaRef &&
              !HERRAMIENTAS_OPCIONES.some((op) => op.id === defaultValues.herramientaRef) && (
                <option value={defaultValues.herramientaRef}>{defaultValues.herramientaRef} (personalizada)</option>
              )}
          </select>
        </div>
      )}

      <div>
        <label className="form-label" htmlFor="orden">Orden</label>
        <input id="orden" name="orden" type="number" className="form-input" defaultValue={defaultValues.orden} />
      </div>

      {error && <p style={{ color: 'var(--data-down)', fontSize: 13 }}>{error}</p>}

      <Button type="submit" variant="solid" disabled={saving} style={{ alignSelf: 'flex-start' }}>
        {saving ? 'Guardando…' : temaId ? 'Guardar cambios' : 'Crear tema'}
      </Button>
    </form>
  );
}

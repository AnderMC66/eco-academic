'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { MarkdownField } from '@/components/dashboard/MarkdownField';
import { Button } from '@/components/ui';

export interface CasoPeruFormInitialValues {
  slug: string;
  icono: string;
  eyebrow: string;
  titulo: string;
  cuerpoMd: string;
  conceptoAplicado: string;
  pregunta: string;
  orden: number;
}

const inputStyle: React.CSSProperties = {
  padding: '8px 12px',
  background: 'var(--surface-input)',
  color: 'var(--text-primary)',
  border: '1px solid var(--border-hairline)',
  borderRadius: 'var(--radius)',
  fontSize: 13,
  width: '100%',
};

const labelStyle: React.CSSProperties = { fontSize: 12, color: 'var(--text-muted)', display: 'block', marginBottom: 6 };

/**
 * Form no controlado: los valores se leen vía FormData en el submit
 * (MarkdownField mantiene su propio estado interno y solo expone el valor
 * a través de `name`, no de un callback).
 */
export function CasoPeruForm({
  casoId,
  initialValues,
}: {
  casoId?: string;
  initialValues?: CasoPeruFormInitialValues;
}) {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSaving(true);
    setError(null);

    const form = new FormData(e.currentTarget);
    const ordenRaw = form.get('orden') as string;

    const body = {
      slug: form.get('slug'),
      icono: form.get('icono'),
      eyebrow: form.get('eyebrow'),
      titulo: form.get('titulo'),
      cuerpoMd: form.get('cuerpoMd'),
      conceptoAplicado: form.get('conceptoAplicado'),
      pregunta: form.get('pregunta'),
      orden: ordenRaw ? Number(ordenRaw) : 0,
    };

    const url = casoId ? `/api/casos-peru/${casoId}` : '/api/casos-peru';
    const method = casoId ? 'PUT' : 'POST';

    const res = await fetch(url, { method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });

    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      setError(data.error ?? 'No se pudo guardar');
      setSaving(false);
      return;
    }

    router.push('/dashboard/casos-peru');
    router.refresh();
  }

  async function handleDelete() {
    if (!casoId) return;
    if (!confirm('¿Borrar este caso?')) return;
    await fetch(`/api/casos-peru/${casoId}`, { method: 'DELETE' });
    router.push('/dashboard/casos-peru');
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16, maxWidth: 720 }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
        <div>
          <label style={labelStyle}>Slug</label>
          <input name="slug" style={inputStyle} required defaultValue={initialValues?.slug} />
        </div>
        <div>
          <label style={labelStyle}>Ícono (lucide, kebab-case)</label>
          <input name="icono" style={inputStyle} required defaultValue={initialValues?.icono} />
        </div>
        <div>
          <label style={labelStyle}>Eyebrow</label>
          <input name="eyebrow" style={inputStyle} required defaultValue={initialValues?.eyebrow} />
        </div>
        <div>
          <label style={labelStyle}>Orden</label>
          <input name="orden" type="number" style={inputStyle} defaultValue={initialValues?.orden ?? 0} />
        </div>
      </div>

      <div>
        <label style={labelStyle}>Título</label>
        <input name="titulo" style={inputStyle} required defaultValue={initialValues?.titulo} />
      </div>

      <MarkdownField name="cuerpoMd" label="Cuerpo" defaultValue={initialValues?.cuerpoMd} required rows={10} />

      <div>
        <label style={labelStyle}>Concepto aplicado</label>
        <input name="conceptoAplicado" style={inputStyle} required defaultValue={initialValues?.conceptoAplicado} />
      </div>
      <div>
        <label style={labelStyle}>Pregunta</label>
        <input name="pregunta" style={inputStyle} required defaultValue={initialValues?.pregunta} />
      </div>

      {error && <p style={{ color: 'var(--data-down)' }}>{error}</p>}

      <div style={{ display: 'flex', gap: 12 }}>
        <Button type="submit" variant="solid" disabled={saving}>
          {saving ? 'Guardando…' : 'Guardar'}
        </Button>
        {casoId && (
          <Button type="button" variant="outline" onClick={handleDelete}>
            Borrar
          </Button>
        )}
      </div>
    </form>
  );
}

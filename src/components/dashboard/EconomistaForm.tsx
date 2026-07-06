'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { MarkdownField } from '@/components/dashboard/MarkdownField';
import { Button } from '@/components/ui';
import type { Escuela } from '@/domain/enums/Escuela';

const ESCUELAS: Escuela[] = [
  'preclasica',
  'clasica',
  'marxista',
  'neoclasica',
  'keynesiana',
  'monetarista',
  'conductual',
  'moderna',
];

export interface EconomistaFormInitialValues {
  slug: string;
  nombre: string;
  anioNacimiento: number | null;
  anioFallecimiento: number | null;
  pais: string | null;
  escuela: Escuela;
  fotoUrl: string | null;
  cita: string | null;
  citaAutor: string | null;
  biografiaMd: string;
  aportes: string[];
  obras: string[];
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
 * Form no controlado: cada campo lee su valor final vía FormData en el
 * submit (necesario porque MarkdownField mantiene su propio estado interno
 * de textarea y solo expone el valor a través de `name`, no de un callback).
 */
export function EconomistaForm({
  economistaId,
  initialValues,
}: {
  economistaId?: string;
  initialValues?: EconomistaFormInitialValues;
}) {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSaving(true);
    setError(null);

    const form = new FormData(e.currentTarget);
    const num = (key: string) => {
      const v = form.get(key) as string;
      return v ? Number(v) : null;
    };

    const body = {
      slug: form.get('slug'),
      nombre: form.get('nombre'),
      anioNacimiento: num('anioNacimiento'),
      anioFallecimiento: num('anioFallecimiento'),
      pais: (form.get('pais') as string) || null,
      escuela: form.get('escuela'),
      fotoUrl: (form.get('fotoUrl') as string) || null,
      cita: (form.get('cita') as string) || null,
      citaAutor: (form.get('citaAutor') as string) || null,
      biografiaMd: form.get('biografiaMd'),
      aportes: (form.get('aportes') as string).split('\n').map((s) => s.trim()).filter(Boolean),
      obras: (form.get('obras') as string).split('\n').map((s) => s.trim()).filter(Boolean),
      orden: num('orden') ?? 0,
    };

    const url = economistaId ? `/api/economistas/${economistaId}` : '/api/economistas';
    const method = economistaId ? 'PUT' : 'POST';

    const res = await fetch(url, { method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });

    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      setError(data.error ?? 'No se pudo guardar');
      setSaving(false);
      return;
    }

    router.push('/dashboard/economistas');
    router.refresh();
  }

  async function handleDelete() {
    if (!economistaId) return;
    if (!confirm('¿Borrar este economista?')) return;
    await fetch(`/api/economistas/${economistaId}`, { method: 'DELETE' });
    router.push('/dashboard/economistas');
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
          <label style={labelStyle}>Nombre</label>
          <input name="nombre" style={inputStyle} required defaultValue={initialValues?.nombre} />
        </div>
        <div>
          <label style={labelStyle}>Año nacimiento</label>
          <input name="anioNacimiento" type="number" style={inputStyle} defaultValue={initialValues?.anioNacimiento ?? ''} />
        </div>
        <div>
          <label style={labelStyle}>Año fallecimiento</label>
          <input
            name="anioFallecimiento"
            type="number"
            style={inputStyle}
            defaultValue={initialValues?.anioFallecimiento ?? ''}
          />
        </div>
        <div>
          <label style={labelStyle}>País</label>
          <input name="pais" style={inputStyle} defaultValue={initialValues?.pais ?? ''} />
        </div>
        <div>
          <label style={labelStyle}>Escuela</label>
          <select name="escuela" style={inputStyle} defaultValue={initialValues?.escuela ?? 'clasica'}>
            {ESCUELAS.map((escuela) => (
              <option key={escuela} value={escuela}>
                {escuela}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label style={labelStyle}>Foto (URL)</label>
          <input name="fotoUrl" style={inputStyle} defaultValue={initialValues?.fotoUrl ?? ''} />
        </div>
        <div>
          <label style={labelStyle}>Orden</label>
          <input name="orden" type="number" style={inputStyle} defaultValue={initialValues?.orden ?? 0} />
        </div>
        <div>
          <label style={labelStyle}>Cita</label>
          <input name="cita" style={inputStyle} defaultValue={initialValues?.cita ?? ''} />
        </div>
        <div>
          <label style={labelStyle}>Autor de la cita</label>
          <input name="citaAutor" style={inputStyle} defaultValue={initialValues?.citaAutor ?? ''} />
        </div>
      </div>

      <MarkdownField name="biografiaMd" label="Biografía" defaultValue={initialValues?.biografiaMd} required rows={10} />

      <div>
        <label style={labelStyle}>Aportes (uno por línea)</label>
        <textarea
          name="aportes"
          style={{ ...inputStyle, fontFamily: 'var(--font-mono)' }}
          rows={4}
          defaultValue={initialValues?.aportes.join('\n')}
        />
      </div>
      <div>
        <label style={labelStyle}>Obras (una por línea)</label>
        <textarea
          name="obras"
          style={{ ...inputStyle, fontFamily: 'var(--font-mono)' }}
          rows={3}
          defaultValue={initialValues?.obras.join('\n')}
        />
      </div>

      {error && <p style={{ color: 'var(--data-down)' }}>{error}</p>}

      <div style={{ display: 'flex', gap: 12 }}>
        <Button type="submit" variant="solid" disabled={saving}>
          {saving ? 'Guardando…' : 'Guardar'}
        </Button>
        {economistaId && (
          <Button type="button" variant="outline" onClick={handleDelete}>
            Borrar
          </Button>
        )}
      </div>
    </form>
  );
}

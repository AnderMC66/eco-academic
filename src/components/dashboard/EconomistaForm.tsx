'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { MarkdownField } from '@/components/dashboard/MarkdownField';
import { DeleteButton } from '@/components/dashboard/DeleteButton';
import { Button } from '@/components/ui';
import { requestJson } from '@/lib/api-client';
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

    const res = await requestJson(url, { method, body });

    if (!res.ok) {
      setError(res.error ?? 'No se pudo guardar');
      setSaving(false);
      return;
    }

    router.push('/dashboard/economistas');
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16, maxWidth: 720 }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
        <div>
          <label className="form-label" htmlFor="slug">Slug</label>
          <input id="slug" name="slug" className="form-input" required defaultValue={initialValues?.slug} />
        </div>
        <div>
          <label className="form-label" htmlFor="nombre">Nombre</label>
          <input id="nombre" name="nombre" className="form-input" required defaultValue={initialValues?.nombre} />
        </div>
        <div>
          <label className="form-label" htmlFor="anioNacimiento">Año nacimiento</label>
          <input
            id="anioNacimiento"
            name="anioNacimiento"
            type="number"
            className="form-input"
            defaultValue={initialValues?.anioNacimiento ?? ''}
          />
        </div>
        <div>
          <label className="form-label" htmlFor="anioFallecimiento">Año fallecimiento</label>
          <input
            id="anioFallecimiento"
            name="anioFallecimiento"
            type="number"
            className="form-input"
            defaultValue={initialValues?.anioFallecimiento ?? ''}
          />
        </div>
        <div>
          <label className="form-label" htmlFor="pais">País</label>
          <input id="pais" name="pais" className="form-input" defaultValue={initialValues?.pais ?? ''} />
        </div>
        <div>
          <label className="form-label" htmlFor="escuela">Escuela</label>
          <select id="escuela" name="escuela" className="form-input" defaultValue={initialValues?.escuela ?? 'clasica'}>
            {ESCUELAS.map((escuela) => (
              <option key={escuela} value={escuela}>
                {escuela}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="form-label" htmlFor="fotoUrl">Foto (URL)</label>
          <input id="fotoUrl" name="fotoUrl" className="form-input" defaultValue={initialValues?.fotoUrl ?? ''} />
        </div>
        <div>
          <label className="form-label" htmlFor="orden">Orden</label>
          <input id="orden" name="orden" type="number" className="form-input" defaultValue={initialValues?.orden ?? 0} />
        </div>
        <div>
          <label className="form-label" htmlFor="cita">Cita</label>
          <input id="cita" name="cita" className="form-input" defaultValue={initialValues?.cita ?? ''} />
        </div>
        <div>
          <label className="form-label" htmlFor="citaAutor">Autor de la cita</label>
          <input id="citaAutor" name="citaAutor" className="form-input" defaultValue={initialValues?.citaAutor ?? ''} />
        </div>
      </div>

      <MarkdownField name="biografiaMd" label="Biografía" defaultValue={initialValues?.biografiaMd} required rows={10} />

      <div>
        <label className="form-label" htmlFor="aportes">Aportes (uno por línea)</label>
        <textarea
          id="aportes"
          name="aportes"
          className="form-input" style={{ fontFamily: 'var(--font-mono)' }}
          rows={4}
          defaultValue={initialValues?.aportes.join('\n')}
        />
      </div>
      <div>
        <label className="form-label" htmlFor="obras">Obras (una por línea)</label>
        <textarea
          id="obras"
          name="obras"
          className="form-input" style={{ fontFamily: 'var(--font-mono)' }}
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
          <DeleteButton
            url={`/api/economistas/${economistaId}`}
            confirmMessage="¿Borrar este economista definitivamente?"
            redirectTo="/dashboard/economistas"
            label="Borrar"
          />
        )}
      </div>
    </form>
  );
}

'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { MarkdownField } from '@/components/dashboard/MarkdownField';
import { DeleteButton } from '@/components/dashboard/DeleteButton';
import { Button } from '@/components/ui';
import { requestJson } from '@/lib/api-client';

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

    const res = await requestJson(url, { method, body });

    if (!res.ok) {
      setError(res.error ?? 'No se pudo guardar');
      setSaving(false);
      return;
    }

    router.push('/dashboard/casos-peru');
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
          <label className="form-label" htmlFor="icono">Ícono (lucide, kebab-case)</label>
          <input id="icono" name="icono" className="form-input" required defaultValue={initialValues?.icono} />
        </div>
        <div>
          <label className="form-label" htmlFor="eyebrow">Eyebrow</label>
          <input id="eyebrow" name="eyebrow" className="form-input" required defaultValue={initialValues?.eyebrow} />
        </div>
        <div>
          <label className="form-label" htmlFor="orden">Orden</label>
          <input id="orden" name="orden" type="number" className="form-input" defaultValue={initialValues?.orden ?? 0} />
        </div>
      </div>

      <div>
        <label className="form-label" htmlFor="titulo">Título</label>
        <input id="titulo" name="titulo" className="form-input" required defaultValue={initialValues?.titulo} />
      </div>

      <MarkdownField name="cuerpoMd" label="Cuerpo" defaultValue={initialValues?.cuerpoMd} required rows={10} />

      <div>
        <label className="form-label" htmlFor="conceptoAplicado">Concepto aplicado</label>
        <input
          id="conceptoAplicado"
          name="conceptoAplicado"
          className="form-input"
          required
          defaultValue={initialValues?.conceptoAplicado}
        />
      </div>
      <div>
        <label className="form-label" htmlFor="pregunta">Pregunta</label>
        <input id="pregunta" name="pregunta" className="form-input" required defaultValue={initialValues?.pregunta} />
      </div>

      {error && <p style={{ color: 'var(--data-down)' }}>{error}</p>}

      <div style={{ display: 'flex', gap: 12 }}>
        <Button type="submit" variant="solid" disabled={saving}>
          {saving ? 'Guardando…' : 'Guardar'}
        </Button>
        {casoId && (
          <DeleteButton
            url={`/api/casos-peru/${casoId}`}
            confirmMessage="¿Borrar este caso definitivamente?"
            redirectTo="/dashboard/casos-peru"
            label="Borrar"
          />
        )}
      </div>
    </form>
  );
}

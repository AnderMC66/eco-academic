'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import type { FiguraPensamiento } from '@/domain/entities/PensamientoEvento';
import { Button, Card } from '@/components/ui';
import { MarkdownField } from '@/components/dashboard/MarkdownField';
import { DeleteButton } from '@/components/dashboard/DeleteButton';
import { requestJson } from '@/lib/api-client';

const ESCUELAS = [
  'preclasica',
  'clasica',
  'marxista',
  'neoclasica',
  'keynesiana',
  'monetarista',
  'conductual',
  'moderna',
] as const;

export interface PensamientoEventoFormDefaults {
  escuela: string;
  periodo: string;
  titulo: string;
  cuerpoMd: string;
  cita?: string | null;
  figuras: FiguraPensamiento[];
  orden: number;
}

function figurasToText(figuras: FiguraPensamiento[]): string {
  return figuras.map((f) => (f.economista_slug ? `${f.nombre}|${f.economista_slug}` : f.nombre)).join('\n');
}

function textToFiguras(text: string): FiguraPensamiento[] {
  return text
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const [nombre, economistaSlug] = line.split('|').map((part) => part.trim());
      return economistaSlug ? { nombre, economista_slug: economistaSlug } : { nombre };
    });
}

export function PensamientoEventoForm({
  eventoId,
  defaults,
}: {
  eventoId?: string;
  defaults?: PensamientoEventoFormDefaults;
}) {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setSaving(true);

    const formData = new FormData(e.currentTarget);
    const cita = String(formData.get('cita') ?? '').trim();

    const payload = {
      escuela: String(formData.get('escuela')),
      periodo: String(formData.get('periodo')),
      titulo: String(formData.get('titulo')),
      cuerpoMd: String(formData.get('cuerpoMd')),
      cita: cita || null,
      figuras: textToFiguras(String(formData.get('figuras') ?? '')),
      orden: Number(formData.get('orden') ?? 0),
    };

    const url = eventoId ? `/api/pensamiento-economico/${eventoId}` : '/api/pensamiento-economico';
    const method = eventoId ? 'PUT' : 'POST';

    const res = await requestJson(url, { method, body: payload });

    if (!res.ok) {
      setError(res.error ?? 'No se pudo guardar el evento');
      setSaving(false);
      return;
    }

    router.push('/dashboard/pensamiento');
    router.refresh();
  }

  return (
    <Card>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
          <label style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: 12, color: 'var(--text-muted)' }}>
            Escuela
            <select name="escuela" defaultValue={defaults?.escuela ?? 'clasica'} className="form-input">
              {ESCUELAS.map((escuela) => (
                <option key={escuela} value={escuela}>
                  {escuela}
                </option>
              ))}
            </select>
          </label>

          <label style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: 12, color: 'var(--text-muted)' }}>
            Período
            <input name="periodo" defaultValue={defaults?.periodo} required className="form-input" placeholder="1750 – 1780" />
          </label>
        </div>

        <label style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: 12, color: 'var(--text-muted)' }}>
          Título
          <input name="titulo" defaultValue={defaults?.titulo} required className="form-input" />
        </label>

        <MarkdownField name="cuerpoMd" label="Cuerpo" defaultValue={defaults?.cuerpoMd} required rows={8} />

        <label style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: 12, color: 'var(--text-muted)' }}>
          Cita (opcional)
          <input name="cita" defaultValue={defaults?.cita ?? ''} className="form-input" />
        </label>

        <label style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: 12, color: 'var(--text-muted)' }}>
          Figuras (una por línea: <code>Nombre</code> o <code>Nombre|slug-economista</code>)
          <textarea
            name="figuras"
            defaultValue={defaults ? figurasToText(defaults.figuras) : ''}
            rows={4}
            className="form-input" style={{ fontFamily: 'var(--font-mono)' }}
          />
        </label>

        <label style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: 12, color: 'var(--text-muted)', maxWidth: 160 }}>
          Orden
          <input name="orden" type="number" defaultValue={defaults?.orden ?? 0} className="form-input" />
        </label>

        {error && <p style={{ color: 'var(--data-down)', fontSize: 13 }}>{error}</p>}

        <div style={{ display: 'flex', gap: 12 }}>
          <Button type="submit" variant="solid" disabled={saving}>
            {saving ? 'Guardando…' : 'Guardar'}
          </Button>
          {eventoId && (
            <DeleteButton
              url={`/api/pensamiento-economico/${eventoId}`}
              confirmMessage="¿Borrar este evento de la línea de tiempo?"
              redirectTo="/dashboard/pensamiento"
              label="Borrar"
            />
          )}
        </div>
      </form>
    </Card>
  );
}

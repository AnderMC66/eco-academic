'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import type { FiguraPensamiento } from '@/domain/entities/PensamientoEvento';
import { Button, Card } from '@/components/ui';
import { MarkdownField } from '@/components/dashboard/MarkdownField';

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

    const res = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      const body = await res.json().catch(() => ({}));
      setError(body.error ?? 'No se pudo guardar el evento');
      setSaving(false);
      return;
    }

    router.push('/dashboard/pensamiento');
    router.refresh();
  }

  async function handleDelete() {
    if (!eventoId) return;
    if (!confirm('¿Borrar este evento de la línea de tiempo?')) return;

    await fetch(`/api/pensamiento-economico/${eventoId}`, { method: 'DELETE' });
    router.push('/dashboard/pensamiento');
    router.refresh();
  }

  return (
    <Card>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
          <label style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: 12, color: 'var(--text-muted)' }}>
            Escuela
            <select name="escuela" defaultValue={defaults?.escuela ?? 'clasica'} style={selectStyle}>
              {ESCUELAS.map((escuela) => (
                <option key={escuela} value={escuela}>
                  {escuela}
                </option>
              ))}
            </select>
          </label>

          <label style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: 12, color: 'var(--text-muted)' }}>
            Período
            <input name="periodo" defaultValue={defaults?.periodo} required style={inputStyle} placeholder="1750 – 1780" />
          </label>
        </div>

        <label style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: 12, color: 'var(--text-muted)' }}>
          Título
          <input name="titulo" defaultValue={defaults?.titulo} required style={inputStyle} />
        </label>

        <MarkdownField name="cuerpoMd" label="Cuerpo" defaultValue={defaults?.cuerpoMd} required rows={8} />

        <label style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: 12, color: 'var(--text-muted)' }}>
          Cita (opcional)
          <input name="cita" defaultValue={defaults?.cita ?? ''} style={inputStyle} />
        </label>

        <label style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: 12, color: 'var(--text-muted)' }}>
          Figuras (una por línea: <code>Nombre</code> o <code>Nombre|slug-economista</code>)
          <textarea
            name="figuras"
            defaultValue={defaults ? figurasToText(defaults.figuras) : ''}
            rows={4}
            style={{ ...inputStyle, fontFamily: 'var(--font-mono)', resize: 'vertical' }}
          />
        </label>

        <label style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: 12, color: 'var(--text-muted)', maxWidth: 160 }}>
          Orden
          <input name="orden" type="number" defaultValue={defaults?.orden ?? 0} style={inputStyle} />
        </label>

        {error && <p style={{ color: 'var(--data-down)', fontSize: 13 }}>{error}</p>}

        <div style={{ display: 'flex', gap: 12 }}>
          <Button type="submit" variant="solid" disabled={saving}>
            {saving ? 'Guardando…' : 'Guardar'}
          </Button>
          {eventoId && (
            <Button type="button" variant="outline" onClick={handleDelete}>
              Borrar
            </Button>
          )}
        </div>
      </form>
    </Card>
  );
}

const inputStyle: React.CSSProperties = {
  padding: '10px 12px',
  background: 'var(--surface-input)',
  color: 'var(--text-primary)',
  border: '1px solid var(--border-hairline)',
  borderRadius: 'var(--radius)',
  fontSize: 13,
};

const selectStyle: React.CSSProperties = { ...inputStyle };

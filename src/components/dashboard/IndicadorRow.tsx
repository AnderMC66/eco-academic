'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { Button } from '@/components/ui';

export interface IndicadorRowDefaults {
  simbolo: string;
  etiqueta: string;
  valor: string;
  cambio: string;
  direccion: 'up' | 'down' | 'neutral';
  fuente: 'manual' | 'api';
  visibleEnTicker: boolean;
  visibleEnDashboard: boolean;
  orden: number;
}

const EMPTY: IndicadorRowDefaults = {
  simbolo: '',
  etiqueta: '',
  valor: '',
  cambio: '',
  direccion: 'neutral',
  fuente: 'manual',
  visibleEnTicker: true,
  visibleEnDashboard: true,
  orden: 0,
};

const inputStyle: React.CSSProperties = {
  padding: '6px 8px',
  background: 'var(--surface-input)',
  color: 'var(--text-primary)',
  border: '1px solid var(--border-hairline)',
  borderRadius: 'var(--radius)',
  fontSize: 12,
  width: '100%',
};

export function IndicadorRow({ defaults, isNew = false }: { defaults?: IndicadorRowDefaults; isNew?: boolean }) {
  const router = useRouter();
  const [form, setForm] = useState<IndicadorRowDefaults>(defaults ?? EMPTY);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function update<K extends keyof IndicadorRowDefaults>(key: K, value: IndicadorRowDefaults[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  async function handleSave() {
    setError(null);
    setSaving(true);

    const res = await fetch('/api/indicadores', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    });

    setSaving(false);

    if (!res.ok) {
      const body = await res.json().catch(() => ({}));
      setError(body.error ?? 'No se pudo guardar');
      return;
    }

    if (isNew) {
      setForm(EMPTY);
    }
    router.refresh();
  }

  return (
    <tr style={{ borderTop: '1px solid var(--border-soft)' }}>
      <td style={{ padding: '8px 10px' }}>
        {isNew ? (
          <input
            style={inputStyle}
            value={form.simbolo}
            onChange={(e) => update('simbolo', e.target.value)}
            placeholder="PEN/USD"
          />
        ) : (
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12 }}>{form.simbolo}</span>
        )}
      </td>
      <td style={{ padding: '8px 10px' }}>
        <input style={inputStyle} value={form.etiqueta} onChange={(e) => update('etiqueta', e.target.value)} />
      </td>
      <td style={{ padding: '8px 10px' }}>
        <input style={inputStyle} value={form.valor} onChange={(e) => update('valor', e.target.value)} />
      </td>
      <td style={{ padding: '8px 10px' }}>
        <input style={inputStyle} value={form.cambio} onChange={(e) => update('cambio', e.target.value)} />
      </td>
      <td style={{ padding: '8px 10px' }}>
        <select
          style={inputStyle}
          value={form.direccion}
          onChange={(e) => update('direccion', e.target.value as IndicadorRowDefaults['direccion'])}
        >
          <option value="up">up</option>
          <option value="down">down</option>
          <option value="neutral">neutral</option>
        </select>
      </td>
      <td style={{ padding: '8px 10px' }}>
        <select
          style={inputStyle}
          value={form.fuente}
          onChange={(e) => update('fuente', e.target.value as IndicadorRowDefaults['fuente'])}
        >
          <option value="manual">manual</option>
          <option value="api">api</option>
        </select>
      </td>
      <td style={{ padding: '8px 10px', textAlign: 'center' }}>
        <input
          type="checkbox"
          checked={form.visibleEnTicker}
          onChange={(e) => update('visibleEnTicker', e.target.checked)}
        />
      </td>
      <td style={{ padding: '8px 10px', textAlign: 'center' }}>
        <input
          type="checkbox"
          checked={form.visibleEnDashboard}
          onChange={(e) => update('visibleEnDashboard', e.target.checked)}
        />
      </td>
      <td style={{ padding: '8px 10px', width: 70 }}>
        <input
          type="number"
          style={inputStyle}
          value={form.orden}
          onChange={(e) => update('orden', Number(e.target.value))}
        />
      </td>
      <td style={{ padding: '8px 10px' }}>
        <Button type="button" size="sm" variant="solid" onClick={handleSave} disabled={saving || !form.simbolo}>
          {saving ? '…' : isNew ? 'Crear' : 'Guardar'}
        </Button>
        {error && <div style={{ color: 'var(--data-down)', fontSize: 11, marginTop: 4 }}>{error}</div>}
      </td>
    </tr>
  );
}

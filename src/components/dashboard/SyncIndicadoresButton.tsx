'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui';
import { requestJson } from '@/lib/api-client';

interface SyncResponse {
  sincronizado: string;
  resultados: Record<string, string>;
}

export function SyncIndicadoresButton() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [mensaje, setMensaje] = useState<{ tipo: 'ok' | 'error'; texto: string } | null>(null);

  async function handleSync() {
    setLoading(true);
    setMensaje(null);

    const res = await requestJson<SyncResponse>('/api/indicadores/sync', { method: 'POST' });
    setLoading(false);

    if (!res.ok || !res.data) {
      setMensaje({ tipo: 'error', texto: res.error ?? 'Error al sincronizar indicadores.' });
      return;
    }

    const entries = Object.entries(res.data.resultados);
    const okCount = entries.filter(([, v]) => v === 'ok').length;
    setMensaje({
      tipo: okCount > 0 ? 'ok' : 'error',
      texto: `Sincronización completada (${okCount}/${entries.length} series actualizadas).`,
    });
    router.refresh();
  }

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
      <Button type="button" variant="outline" size="sm" disabled={loading} onClick={handleSync}>
        <RefreshCw size={14} aria-hidden="true" />
        {loading ? 'Sincronizando…' : 'Sincronizar con BCRP'}
      </Button>
      {mensaje && (
        <span
          role="status"
          style={{
            fontSize: 12,
            color: mensaje.tipo === 'ok' ? 'var(--data-up)' : 'var(--data-down)',
          }}
        >
          {mensaje.texto}
        </span>
      )}
    </div>
  );
}

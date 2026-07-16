'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui';
import { requestJson } from '@/lib/api-client';

export interface DeleteButtonProps {
  url: string;
  confirmMessage: string;
  redirectTo: string;
  /** Texto del botón inicial. @default "Eliminar" */
  label?: string;
}

/**
 * Borrado con confirmación inline en dos pasos (sin confirm() nativo) y
 * manejo de errores: si el DELETE falla, se muestra el motivo en vez de
 * redirigir como si hubiera funcionado.
 */
export function DeleteButton({ url, confirmMessage, redirectTo, label = 'Eliminar' }: DeleteButtonProps) {
  const router = useRouter();
  const [confirming, setConfirming] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleDelete() {
    setError(null);
    setDeleting(true);

    const res = await requestJson(url, { method: 'DELETE' });

    if (!res.ok) {
      setError(res.error ?? 'No se pudo eliminar');
      setDeleting(false);
      setConfirming(false);
      return;
    }

    router.push(redirectTo);
    router.refresh();
  }

  if (!confirming) {
    return (
      <div>
        <Button
          type="button"
          variant="outline"
          onClick={() => setConfirming(true)}
          style={{ borderColor: 'var(--data-down)', color: 'var(--data-down)' }}
        >
          {label}
        </Button>
        {error && (
          <p role="alert" style={{ color: 'var(--data-down)', fontSize: 13, marginTop: 8 }}>
            {error}
          </p>
        )}
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
      <span style={{ fontSize: 13, color: 'var(--text-muted)' }}>{confirmMessage}</span>
      <Button
        type="button"
        variant="solid"
        disabled={deleting}
        onClick={handleDelete}
        style={{ background: 'var(--data-down)', color: '#fff' }}
      >
        {deleting ? 'Eliminando…' : 'Sí, eliminar'}
      </Button>
      <Button type="button" variant="ghost" disabled={deleting} onClick={() => setConfirming(false)}>
        Cancelar
      </Button>
    </div>
  );
}

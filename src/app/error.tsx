'use client';

import { useEffect } from 'react';
import { Button, MicroLabel } from '@/components/ui';

export default function Error({
  error,
  unstable_retry,
}: {
  error: Error & { digest?: string };
  unstable_retry: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main
      style={{
        minHeight: '70vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 16,
        padding: 24,
        textAlign: 'center',
      }}
    >
      <MicroLabel>Error inesperado</MicroLabel>
      <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-2xl)' }}>Algo salió mal</h1>
      <p style={{ color: 'var(--text-muted)', fontSize: 14, maxWidth: '42ch' }}>
        Ocurrió un error al cargar esta página. Puedes reintentarlo; si el problema persiste, vuelve más tarde.
      </p>
      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', justifyContent: 'center' }}>
        <Button variant="solid" onClick={() => unstable_retry()}>
          Reintentar
        </Button>
        <Button href="/" variant="outline">
          Ir al inicio
        </Button>
      </div>
      {error.digest && (
        <p style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--text-placeholder)' }}>
          Ref: {error.digest}
        </p>
      )}
    </main>
  );
}

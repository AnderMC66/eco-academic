'use client';

import { useEffect } from 'react';

/**
 * Último recurso: captura los errores que ocurren en el propio layout raíz,
 * que `app/error.tsx` no puede atrapar porque vive dentro de él. Sin este
 * archivo, un fallo ahí mostraba la pantalla de error genérica de Next, en
 * inglés y sin la identidad del sitio.
 *
 * Al reemplazar al layout raíz, tiene que declarar sus propias etiquetas
 * <html> y <body>, y no puede apoyarse en globals.css ni en las variables del
 * design system: los estilos van inline a propósito.
 */
export default function GlobalError({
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
    <html lang="es">
      <body style={{ margin: 0, background: '#050E1A', color: '#E8EEF4', fontFamily: 'system-ui, sans-serif' }}>
        <main
          style={{
            minHeight: '100vh',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 16,
            padding: 24,
            textAlign: 'center',
          }}
        >
          <p style={{ fontSize: 11, letterSpacing: 2, color: '#00C8E8', textTransform: 'uppercase', margin: 0 }}>
            Error inesperado
          </p>
          <h1 style={{ fontSize: 28, margin: 0 }}>Algo salió mal</h1>
          <p style={{ color: '#5B7A9A', fontSize: 14, maxWidth: '42ch', margin: 0 }}>
            No pudimos cargar el sitio. Puedes reintentarlo; si el problema persiste, vuelve más tarde.
          </p>
          <button
            type="button"
            onClick={() => unstable_retry()}
            style={{
              background: '#00C8E8',
              color: '#050E1A',
              border: 'none',
              borderRadius: 6,
              padding: '10px 22px',
              fontWeight: 700,
              fontSize: 14,
              cursor: 'pointer',
            }}
          >
            Reintentar
          </button>
          {error.digest && (
            <p style={{ fontFamily: 'monospace', fontSize: 10, color: '#3C5876', margin: 0 }}>Ref: {error.digest}</p>
          )}
        </main>
      </body>
    </html>
  );
}

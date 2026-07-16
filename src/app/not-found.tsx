import { Button, MicroLabel } from '@/components/ui';

export const metadata = { title: 'Página no encontrada' };

export default function NotFound() {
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
      <MicroLabel>Error 404</MicroLabel>
      <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-2xl)' }}>Página no encontrada</h1>
      <p style={{ color: 'var(--text-muted)', fontSize: 14, maxWidth: '42ch' }}>
        La página que buscas no existe o fue movida.
      </p>
      <Button href="/" variant="solid">
        Volver al inicio
      </Button>
    </main>
  );
}

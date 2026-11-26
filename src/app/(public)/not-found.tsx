import Link from 'next/link';
import { Button, MicroLabel } from '@/components/ui';

export const metadata = { title: 'Página no encontrada' };

const SUGERENCIAS = [
  { href: '/#materias', label: 'Materias' },
  { href: '/economistas', label: 'Economistas' },
  { href: '/economia-peruana', label: 'Economía peruana' },
  { href: '/calculadoras', label: 'Calculadoras' },
  { href: '/recursos', label: 'Recursos' },
];

/**
 * 404 de las rutas públicas (una materia o un economista cuyo slug ya no
 * existe). Vive dentro del grupo `(public)`, así que hereda su layout y
 * conserva el nav, el ticker y el pie: el `not-found.tsx` de la raíz se
 * renderiza sin ninguno de los tres y dejaba al visitante en una página sin
 * salida más que el botón de volver.
 */
export default function PublicNotFound() {
  return (
    <main
      style={{
        minHeight: '60vh',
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
        La página que buscas no existe o fue movida. Quizá te interese alguna de estas secciones:
      </p>

      <ul
        style={{
          listStyle: 'none',
          display: 'flex',
          flexWrap: 'wrap',
          gap: 12,
          justifyContent: 'center',
          marginTop: 4,
        }}
      >
        {SUGERENCIAS.map((s) => (
          <li key={s.href}>
            <Link
              href={s.href}
              style={{
                fontSize: 13,
                color: 'var(--brand)',
                border: '1px solid var(--border-hairline)',
                borderRadius: 'var(--radius)',
                padding: '6px 14px',
                display: 'inline-block',
              }}
            >
              {s.label}
            </Link>
          </li>
        ))}
      </ul>

      <Button href="/" variant="solid" style={{ marginTop: 8 }}>
        Volver al inicio
      </Button>
    </main>
  );
}

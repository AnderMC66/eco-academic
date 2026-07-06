import Link from 'next/link';
import { SignOut } from '@/infrastructure/auth/AuthActions';
import { Button } from '@/components/ui';

async function handleSignOut() {
  'use server';
  await SignOut();
}

const SECTIONS = [
  { href: '/dashboard', label: 'Resumen' },
  { href: '/dashboard/materias', label: 'Materias' },
  { href: '/dashboard/economistas', label: 'Economistas' },
  { href: '/dashboard/casos-peru', label: 'Casos Perú' },
  { href: '/dashboard/pensamiento', label: 'Pensamiento Económico' },
  { href: '/dashboard/comparador/escuelas', label: 'Escuelas (comparador)' },
  { href: '/dashboard/comparador/escenarios', label: 'Escenarios (comparador)' },
  { href: '/dashboard/recursos', label: 'Recursos' },
  { href: '/dashboard/indicadores', label: 'Indicadores' },
];

export function SidebarNav({ isAdmin }: { isAdmin: boolean }) {
  return (
    <aside
      style={{
        width: 240,
        flexShrink: 0,
        borderRight: '1px solid var(--border-hairline)',
        padding: 'var(--space-6) var(--space-4)',
        display: 'flex',
        flexDirection: 'column',
        gap: 4,
        minHeight: '100vh',
      }}
    >
      <Link
        href="/"
        style={{
          fontFamily: 'var(--font-mono)',
          fontSize: 11,
          color: 'var(--text-muted)',
          marginBottom: 'var(--space-6)',
        }}
      >
        ← Volver al sitio
      </Link>

      {SECTIONS.map((section) => (
        <Link
          key={section.href}
          href={section.href}
          style={{
            padding: '8px 12px',
            borderRadius: 'var(--radius)',
            fontSize: 13,
            color: 'var(--text-primary)',
          }}
        >
          {section.label}
        </Link>
      ))}

      {isAdmin && (
        <Link
          href="/dashboard/usuarios"
          style={{ padding: '8px 12px', borderRadius: 'var(--radius)', fontSize: 13, color: 'var(--text-primary)' }}
        >
          Usuarios
        </Link>
      )}

      <form action={handleSignOut} style={{ marginTop: 'var(--space-8)' }}>
        <Button type="submit" variant="ghost" size="sm">
          Cerrar sesión
        </Button>
      </form>
    </aside>
  );
}

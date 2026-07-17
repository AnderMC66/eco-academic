'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { SignOut } from '@/infrastructure/auth/AuthActions';
import { Button } from '@/components/ui';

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

function isActive(pathname: string, href: string): boolean {
  if (href === '/dashboard') return pathname === '/dashboard';
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function SidebarNav({ isAdmin }: { isAdmin: boolean }) {
  const pathname = usePathname();
  const router = useRouter();

  async function handleSignOut() {
    await SignOut();
    router.push('/login');
    router.refresh();
  }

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
          className="sidebar-link"
          aria-current={isActive(pathname, section.href) ? 'page' : undefined}
        >
          {section.label}
        </Link>
      ))}

      {isAdmin && (
        <Link
          href="/dashboard/usuarios"
          className="sidebar-link"
          aria-current={isActive(pathname, '/dashboard/usuarios') ? 'page' : undefined}
        >
          Usuarios
        </Link>
      )}

      <div style={{ marginTop: 'var(--space-8)' }}>
        <Button type="button" variant="ghost" size="sm" onClick={handleSignOut}>
          Cerrar sesión
        </Button>
      </div>
    </aside>
  );
}

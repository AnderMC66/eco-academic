'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Menu, X } from 'lucide-react';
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
  const [open, setOpen] = useState(false);

  async function handleSignOut() {
    await SignOut();
    router.push('/login');
    router.refresh();
  }

  return (
    <aside className="dashboard-sidebar">
      <div className="dashboard-sidebar-header">
        <Link
          href="/"
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: 11,
            color: 'var(--text-muted)',
          }}
        >
          ← Volver al sitio
        </Link>

        <button
          type="button"
          className="dashboard-sidebar-toggle"
          aria-expanded={open}
          aria-controls="dashboard-sidebar-links"
          aria-label={open ? 'Cerrar menú del panel' : 'Abrir menú del panel'}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      <nav id="dashboard-sidebar-links" className={`dashboard-sidebar-links${open ? ' open' : ''}`}>
        {SECTIONS.map((section) => (
          <Link
            key={section.href}
            href={section.href}
            className="sidebar-link"
            aria-current={isActive(pathname, section.href) ? 'page' : undefined}
            onClick={() => setOpen(false)}
          >
            {section.label}
          </Link>
        ))}

        {isAdmin && (
          <Link
            href="/dashboard/usuarios"
            className="sidebar-link"
            aria-current={isActive(pathname, '/dashboard/usuarios') ? 'page' : undefined}
            onClick={() => setOpen(false)}
          >
            Usuarios
          </Link>
        )}

        <div style={{ marginTop: 'var(--space-8)' }}>
          <Button type="button" variant="ghost" size="sm" onClick={handleSignOut}>
            Cerrar sesión
          </Button>
        </div>
      </nav>
    </aside>
  );
}

'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui';

const LINKS = [
  { href: '/', label: 'Inicio' },
  { href: '/#materias', label: 'Materias' },
  { href: '/economistas', label: 'Economistas' },
  { href: '/pensamiento-economico', label: 'Pensamiento' },
  { href: '/comparador-escuelas', label: 'Comparador' },
  { href: '/economia-peruana', label: 'Perú' },
  { href: '/economia-regional', label: 'Regiones' },
  { href: '/inflacion-desigual', label: 'Inflación' },
  { href: '/economia-mundial', label: 'Macro Global' },
  { href: '/simulador-3d', label: 'Simulador' },
  { href: '/calculadoras', label: 'Calculadoras' },
  { href: '/recursos', label: 'Recursos' },
];

function isActive(pathname: string, href: string): boolean {
  const path = href.split('#')[0];
  if (!path || path === '/') return pathname === '/' && href === '/';
  return pathname === path || pathname.startsWith(`${path}/`);
}

export function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [hoveredPath, setHoveredPath] = useState(pathname);

  return (
    <nav className="site-nav">
      <div className="site-nav-inner">
        <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: 10 }} onClick={() => setOpen(false)}>
          <div
            style={{
              width: 28,
              height: 28,
              background: 'var(--brand)',
              borderRadius: 'var(--radius)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <svg viewBox="0 0 24 24" width={16} height={16} fill="none" stroke="#050E1A" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <line x1="18" y1="20" x2="18" y2="10" />
              <line x1="12" y1="20" x2="12" y2="4" />
              <line x1="6" y1="20" x2="6" y2="14" />
            </svg>
          </div>
          <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, letterSpacing: 'var(--tracking-wide)' }}>
            ECONO<span style={{ color: 'var(--brand)' }}>ACADÉMICA</span>
          </span>
        </Link>

        <div className="site-nav-links" onMouseLeave={() => setHoveredPath(pathname)}>
          {LINKS.map((link) => {
            const isHovered = hoveredPath === link.href;
            const active = isActive(pathname, link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className="site-nav-link"
                onMouseEnter={() => setHoveredPath(link.href)}
                aria-current={active ? 'page' : undefined}
                style={{ position: 'relative', padding: '6px 12px', zIndex: 1 }}
              >
                {isHovered && (
                  <motion.div
                    layoutId="nav-pill"
                    style={{
                      position: 'absolute',
                      inset: 0,
                      background: 'var(--cyan-a08)',
                      borderRadius: 'var(--radius)',
                      zIndex: -1,
                    }}
                    transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                  />
                )}
                {link.label}
              </Link>
            );
          })}
        </div>

        <div className="site-nav-cta">
          <Button href="/simulador-3d" variant="solid" size="sm">
            Simulador 3D
          </Button>
        </div>

        <button
          type="button"
          className="site-nav-toggle"
          aria-expanded={open}
          aria-controls="site-nav-mobile"
          aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      <div id="site-nav-mobile" className={`site-nav-mobile${open ? ' open' : ''}`}>
        {LINKS.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="site-nav-link"
            aria-current={isActive(pathname, link.href) ? 'page' : undefined}
            onClick={() => setOpen(false)}
          >
            {link.label}
          </Link>
        ))}
        <div style={{ marginTop: 8 }}>
          <Button href="/simulador-3d" variant="solid" size="sm" onClick={() => setOpen(false)}>
            Simulador 3D
          </Button>
        </div>
      </div>
    </nav>
  );
}

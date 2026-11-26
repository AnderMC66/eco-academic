'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, ChevronDown } from 'lucide-react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui';
import { GlobalSearch } from './GlobalSearch';
import type { SearchEntry } from '@/lib/search-index';

/**
 * 12 enlaces planos se desbordaban en pantallas medianas y no comunicaban
 * ninguna jerarquía. Ahora hay 4 entradas de primer nivel; el resto vive en
 * grupos desplegables que reflejan cómo se usa el sitio: aprender, explorar
 * datos, practicar.
 */
interface NavLink {
  href: string;
  label: string;
}

interface NavGroup {
  label: string;
  links: NavLink[];
}

const NAV_GROUPS: NavGroup[] = [
  {
    label: 'Aprender',
    links: [
      { href: '/#materias', label: 'Materias' },
      { href: '/economistas', label: 'Economistas' },
      { href: '/pensamiento-economico', label: 'Pensamiento económico' },
      { href: '/comparador-escuelas', label: 'Comparador de escuelas' },
    ],
  },
  {
    label: 'Datos',
    links: [
      { href: '/economia-peruana', label: 'Economía peruana' },
      { href: '/economia-regional', label: 'Explorador regional' },
      { href: '/inflacion-desigual', label: 'Inflación desigual' },
      { href: '/economia-mundial', label: 'Macro global' },
    ],
  },
  {
    label: 'Herramientas',
    links: [
      { href: '/simulador-3d', label: 'Simulador 3D' },
      { href: '/simulador-oferta-demanda', label: 'Oferta y demanda' },
      { href: '/simulador-keynesiano', label: 'Multiplicador keynesiano' },
      { href: '/calculadoras', label: 'Calculadoras VAN/TIR' },
      { href: '/materias/simulador-hipotesis', label: 'Pruebas de hipótesis' },
    ],
  },
];

const RECURSOS_LINK: NavLink = { href: '/recursos', label: 'Recursos' };

function isActive(pathname: string, href: string): boolean {
  const path = href.split('#')[0];
  if (!path || path === '/') return pathname === '/' && href === '/';
  return pathname === path || pathname.startsWith(`${path}/`);
}

/** Píldora compartida que sigue al puntero entre entradas del nav. */
function NavPill() {
  return (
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
  );
}

/**
 * Grupo desplegable. Se abre con hover, con foco de teclado (`:focus-within`
 * en CSS) y al activar el disparador con clic/Enter/Espacio.
 *
 * Ese último caso faltaba: el <button> publicaba `aria-expanded` pero no tenía
 * onClick, así que pulsarlo no hacía nada y el estado anunciado reflejaba el
 * hover del ratón, no el del menú. Quien navega con teclado o lector de
 * pantalla se encontraba con un botón que decía abrirse y no se abría.
 */
function NavDropdown({
  group,
  pathname,
  hovered,
  onHover,
  open,
  onToggle,
  onClose,
}: {
  group: NavGroup;
  pathname: string;
  hovered: boolean;
  onHover: () => void;
  open: boolean;
  onToggle: () => void;
  onClose: () => void;
}) {
  const groupActive = group.links.some((link) => isActive(pathname, link.href));

  return (
    <div
      className="site-nav-group"
      data-open={open || undefined}
      onMouseEnter={onHover}
      onKeyDown={(e) => {
        if (e.key === 'Escape' && open) {
          onClose();
          e.currentTarget.querySelector<HTMLButtonElement>('.site-nav-group-trigger')?.focus();
        }
      }}
      // Si el foco sale del grupo entero, el menú se cierra: si no, quedaba
      // abierto tras tabular fuera de él.
      onBlur={(e) => {
        if (open && !e.currentTarget.contains(e.relatedTarget as Node | null)) onClose();
      }}
    >
      <button
        type="button"
        className="site-nav-link site-nav-group-trigger"
        aria-expanded={open}
        data-active={groupActive || undefined}
        onClick={onToggle}
        style={{ position: 'relative', padding: '6px 12px', zIndex: 1 }}
      >
        {hovered && <NavPill />}
        {group.label}
        <ChevronDown size={14} aria-hidden="true" />
      </button>

      <div className="site-nav-menu">
        {group.links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="site-nav-menu-link"
            aria-current={isActive(pathname, link.href) ? 'page' : undefined}
            onClick={onClose}
          >
            {link.label}
          </Link>
        ))}
      </div>
    </div>
  );
}

export function Nav({ searchEntries = [] }: { searchEntries?: SearchEntry[] }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [hoveredPath, setHoveredPath] = useState(pathname);
  // Apertura explícita (clic/teclado), independiente del hover del ratón.
  const [grupoAbierto, setGrupoAbierto] = useState<string | null>(null);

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
          <Link
            href="/"
            className="site-nav-link"
            onMouseEnter={() => setHoveredPath('/')}
            aria-current={pathname === '/' ? 'page' : undefined}
            style={{ position: 'relative', padding: '6px 12px', zIndex: 1 }}
          >
            {hoveredPath === '/' && <NavPill />}
            Inicio
          </Link>

          {NAV_GROUPS.map((group) => (
            <NavDropdown
              key={group.label}
              group={group}
              pathname={pathname}
              hovered={hoveredPath === group.label}
              onHover={() => setHoveredPath(group.label)}
              open={grupoAbierto === group.label}
              onToggle={() => setGrupoAbierto((actual) => (actual === group.label ? null : group.label))}
              onClose={() => setGrupoAbierto(null)}
            />
          ))}

          <Link
            href={RECURSOS_LINK.href}
            className="site-nav-link"
            onMouseEnter={() => setHoveredPath(RECURSOS_LINK.href)}
            aria-current={isActive(pathname, RECURSOS_LINK.href) ? 'page' : undefined}
            style={{ position: 'relative', padding: '6px 12px', zIndex: 1 }}
          >
            {hoveredPath === RECURSOS_LINK.href && <NavPill />}
            {RECURSOS_LINK.label}
          </Link>
        </div>

        <div className="site-nav-cta" style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          {searchEntries.length > 0 && <GlobalSearch entries={searchEntries} />}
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

      {/* En móvil no hay hover: los grupos se listan expandidos, con su título
          como encabezado, en vez de esconder enlaces tras un desplegable. */}
      <div id="site-nav-mobile" className={`site-nav-mobile${open ? ' open' : ''}`}>
        <Link
          href="/"
          className="site-nav-link"
          aria-current={pathname === '/' ? 'page' : undefined}
          onClick={() => setOpen(false)}
        >
          Inicio
        </Link>

        {NAV_GROUPS.map((group) => (
          <div key={group.label} className="site-nav-mobile-group">
            <div className="site-nav-mobile-heading">{group.label}</div>
            {group.links.map((link) => (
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
          </div>
        ))}

        <Link
          href={RECURSOS_LINK.href}
          className="site-nav-link"
          aria-current={isActive(pathname, RECURSOS_LINK.href) ? 'page' : undefined}
          onClick={() => setOpen(false)}
        >
          {RECURSOS_LINK.label}
        </Link>

        <div style={{ marginTop: 8 }}>
          <Button href="/simulador-3d" variant="solid" size="sm" onClick={() => setOpen(false)}>
            Simulador 3D
          </Button>
        </div>
      </div>
    </nav>
  );
}

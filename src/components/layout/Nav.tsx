import Link from 'next/link';
import { Button } from '@/components/ui';

const LINKS = [
  { href: '/', label: 'Inicio' },
  { href: '/#materias', label: 'Materias' },
  { href: '/economistas', label: 'Economistas' },
  { href: '/economia-peruana', label: 'Perú' },
  { href: '/datos-economicos', label: 'Datos' },
  { href: '/recursos', label: 'Recursos' },
];

export function Nav() {
  return (
    <nav
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 50,
        backdropFilter: 'blur(12px)',
        background: 'rgba(5,14,26,0.94)',
        borderBottom: '1px solid var(--border-hairline)',
      }}
    >
      <div
        style={{
          maxWidth: 'var(--container-max)',
          margin: '0 auto',
          padding: '0 24px',
          height: 'var(--nav-height)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 24,
        }}
      >
        <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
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
            <svg viewBox="0 0 24 24" width={16} height={16} fill="none" stroke="#050E1A" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="20" x2="18" y2="10" />
              <line x1="12" y1="20" x2="12" y2="4" />
              <line x1="6" y1="20" x2="6" y2="14" />
            </svg>
          </div>
          <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, letterSpacing: 'var(--tracking-wide)' }}>
            ECONO<span style={{ color: 'var(--brand)' }}>ACADÉMICA</span>
          </span>
        </Link>

        <div style={{ display: 'flex', alignItems: 'center', gap: 20, flexWrap: 'wrap' }}>
          {LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              style={{ fontSize: 13, color: 'var(--text-muted)', fontWeight: 500 }}
            >
              {link.label}
            </Link>
          ))}
        </div>

        <Link href="/simulador-3d">
          <Button variant="solid" size="sm">
            Simulador 3D
          </Button>
        </Link>
      </div>
    </nav>
  );
}

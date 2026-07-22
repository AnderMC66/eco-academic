import Link from 'next/link';

const MATERIAS = [
  { href: '/materias/macroeconomia', label: 'Macroeconomía' },
  { href: '/materias/microeconomia', label: 'Microeconomía' },
  { href: '/materias/estadistica', label: 'Estadística' },
  { href: '/materias/matematicas', label: 'Matemáticas' },
  { href: '/materias/economia-politica', label: 'Economía Política' },
];

const HERRAMIENTAS = [
  { href: '/simulador-3d', label: 'Simulador 3D' },
  { href: '/simulador-oferta-demanda', label: 'Oferta y Demanda' },
  { href: '/calculadoras', label: 'Calculadora VAN/TIR' },
  { href: '/economia-mundial', label: 'Panel de Datos' },
  { href: '/inflacion-desigual', label: 'Mapa de Inflación Desigual' },
  { href: '/materias/simulador-hipotesis', label: 'Hipótesis' },
];

const CONTENIDO = [
  { href: '/economistas', label: 'Economistas' },
  { href: '/pensamiento-economico', label: 'Pensamiento Económico' },
  { href: '/comparador-escuelas', label: 'Comparador de Escuelas' },
  { href: '/economia-peruana', label: 'Economía Peruana' },
  { href: '/recursos', label: 'Recursos' },
];

function FootColumn({ title, links }: { title: string; links: { href: string; label: string }[] }) {
  return (
    <div>
      <div
        style={{
          fontFamily: 'var(--font-mono)',
          fontSize: 10,
          color: 'var(--text-muted)',
          letterSpacing: 'var(--tracking-label)',
          marginBottom: 12,
        }}
      >
        {title}
      </div>
      <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 8 }}>
        {links.map((link) => (
          <li key={link.href}>
            <Link href={link.href} style={{ fontSize: 13, color: 'var(--text-muted)' }}>
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer() {
  return (
    <footer style={{ borderTop: '1px solid var(--border-hairline)', marginTop: 'var(--space-24)' }}>
      <div style={{ maxWidth: 'var(--container-max)', margin: '0 auto', padding: 'var(--space-16) 24px' }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: 'var(--space-8)',
          }}
        >
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
              <div
                style={{
                  width: 20,
                  height: 20,
                  background: 'var(--brand)',
                  borderRadius: 'var(--radius)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="#050E1A" strokeWidth={2}>
                  <line x1="18" y1="20" x2="18" y2="10" />
                  <line x1="12" y1="20" x2="12" y2="4" />
                  <line x1="6" y1="20" x2="6" y2="14" />
                </svg>
              </div>
              <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: 13 }}>
                ECONO<span style={{ color: 'var(--brand)' }}>ACADÉMICA</span>
              </span>
            </div>
            <p style={{ fontSize: 13, color: 'var(--text-muted)', maxWidth: 280 }}>
              Economía para principiantes y avanzados. Datos del BCRP, simuladores interactivos y los grandes
              economistas.
            </p>
          </div>
          <FootColumn title="MATERIAS" links={MATERIAS} />
          <FootColumn title="CONTENIDO" links={CONTENIDO} />
          <FootColumn title="HERRAMIENTAS" links={HERRAMIENTAS} />
        </div>

        <div
          style={{
            marginTop: 'var(--space-12)',
            paddingTop: 'var(--space-6)',
            borderTop: '1px solid var(--border-soft)',
            display: 'flex',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 12,
            fontSize: 12,
            color: 'var(--text-muted)',
          }}
        >
          <span>
            © 2026 EconoAcadémica · Perú · Creado por{' '}
            <a href="https://github.com/rodrigocapiz67-tech" style={{ color: 'var(--text-muted)' }}>
              RACAPIA.MM
            </a>
          </span>
          <div style={{ display: 'flex', gap: 16 }}>
            <a href="https://github.com/rodrigocapiz67-tech/eco-academic">GitHub</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

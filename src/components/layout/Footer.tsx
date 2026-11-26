import Link from 'next/link';
import { getMaterias } from '@/lib/content';

const GITHUB_USUARIO = 'https://github.com/AnderMC66';
const GITHUB_REPO = 'https://github.com/AnderMC66/eco-academic';

const HERRAMIENTAS = [
  { href: '/simulador-3d', label: 'Simulador 3D' },
  { href: '/simulador-oferta-demanda', label: 'Oferta y Demanda' },
  { href: '/simulador-keynesiano', label: 'Multiplicador Keynesiano' },
  { href: '/calculadoras', label: 'Calculadoras VAN/TIR/WACC' },
  { href: '/economia-mundial', label: 'Panel de Datos' },
  { href: '/inflacion-desigual', label: 'Mapa de Inflación Desigual' },
  { href: '/materias/simulador-hipotesis', label: 'Hipótesis' },
];

const CONTENIDO = [
  { href: '/economistas', label: 'Economistas' },
  { href: '/pensamiento-economico', label: 'Pensamiento Económico' },
  { href: '/comparador-escuelas', label: 'Comparador de Escuelas' },
  { href: '/economia-peruana', label: 'Economía Peruana' },
  { href: '/economia-regional', label: 'Explorador Regional' },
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

/**
 * La lista de materias estaba fija en 5 entradas. Al añadirse cuatro materias
 * nuevas a la base (economía conductual, finanzas públicas, dinero y banca,
 * comercio internacional), el pie dejó de reflejar el sitio: el sitemap sí las
 * recogía, pero desde el pie no había forma de llegar a ellas.
 */
export async function Footer() {
  const materias = await getMaterias();
  const enlacesMaterias = materias.map((m) => ({ href: `/materias/${m.slug}`, label: m.nombre }));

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
          <FootColumn title="MATERIAS" links={enlacesMaterias} />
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
            <a href={GITHUB_USUARIO} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--text-muted)' }}>
              RACAPIA.MM
            </a>
          </span>
          <div style={{ display: 'flex', gap: 16 }}>
            <a href={GITHUB_REPO} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

import Link from 'next/link';
import Image from 'next/image';
import { getMaterias, getEconomistas, getIndicadores } from '@/lib/content';
import { getMacroTrimestralPeru, type MacroTrimestral, type PuntoTrimestral } from '@/lib/macro-peru';
import { Card, StatBlock, Button, MicroLabel, Tag, FadeIn } from '@/components/ui';
import { getIcon } from '@/lib/icon-map';
import styles from './page.module.css';

const HERRAMIENTAS = [
  { href: '/calculadoras', nombre: 'Calculadoras financieras', icon: 'calculator' },
  { href: '/simulador-3d', nombre: 'Simulador 3D', icon: 'cpu' },
  { href: '/simulador-oferta-demanda', nombre: 'Oferta y Demanda', icon: 'trending-up' },
  { href: '/simulador-keynesiano', nombre: 'Multiplicador Keynesiano', icon: 'layers' },
  { href: '/materias/simulador-hipotesis', nombre: 'Pruebas de Hipótesis', icon: 'flask-conical' },
];

/**
 * Geometría del mini-gráfico de portada. La inflación puede venir con huecos
 * al final (el mes de cierre del último trimestre aún no se publica), así que
 * cada serie se dibuja solo sobre los puntos que sí tienen valor.
 */
function buildMiniChartGeometry(data: PuntoTrimestral[]) {
  const width = 320;
  const height = 170;
  const pad = { l: 26, r: 6, t: 8, b: 20 };
  const paso = data.length > 1 ? (width - pad.l - pad.r) / (data.length - 1) : 0;
  const xs = data.map((_, i) => pad.l + i * paso);

  const all = data.flatMap((d) => (d.inf === null ? [d.pbi] : [d.pbi, d.inf]));
  const min = Math.min(...all);
  const max = Math.max(...all);
  // Serie plana: sin rango, (v - min) / 0 sería NaN y el path saldría vacío.
  const span = max - min || 1;
  const y = (v: number) => pad.t + (1 - (v - min) / span) * (height - pad.t - pad.b);

  const puntos = (key: 'pbi' | 'inf') =>
    data
      .map((d, i) => ({ x: xs[i], v: d[key] }))
      .filter((p): p is { x: number; v: number } => p.v !== null);

  const line = (key: 'pbi' | 'inf') =>
    puntos(key)
      .map((p, i) => `${i ? 'L' : 'M'}${p.x},${y(p.v)}`)
      .join(' ');

  const area = (key: 'pbi' | 'inf') => {
    const ps = puntos(key);
    if (ps.length === 0) return '';
    return `${line(key)} L${ps[ps.length - 1].x},${height - pad.b} L${ps[0].x},${height - pad.b} Z`;
  };

  return { width, height, pad, xs, line, area };
}

/**
 * Tarjeta del gráfico macro de portada. Devuelve null cuando el BCRP no
 * respondió: antes que enseñar un gráfico vacío bajo una insignia "BCRP DATA",
 * la portada se renderiza sin él.
 */
function HeroMacroChart({ macro }: { macro: MacroTrimestral }) {
  const { puntos, ultimo } = macro;
  if (!ultimo || puntos.length < 2) return null;

  const geo = buildMiniChartGeometry(puntos);

  return (
      <Card cornerAccent padding={28} className={styles.chartCard} hover>
        <div className={styles.chartHeader}>
          <div>
            <div className={styles.chartTitle}>
              Perú · PBI &amp; Inflación trimestral
            </div>
            <div className={styles.chartValue}>
              {ultimo.pbi > 0 ? '+' : ''}{ultimo.pbi.toFixed(1)}%{' '}
              <span className={styles.chartTrend}>
                {/* La flecha estaba fija en ▲: un trimestre en contracción se
                    anunciaba con flecha al alza y una cifra negativa al lado. */}
                {ultimo.pbi >= 0 ? '▲' : '▼'} PBI {ultimo.q}
              </span>
            </div>
          </div>
          <div className={styles.badge}>
            BCRP DATA
          </div>
        </div>

        <div className={styles.chartSvgWrapper}>
          <svg
            viewBox={`0 0 ${geo.width} ${geo.height}`}
            width="100%"
            height="100%"
            preserveAspectRatio="none"
            role="img"
            aria-label={`Evolución trimestral del PBI y la inflación del Perú, de ${puntos[0].q} a ${ultimo.q}`}
          >
            <defs>
              <linearGradient id="pbiG" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#00C8E8" stopOpacity={0.28} />
                <stop offset="95%" stopColor="#00C8E8" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="infG" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#F0A500" stopOpacity={0.18} />
                <stop offset="95%" stopColor="#F0A500" stopOpacity={0} />
              </linearGradient>
            </defs>
            {[0.25, 0.5, 0.75].map((t) => {
              const gy = geo.pad.t + t * (geo.height - geo.pad.t - geo.pad.b);
              return (
                <line
                  key={t}
                  x1={geo.pad.l}
                  x2={geo.width - geo.pad.r}
                  y1={gy}
                  y2={gy}
                  stroke="rgba(255,255,255,0.04)"
                  strokeDasharray="3 3"
                />
              );
            })}
            <path className="animate-fade-area" d={geo.area('pbi')} fill="url(#pbiG)" />
            <path className="animate-fade-area" d={geo.area('inf')} fill="url(#infG)" />
            <path className="animate-draw" d={geo.line('inf')} fill="none" stroke="#F0A500" strokeWidth={1.5} />
            <path className="animate-draw" d={geo.line('pbi')} fill="none" stroke="#00C8E8" strokeWidth={2} />
            {puntos.map((d, i) => (
              <text
                key={d.q}
                x={geo.xs[i]}
                y={geo.height - 6}
                fill="#5B7A9A"
                fontSize={7}
                fontFamily="var(--font-mono)"
                textAnchor="middle"
              >
                {d.q}
              </text>
            ))}
          </svg>
        </div>

        <div className={styles.chartLegend}>
          <div className={styles.legendItem}>
            <svg width="20" height="8">
              <line x1="0" y1="4" x2="20" y2="4" stroke="#00C8E8" strokeWidth={1.5} />
            </svg>
            PBI (%)
          </div>
          <div className={styles.legendItem}>
            <svg width="20" height="8">
              <line x1="0" y1="4" x2="20" y2="4" stroke="#F0A500" strokeWidth={1.5} strokeDasharray="5 3" />
            </svg>
            Inflación (%)
          </div>
        </div>
      </Card>
  );
}

export default async function Home() {
  const [materias, todosEconomistas, todosIndicadores, macro] = await Promise.all([
    getMaterias(),
    getEconomistas(),
    getIndicadores('dashboard'),
    getMacroTrimestralPeru(),
  ]);

  const economistas = todosEconomistas.slice(0, 3);
  const indicadores = todosIndicadores.slice(0, 4);
  const penUsd = todosIndicadores.find((i) => i.simbolo === 'PEN/USD');
  const tasaRef = todosIndicadores.find((i) => i.simbolo === 'BCRP-TASA-REF');

  return (
    <main>
      <section className={styles.heroSection}>
        {/* Abstract 3D Hero Background Image */}
        <div className={styles.heroBg} />

        <FadeIn delay={0.1} direction="up">
          <MicroLabel>Economía para todos</MicroLabel>
          <h1 className={styles.heroTitle}>
            Economía para Principiantes
          </h1>
          <p className={styles.heroDescription}>
            Conceptos fundamentales explicados de forma simple: macroeconomía, microeconomía, estadística,
            matemáticas y economía política — con datos reales del Perú.
          </p>
          <div className={styles.heroActions}>
            <Button href="#materias" variant="solid" size="lg">
              Explorar materias
            </Button>
            <Button href="/simulador-3d" variant="outline" size="lg">
              Ver simulador 3D
            </Button>
          </div>
        </FadeIn>

        <FadeIn delay={0.3} direction="left" className={styles.chartContainer}>
          <HeroMacroChart macro={macro} />

          <FadeIn delay={0.5}>
            {penUsd && (
              <div className="hero-float hero-float--bl">
                <Card padding={13} style={{ paddingLeft: 18, paddingRight: 18 }}>
                  <StatBlock
                    label="PEN / USD"
                    value={penUsd.valor}
                    change={penUsd.cambio || undefined}
                    direction={penUsd.direccion}
                    size="sm"
                  />
                </Card>
              </div>
            )}

            {tasaRef && (
              <div className="hero-float hero-float--tr">
                <Card padding={13} style={{ paddingLeft: 18, paddingRight: 18, borderColor: 'rgba(240,165,0,0.22)' }}>
                  <StatBlock label="BCRP Tasa Ref." value={tasaRef.valor} valueColor="var(--accent)" size="sm" />
                </Card>
              </div>
            )}
          </FadeIn>
        </FadeIn>
      </section>

      {/* Indicadores */}
      {indicadores.length > 0 && (
        <section className={styles.section} style={{ paddingTop: 0 }}>
          <div className={styles.grid} style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))' }}>
            {indicadores.map((ind, i) => (
              <FadeIn key={ind.simbolo} delay={0.1 * i} direction="up">
                <Card hover>
                  <StatBlock label={ind.etiqueta} value={ind.valor} change={ind.cambio} direction={ind.direccion} />
                </Card>
              </FadeIn>
            ))}
          </div>
        </section>
      )}

      {/* Materias */}
      <section id="materias" className={styles.section}>
        <FadeIn>
          <div className={styles.sectionHeader}>
            <div style={{ flex: 1 }}>
              <MicroLabel>Materias</MicroLabel>
              <h2 className={styles.sectionTitle}>
                Aprende paso a paso
              </h2>
            </div>
            <div className={styles.sectionIcon}>
              <Image src="/images/materias-icon.jpg" alt="Icono abstracto de materias" width={90} height={90} />
            </div>
          </div>
        </FadeIn>
        <div className={styles.grid}>
          {materias.map((materia, i) => {
            const Icon = getIcon(materia.icono);
            return (
              <FadeIn key={materia.slug} delay={0.1 * (i % 3)} direction="up" style={{ height: '100%' }}>
                <Link href={`/materias/${materia.slug}`} style={{ display: 'block', height: '100%' }}>
                <Card hover cornerAccent style={{ height: '100%' }}>
                  <Icon size={28} color={materia.color} />
                  <h3 className={styles.cardTitle}>
                    {materia.nombre}
                  </h3>
                  <p className={styles.cardDesc}>{materia.descripcion}</p>
                </Card>
              </Link>
            </FadeIn>
            );
          })}
        </div>
      </section>

      {/* Economistas */}
      {economistas.length > 0 && (
        <section className={styles.section}>
          <FadeIn>
            <div className={styles.sectionHeader}>
              <div style={{ flex: 1 }}>
                <MicroLabel>Economistas</MicroLabel>
                <h2 className={styles.sectionTitle}>
                  Las grandes ideas
                </h2>
              </div>
              <div className={styles.sectionIcon}>
                <Image src="/images/economist-bust.jpg" alt="Busto de cristal de economista" width={90} height={90} />
              </div>
            </div>
          </FadeIn>
          <div className={styles.grid}>
            {economistas.map((economista, i) => (
              <FadeIn key={economista.slug} delay={0.1 * i} direction="up" style={{ height: '100%' }}>
                <Link href={`/economistas/${economista.slug}`} style={{ display: 'block', height: '100%' }}>
                <Card hover style={{ height: '100%' }}>
                  <Tag>{economista.escuela}</Tag>
                  <h3 className={styles.cardTitle}>
                    {economista.nombre}
                  </h3>
                </Card>
              </Link>
            </FadeIn>
            ))}
          </div>
          <FadeIn delay={0.3} style={{ marginTop: 32 }}>
            <Button href="/economistas" variant="outline">
              Ver todos
            </Button>
          </FadeIn>
        </section>
      )}

      {/* Herramientas */}
      <section className={styles.section} style={{ paddingBottom: 'var(--space-24)' }}>
        <FadeIn>
          <MicroLabel>Herramientas</MicroLabel>
          <h2 className={styles.sectionTitle} style={{ marginBottom: 32 }}>
            Aprende haciendo
          </h2>
        </FadeIn>
        <div className={styles.grid} style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))' }}>
          {HERRAMIENTAS.map((tool, i) => {
            const Icon = getIcon(tool.icon);
            return (
              <FadeIn key={tool.href} delay={0.1 * i} direction="up" style={{ height: '100%' }}>
                <Link href={tool.href} style={{ display: 'block', height: '100%' }}>
                <Card hover style={{ height: '100%' }}>
                  <Icon size={26} color="var(--accent)" />
                  <h3 className={styles.cardTitle} style={{ fontSize: 18 }}>{tool.nombre}</h3>
                </Card>
              </Link>
            </FadeIn>
            );
          })}
        </div>
      </section>

      {/* CTA */}
      <section className={styles.ctaSection}>
        <div className={styles.ctaBg} />
        <div className={styles.ctaGradient} />
        <FadeIn delay={0.2} direction="up" className={styles.ctaContent}>
          <MicroLabel>Sin costo · Sin tarjeta</MicroLabel>
          <h2 className={styles.ctaTitle}>
            Empieza a entender la economía
            <br />
            <span className={styles.ctaHighlight}>
              que te rodea.
            </span>
          </h2>
          <p className={styles.ctaDesc}>
            Accede gratis a materias, simuladores y datos del BCRP. Aprende a tu ritmo, en español, con ejemplos de la
            economía peruana.
          </p>
          <div className={styles.ctaActions}>
            <Button href="/recursos" variant="solid" size="lg">
              Explorar recursos
            </Button>
            <Button href="/simulador-3d" variant="outline" size="lg">
              Ver el simulador 3D
            </Button>
          </div>
        </FadeIn>
      </section>
    </main>
  );
}

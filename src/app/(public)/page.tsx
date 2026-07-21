import Link from 'next/link';
import Image from 'next/image';
import { GetServiceProvider } from '@/infrastructure/DependencyInjection';
import { GetMateriasHandler } from '@/application/materias';
import { GetEconomistasHandler } from '@/application/economistas';
import { GetIndicadoresHandler } from '@/application/indicadores';
import { Card, StatBlock, Button, MicroLabel, Tag, FadeIn } from '@/components/ui';
import { getIcon } from '@/lib/icon-map';
import styles from './page.module.css';

const HERRAMIENTAS = [
  { href: '/calculadoras', nombre: 'Calculadora VAN/TIR/WACC', icon: 'calculator' },
  { href: '/simulador-3d', nombre: 'Simulador 3D', icon: 'cpu' },
  { href: '/simulador-oferta-demanda', nombre: 'Oferta y Demanda', icon: 'trending-up' },
  { href: '/materias/simulador-hipotesis', nombre: 'Pruebas de Hipótesis', icon: 'flask-conical' },
];

// PBI e inflación trimestral del Perú (Q1 2023 – Q4 2024). Serie de
// referencia del hero, tal como en el sitio anterior — no viene de Supabase.
const GDP_TRIMESTRAL = [
  { q: 'Q1 23', pbi: 1.2, inf: 8.8 },
  { q: 'Q2 23', pbi: 0.7, inf: 8.1 },
  { q: 'Q3 23', pbi: -0.6, inf: 6.4 },
  { q: 'Q4 23', pbi: -0.4, inf: 4.2 },
  { q: 'Q1 24', pbi: 1.8, inf: 3.1 },
  { q: 'Q2 24', pbi: 3.1, inf: 2.8 },
  { q: 'Q3 24', pbi: 3.6, inf: 2.5 },
  { q: 'Q4 24', pbi: 3.9, inf: 2.4 },
];

function buildMiniChartGeometry(data: typeof GDP_TRIMESTRAL) {
  const width = 320;
  const height = 170;
  const pad = { l: 26, r: 6, t: 8, b: 20 };
  const xs = data.map((_, i) => pad.l + (i * (width - pad.l - pad.r)) / (data.length - 1));
  const all = data.flatMap((d) => [d.pbi, d.inf]);
  const min = Math.min(...all);
  const max = Math.max(...all);
  const y = (v: number) => pad.t + (1 - (v - min) / (max - min)) * (height - pad.t - pad.b);
  const line = (key: 'pbi' | 'inf') => data.map((d, i) => `${i ? 'L' : 'M'}${xs[i]},${y(d[key])}`).join(' ');
  const area = (key: 'pbi' | 'inf') =>
    `${line(key)} L${xs[xs.length - 1]},${height - pad.b} L${xs[0]},${height - pad.b} Z`;
  return { width, height, pad, xs, line, area };
}

export default async function Home() {
  const sp = GetServiceProvider();

  const [materiasResult, economistasResult, indicadoresResult] = await Promise.all([
    new GetMateriasHandler(sp.materiaRepository).Handle(),
    new GetEconomistasHandler(sp.economistaRepository).Handle(),
    new GetIndicadoresHandler(sp.indicadorRepository).Handle({ soloDashboard: true }),
  ]);

  const materias = materiasResult.isSuccess ? materiasResult.value! : [];
  const economistas = economistasResult.isSuccess ? economistasResult.value!.slice(0, 3) : [];
  const todosIndicadores = indicadoresResult.isSuccess ? indicadoresResult.value! : [];
  const indicadores = todosIndicadores.slice(0, 4);
  const penUsd = todosIndicadores.find((i) => i.simbolo === 'PEN/USD');
  const tasaRef = todosIndicadores.find((i) => i.simbolo === 'BCRP-TASA-REF');
  const chart = buildMiniChartGeometry(GDP_TRIMESTRAL);
  const ultimoTrimestre = GDP_TRIMESTRAL[GDP_TRIMESTRAL.length - 1];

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
          <Card cornerAccent padding={28} className={styles.chartCard} hover>
            <div className={styles.chartHeader}>
              <div>
                <div className={styles.chartTitle}>
                  Perú · PBI &amp; Inflación trimestral
                </div>
                <div className={styles.chartValue}>
                  {ultimoTrimestre.pbi > 0 ? '+' : ''}{ultimoTrimestre.pbi}%{' '}
                  <span className={styles.chartTrend}>
                    ▲ PBI {ultimoTrimestre.q}
                  </span>
                </div>
              </div>
              <div className={styles.badge}>
                BCRP DATA
              </div>
            </div>

            <div className={styles.chartSvgWrapper}>
              <svg
                viewBox={`0 0 ${chart.width} ${chart.height}`}
                width="100%"
                height="100%"
                preserveAspectRatio="none"
                role="img"
                aria-label={`Evolución trimestral del PBI y la inflación del Perú, de ${GDP_TRIMESTRAL[0].q} a ${ultimoTrimestre.q}`}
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
                  const gy = chart.pad.t + t * (chart.height - chart.pad.t - chart.pad.b);
                  return (
                    <line
                      key={t}
                      x1={chart.pad.l}
                      x2={chart.width - chart.pad.r}
                      y1={gy}
                      y2={gy}
                      stroke="rgba(255,255,255,0.04)"
                      strokeDasharray="3 3"
                    />
                  );
                })}
                <path className="animate-fade-area" d={chart.area('pbi')} fill="url(#pbiG)" />
                <path className="animate-fade-area" d={chart.area('inf')} fill="url(#infG)" />
                <path className="animate-draw" d={chart.line('inf')} fill="none" stroke="#F0A500" strokeWidth={1.5} />
                <path className="animate-draw" d={chart.line('pbi')} fill="none" stroke="#00C8E8" strokeWidth={2} />
                {GDP_TRIMESTRAL.map((d, i) => (
                  <text
                    key={d.q}
                    x={chart.xs[i]}
                    y={chart.height - 6}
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

          <FadeIn delay={0.5}>
            {penUsd && (
              <div className="hero-float hero-float--bl">
                <Card padding={13} style={{ paddingLeft: 18, paddingRight: 18 }}>
                  <StatBlock
                    label="PEN / USD"
                    value={penUsd.valor}
                    change={`▲ ${penUsd.cambio}`}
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
                <Link href={`/economistas#${economista.slug}`} style={{ display: 'block', height: '100%' }}>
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

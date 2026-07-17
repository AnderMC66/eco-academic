import Link from 'next/link';
import { GetServiceProvider } from '@/infrastructure/DependencyInjection';
import { GetMateriasHandler } from '@/application/materias';
import { GetEconomistasHandler } from '@/application/economistas';
import { GetIndicadoresHandler } from '@/application/indicadores';
import { Card, StatBlock, Button, MicroLabel, Tag, FadeIn } from '@/components/ui';
import { getIcon } from '@/lib/icon-map';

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
      <section
        style={{
          maxWidth: 'var(--container-max)',
          margin: '0 auto',
          padding: 'var(--space-20) 24px var(--space-24)',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: 48,
          alignItems: 'center',
        }}
      >
        {/* Abstract 3D Hero Background Image */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: '120vh',
            backgroundImage: 'url(/images/hero-abstract.jpg)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            opacity: 0.15,
            zIndex: -1,
            maskImage: 'radial-gradient(ellipse at top, black 30%, transparent 70%)',
            WebkitMaskImage: 'radial-gradient(ellipse at top, black 30%, transparent 70%)',
          }}
        />

        <FadeIn delay={0.1} direction="up">
          <MicroLabel>Economía para todos</MicroLabel>
          <h1
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'var(--text-hero)',
              lineHeight: 'var(--leading-tight)',
              letterSpacing: 'var(--tracking-hero)',
              marginTop: 12,
              maxWidth: '38ch',
              background: 'linear-gradient(135deg, #E8EDF5 0%, #5B7A9A 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              color: 'transparent',
            }}
          >
            Economía para Principiantes
          </h1>
          <p style={{ marginTop: 20, maxWidth: '52ch', color: 'var(--text-muted)', fontSize: 'var(--text-16)' }}>
            Conceptos fundamentales explicados de forma simple: macroeconomía, microeconomía, estadística,
            matemáticas y economía política — con datos reales del Perú.
          </p>
          <div style={{ display: 'flex', gap: 12, marginTop: 28, flexWrap: 'wrap' }}>
            <Button href="#materias" variant="solid">
              Explorar materias
            </Button>
            <Button href="/simulador-3d" variant="outline">
              Ver simulador 3D
            </Button>
          </div>
        </FadeIn>

        <FadeIn delay={0.3} direction="left" style={{ position: 'relative', marginTop: 20, marginBottom: 24 }}>
          <Card cornerAccent padding={28}>
            <div
              style={{
                display: 'flex',
                alignItems: 'flex-start',
                justifyContent: 'space-between',
                marginBottom: 20,
                gap: 12,
              }}
            >
              <div>
                <div
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: 10,
                    color: 'var(--text-muted)',
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                    marginBottom: 4,
                  }}
                >
                  Perú · PBI &amp; Inflación trimestral
                </div>
                <div
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: 28,
                    fontWeight: 700,
                    lineHeight: 1,
                    color: 'var(--text-primary)',
                  }}
                >
                  {ultimoTrimestre.pbi > 0 ? '+' : ''}{ultimoTrimestre.pbi}%{' '}
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--data-up)' }}>
                    ▲ PBI {ultimoTrimestre.q}
                  </span>
                </div>
              </div>
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: 10,
                  color: 'var(--data-up)',
                  background: 'rgba(0,196,122,0.08)',
                  border: '1px solid rgba(0,196,122,0.2)',
                  padding: '4px 8px',
                  borderRadius: 'var(--radius)',
                  whiteSpace: 'nowrap',
                }}
              >
                BCRP DATA
              </div>
            </div>

            <div style={{ height: 185, marginBottom: 12 }}>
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

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 20,
                fontFamily: 'var(--font-mono)',
                fontSize: 10,
                color: 'var(--text-muted)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <svg width="20" height="8">
                  <line x1="0" y1="4" x2="20" y2="4" stroke="#00C8E8" strokeWidth={1.5} />
                </svg>
                PBI (%)
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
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
        <section style={{ maxWidth: 'var(--container-max)', margin: '0 auto', padding: '0 24px var(--space-16)' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16 }}>
            {indicadores.map((ind, i) => (
              <FadeIn key={ind.simbolo} delay={0.1 * i} direction="up">
                <Card>
                  <StatBlock label={ind.etiqueta} value={ind.valor} change={ind.cambio} direction={ind.direccion} />
                </Card>
              </FadeIn>
            ))}
          </div>
        </section>
      )}

      {/* Materias */}
      <section id="materias" style={{ maxWidth: 'var(--container-max)', margin: '0 auto', padding: 'var(--space-16) 24px' }}>
        <FadeIn>
          <div style={{ display: 'flex', alignItems: 'center', gap: 24, marginBottom: 24 }}>
            <div style={{ flex: 1 }}>
              <MicroLabel>Materias</MicroLabel>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-display)', marginTop: 8 }}>
                Aprende paso a paso
              </h2>
            </div>
            <div style={{ width: 90, height: 90, borderRadius: 16, overflow: 'hidden', border: '1px solid var(--border-hairline)', boxShadow: 'var(--shadow-float)' }}>
              <img src="/images/materias-icon.jpg" alt="Icono abstracto de materias" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
          </div>
        </FadeIn>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 16 }}>
          {materias.map((materia, i) => {
            const Icon = getIcon(materia.icono);
            return (
              <FadeIn key={materia.slug} delay={0.1 * (i % 3)} direction="up">
                <Link href={`/materias/${materia.slug}`}>
                <Card hover cornerAccent>
                  <Icon size={24} color={materia.color} />
                  <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-lg)', marginTop: 12 }}>
                    {materia.nombre}
                  </h3>
                  <p style={{ marginTop: 8, fontSize: 13, color: 'var(--text-muted)' }}>{materia.descripcion}</p>
                </Card>
              </Link>
            </FadeIn>
            );
          })}
        </div>
      </section>

      {/* Economistas */}
      {economistas.length > 0 && (
        <section style={{ maxWidth: 'var(--container-max)', margin: '0 auto', padding: 'var(--space-16) 24px' }}>
          <FadeIn>
            <div style={{ display: 'flex', alignItems: 'center', gap: 24, marginBottom: 24 }}>
              <div style={{ flex: 1 }}>
                <MicroLabel>Economistas</MicroLabel>
                <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-display)', marginTop: 8 }}>
                  Las grandes ideas
                </h2>
              </div>
              <div style={{ width: 90, height: 90, borderRadius: 16, overflow: 'hidden', border: '1px solid var(--border-hairline)', boxShadow: 'var(--shadow-float)' }}>
                <img src="/images/economist-bust.jpg" alt="Busto de cristal de economista" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
            </div>
          </FadeIn>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 16 }}>
            {economistas.map((economista, i) => (
              <FadeIn key={economista.slug} delay={0.1 * i} direction="up">
                <Link href={`/economistas#${economista.slug}`}>
                <Card hover>
                  <Tag>{economista.escuela}</Tag>
                  <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-lg)', marginTop: 12 }}>
                    {economista.nombre}
                  </h3>
                </Card>
              </Link>
            </FadeIn>
            ))}
          </div>
          <FadeIn delay={0.3} style={{ marginTop: 20 }}>
            <Button href="/economistas" variant="outline">
              Ver todos
            </Button>
          </FadeIn>
        </section>
      )}

      {/* Herramientas */}
      <section style={{ maxWidth: 'var(--container-max)', margin: '0 auto', padding: 'var(--space-16) 24px var(--space-24)' }}>
        <FadeIn>
          <MicroLabel>Herramientas</MicroLabel>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-display)', marginTop: 8, marginBottom: 24 }}>
            Aprende haciendo
          </h2>
        </FadeIn>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 16 }}>
          {HERRAMIENTAS.map((tool, i) => {
            const Icon = getIcon(tool.icon);
            return (
              <FadeIn key={tool.href} delay={0.1 * i} direction="up">
                <Link href={tool.href}>
                <Card hover>
                  <Icon size={22} color="var(--accent)" />
                  <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 16, marginTop: 12 }}>{tool.nombre}</h3>
                </Card>
              </Link>
            </FadeIn>
            );
          })}
        </div>
      </section>

      {/* CTA */}
      <section style={{ position: 'relative', overflow: 'hidden', textAlign: 'center' }}>
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: 'url(/images/cta-bg.jpg)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            opacity: 0.7,
            mixBlendMode: 'lighten'
          }}
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(to bottom, var(--background) 0%, transparent 50%, var(--background) 100%)',
          }}
        />
        <FadeIn delay={0.2} direction="up" style={{ position: 'relative', maxWidth: '48rem', margin: '0 auto', padding: '96px 24px' }}>
          <MicroLabel>Sin costo · Sin tarjeta</MicroLabel>
          <h2
            style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 800,
              fontSize: 'clamp(2.2rem, 4.5vw, 3.2rem)',
              lineHeight: 1.05,
              letterSpacing: '-0.03em',
              marginTop: 18,
              marginBottom: 18,
              background: 'linear-gradient(135deg, #fff 0%, #94a3b8 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            Empieza a entender la economía
            <br />
            <span style={{ 
              background: 'linear-gradient(135deg, var(--brand) 0%, var(--accent) 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent', 
            }}>
              que te rodea.
            </span>
          </h2>
          <p style={{ fontSize: 16, color: 'var(--text-muted)', lineHeight: 1.75, maxWidth: 460, margin: '0 auto 32px' }}>
            Accede gratis a materias, simuladores y datos del BCRP. Aprende a tu ritmo, en español, con ejemplos de la
            economía peruana.
          </p>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12, flexWrap: 'wrap' }}>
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

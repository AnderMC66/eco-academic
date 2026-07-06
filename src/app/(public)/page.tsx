import Link from 'next/link';
import { GetServiceProvider } from '@/infrastructure/DependencyInjection';
import { GetMateriasHandler } from '@/application/materias';
import { GetEconomistasHandler } from '@/application/economistas';
import { GetIndicadoresHandler } from '@/application/indicadores';
import { Card, StatBlock, Button, MicroLabel, Tag } from '@/components/ui';
import { getIcon } from '@/lib/icon-map';

const HERRAMIENTAS = [
  { href: '/calculadoras', nombre: 'Calculadora VAN/TIR/WACC', icon: 'calculator' },
  { href: '/simulador-3d', nombre: 'Simulador 3D', icon: 'cpu' },
  { href: '/simulador-oferta-demanda', nombre: 'Oferta y Demanda', icon: 'trending-up' },
  { href: '/materias/simulador-hipotesis', nombre: 'Pruebas de Hipótesis', icon: 'flask-conical' },
];

export default async function Home() {
  const sp = GetServiceProvider();

  const [materiasResult, economistasResult, indicadoresResult] = await Promise.all([
    new GetMateriasHandler(sp.materiaRepository).Handle(),
    new GetEconomistasHandler(sp.economistaRepository).Handle(),
    new GetIndicadoresHandler(sp.indicadorRepository).Handle({ soloDashboard: true }),
  ]);

  const materias = materiasResult.isSuccess ? materiasResult.value! : [];
  const economistas = economistasResult.isSuccess ? economistasResult.value!.slice(0, 3) : [];
  const indicadores = indicadoresResult.isSuccess ? indicadoresResult.value!.slice(0, 4) : [];

  return (
    <main>
      {/* Hero */}
      <section style={{ maxWidth: 'var(--container-max)', margin: '0 auto', padding: 'var(--space-20) 24px var(--space-16)' }}>
        <MicroLabel>Economía para todos</MicroLabel>
        <h1
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'var(--text-hero)',
            lineHeight: 'var(--leading-tight)',
            letterSpacing: 'var(--tracking-hero)',
            marginTop: 12,
            maxWidth: '38ch',
          }}
        >
          Economía para Principiantes
        </h1>
        <p style={{ marginTop: 20, maxWidth: '52ch', color: 'var(--text-muted)', fontSize: 'var(--text-16)' }}>
          Conceptos fundamentales explicados de forma simple: macroeconomía, microeconomía, estadística,
          matemáticas y economía política — con datos reales del Perú.
        </p>
        <div style={{ display: 'flex', gap: 12, marginTop: 28 }}>
          <Link href="#materias">
            <Button variant="solid">Explorar materias</Button>
          </Link>
          <Link href="/simulador-3d">
            <Button variant="outline">Ver simulador 3D</Button>
          </Link>
        </div>
      </section>

      {/* Indicadores */}
      {indicadores.length > 0 && (
        <section style={{ maxWidth: 'var(--container-max)', margin: '0 auto', padding: '0 24px var(--space-16)' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16 }}>
            {indicadores.map((ind) => (
              <Card key={ind.simbolo}>
                <StatBlock label={ind.etiqueta} value={ind.valor} change={ind.cambio} direction={ind.direccion} />
              </Card>
            ))}
          </div>
        </section>
      )}

      {/* Materias */}
      <section id="materias" style={{ maxWidth: 'var(--container-max)', margin: '0 auto', padding: 'var(--space-16) 24px' }}>
        <MicroLabel>Materias</MicroLabel>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-display)', marginTop: 8, marginBottom: 24 }}>
          Aprende paso a paso
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 16 }}>
          {materias.map((materia) => {
            const Icon = getIcon(materia.icono);
            return (
              <Link key={materia.slug} href={`/materias/${materia.slug}`}>
                <Card hover cornerAccent>
                  <Icon size={24} color={materia.color} />
                  <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-lg)', marginTop: 12 }}>
                    {materia.nombre}
                  </h3>
                  <p style={{ marginTop: 8, fontSize: 13, color: 'var(--text-muted)' }}>{materia.descripcion}</p>
                </Card>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Economistas */}
      {economistas.length > 0 && (
        <section style={{ maxWidth: 'var(--container-max)', margin: '0 auto', padding: 'var(--space-16) 24px' }}>
          <MicroLabel>Economistas</MicroLabel>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-display)', marginTop: 8, marginBottom: 24 }}>
            Las grandes ideas
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 16 }}>
            {economistas.map((economista) => (
              <Link key={economista.slug} href={`/economistas#${economista.slug}`}>
                <Card hover>
                  <Tag>{economista.escuela}</Tag>
                  <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-lg)', marginTop: 12 }}>
                    {economista.nombre}
                  </h3>
                </Card>
              </Link>
            ))}
          </div>
          <div style={{ marginTop: 20 }}>
            <Link href="/economistas">
              <Button variant="outline">Ver todos</Button>
            </Link>
          </div>
        </section>
      )}

      {/* Herramientas */}
      <section style={{ maxWidth: 'var(--container-max)', margin: '0 auto', padding: 'var(--space-16) 24px var(--space-24)' }}>
        <MicroLabel>Herramientas</MicroLabel>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-display)', marginTop: 8, marginBottom: 24 }}>
          Aprende haciendo
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 16 }}>
          {HERRAMIENTAS.map((tool) => {
            const Icon = getIcon(tool.icon);
            return (
              <Link key={tool.href} href={tool.href}>
                <Card hover>
                  <Icon size={22} color="var(--accent)" />
                  <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 16, marginTop: 12 }}>{tool.nombre}</h3>
                </Card>
              </Link>
            );
          })}
        </div>
      </section>
    </main>
  );
}

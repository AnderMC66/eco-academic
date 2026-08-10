import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { getEconomistaSlugsParaPrerender, getEconomistaBySlug } from '@/lib/content';
import { etiquetaEscuela } from '@/lib/escuelas';
import { Card, MicroLabel, Tag, Button } from '@/components/ui';
import { MarkdownRenderer } from '@/components/content/MarkdownRenderer';
import { getIcon } from '@/lib/icon-map';
import { SITE_URL } from '@/lib/site';

const UserIcon = getIcon('user');

interface EconomistaPageParams {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const slugs = await getEconomistaSlugsParaPrerender();
  return slugs.map((slug) => ({ slug }));
}

function rangoAnios(nacimiento: number | null, fallecimiento: number | null) {
  if (!nacimiento) return null;
  if (!fallecimiento) return `${nacimiento} – presente`;
  return `${nacimiento} – ${fallecimiento}`;
}

/** Primer párrafo de la biografía, sin marcas Markdown, para meta description. */
function resumen(biografiaMd: string, limite = 155): string {
  const plano = biografiaMd
    .split(/\n\s*\n/)[0]
    .replace(/[#*_`>[\]]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
  return plano.length > limite ? `${plano.slice(0, limite - 1).trimEnd()}…` : plano;
}

export async function generateMetadata({ params }: EconomistaPageParams): Promise<Metadata> {
  const { slug } = await params;
  const economista = await getEconomistaBySlug(slug);
  if (!economista) return { title: 'Economista no encontrado' };

  const descripcion = resumen(economista.biografiaMd);
  const url = `${SITE_URL}/economistas/${economista.slug}`;

  return {
    title: economista.nombre,
    description: descripcion,
    alternates: { canonical: url },
    openGraph: {
      title: economista.nombre,
      description: descripcion,
      url,
      type: 'profile',
      images: economista.fotoUrl ? [economista.fotoUrl] : undefined,
    },
  };
}

export default async function EconomistaPage({ params }: EconomistaPageParams) {
  const { slug } = await params;
  const economista = await getEconomistaBySlug(slug);

  if (!economista) {
    notFound();
  }

  const anios = rangoAnios(economista.anioNacimiento, economista.anioFallecimiento);
  const escuela = etiquetaEscuela(economista.escuela);

  // Datos estructurados: permiten a los buscadores entender que la página
  // describe a una persona concreta, no un artículo genérico.
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: economista.nombre,
    description: resumen(economista.biografiaMd, 300),
    url: `${SITE_URL}/economistas/${economista.slug}`,
    jobTitle: 'Economista',
    ...(economista.pais ? { nationality: economista.pais } : {}),
    ...(economista.anioNacimiento ? { birthDate: String(economista.anioNacimiento) } : {}),
    ...(economista.anioFallecimiento ? { deathDate: String(economista.anioFallecimiento) } : {}),
    ...(economista.fotoUrl ? { image: economista.fotoUrl } : {}),
    ...(economista.obras.length > 0
      ? { knowsAbout: economista.aportes, subjectOf: economista.obras.map((o) => ({ '@type': 'Book', name: o })) }
      : {}),
  };

  return (
    <main
      style={{ maxWidth: 'var(--container-max)', margin: '0 auto', padding: 'var(--space-16) 24px var(--space-24)' }}
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <nav aria-label="Migas de pan" style={{ marginBottom: 24, fontSize: 13 }}>
        <Link href="/economistas" style={{ color: 'var(--text-muted)' }}>
          ← Economistas
        </Link>
      </nav>

      <article>
        <header style={{ display: 'flex', gap: 24, flexWrap: 'wrap', alignItems: 'flex-start' }}>
          <div
            style={{
              width: 128,
              height: 128,
              flexShrink: 0,
              borderRadius: 'var(--radius)',
              overflow: 'hidden',
              background: 'var(--surface-well)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {economista.fotoUrl ? (
              <Image
                src={economista.fotoUrl}
                alt={`Retrato de ${economista.nombre}`}
                width={128}
                height={128}
                sizes="128px"
                priority
                style={{ objectFit: 'cover', width: '100%', height: '100%' }}
              />
            ) : (
              <UserIcon size={44} color="var(--text-muted)" aria-hidden="true" />
            )}
          </div>

          <div style={{ flex: 1, minWidth: 260 }}>
            <MicroLabel>Economista</MicroLabel>
            <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-display)', marginTop: 8 }}>
              {economista.nombre}
            </h1>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center', marginTop: 12 }}>
              <Tag>{escuela}</Tag>
              <span style={{ fontSize: 13, color: 'var(--text-muted)' }}>
                {[anios, economista.pais].filter(Boolean).join(' · ')}
              </span>
            </div>
          </div>
        </header>

        {economista.cita && (
          <blockquote
            style={{
              marginTop: 32,
              paddingLeft: 20,
              borderLeft: '2px solid var(--brand)',
              fontFamily: 'var(--font-display)',
              fontSize: 'var(--text-lg)',
              fontStyle: 'italic',
            }}
          >
            “{economista.cita}”
            {economista.citaAutor && (
              <footer style={{ marginTop: 8, fontSize: 12, color: 'var(--text-muted)', fontStyle: 'normal' }}>
                — {economista.citaAutor}
              </footer>
            )}
          </blockquote>
        )}

        <div style={{ marginTop: 32 }}>
          <MarkdownRenderer>{economista.biografiaMd}</MarkdownRenderer>
        </div>

        <div
          style={{
            marginTop: 40,
            display: 'grid',
            gap: 24,
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          }}
        >
          {economista.aportes.length > 0 && (
            <Card cornerAccent>
              <MicroLabel variant="plain">Aportes principales</MicroLabel>
              <ul style={{ marginTop: 12, paddingLeft: 20 }}>
                {economista.aportes.map((aporte) => (
                  <li key={aporte} style={{ marginTop: 6, fontSize: 13 }}>
                    {aporte}
                  </li>
                ))}
              </ul>
            </Card>
          )}

          {economista.obras.length > 0 && (
            <Card>
              <MicroLabel variant="plain">Obras</MicroLabel>
              <ul style={{ marginTop: 12, paddingLeft: 20 }}>
                {economista.obras.map((obra) => (
                  <li key={obra} style={{ marginTop: 6, fontSize: 13 }}>
                    {obra}
                  </li>
                ))}
              </ul>
            </Card>
          )}
        </div>

        <div style={{ marginTop: 40, display: 'flex', gap: 12, flexWrap: 'wrap' }}>
          <Button href="/economistas" variant="outline">
            Ver todos los economistas
          </Button>
          <Button href="/pensamiento-economico" variant="ghost">
            Línea de tiempo del pensamiento
          </Button>
        </div>
      </article>
    </main>
  );
}

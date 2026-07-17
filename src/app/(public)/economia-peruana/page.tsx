import { GetServiceProvider } from '@/infrastructure/DependencyInjection';
import { GetCasosPeruHandler } from '@/application/casos-peru';
import { Card, MicroLabel, Tag } from '@/components/ui';
import { MarkdownRenderer } from '@/components/content/MarkdownRenderer';
import { getIcon } from '@/lib/icon-map';

export const metadata = {
  title: 'Economía Peruana',
  description: 'Casos aplicados de economía peruana: conceptos económicos explicados a través de la realidad del Perú.',
};

export default async function EconomiaPeruanaPage() {
  const sp = GetServiceProvider();
  const result = await new GetCasosPeruHandler(sp.casoPeruRepository).Handle();
  const casos = result.isSuccess ? result.value! : [];

  return (
    <main style={{ maxWidth: 'var(--container-max)', margin: '0 auto', padding: 'var(--space-16) 24px var(--space-24)' }}>
      <MicroLabel>Economía Peruana</MicroLabel>
      <h1
        style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'var(--text-display)',
          marginTop: 8,
          marginBottom: 32,
        }}
      >
        Casos aplicados
      </h1>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 20 }}>
        {casos.map((caso) => {
          const Icon = getIcon(caso.icono);
          return (
            <Card key={caso.slug} cornerAccent>
              <Icon size={22} color="var(--brand)" />
              <MicroLabel variant="plain" style={{ marginTop: 12 }}>
                {caso.eyebrow}
              </MicroLabel>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-lg)', marginTop: 8 }}>
                {caso.titulo}
              </h2>

              <div style={{ marginTop: 12 }}>
                <MarkdownRenderer>{caso.cuerpoMd}</MarkdownRenderer>
              </div>

              {caso.conceptoAplicado && (
                <div style={{ marginTop: 16 }}>
                  <Tag color="#F0A500">{caso.conceptoAplicado}</Tag>
                </div>
              )}

              {caso.pregunta && (
                <p
                  style={{
                    marginTop: 16,
                    paddingTop: 16,
                    borderTop: '1px solid var(--border-soft)',
                    fontStyle: 'italic',
                    color: 'var(--text-muted)',
                    fontSize: 13,
                  }}
                >
                  {caso.pregunta}
                </p>
              )}
            </Card>
          );
        })}
      </div>
    </main>
  );
}

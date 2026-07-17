import { MicroLabel } from '@/components/ui';
import { SimuladorOfertaDemanda, CalculadoraElasticidad } from '@/components/tools/SimuladorOfertaDemanda';

export const metadata = {
  title: 'Oferta y Demanda',
  description:
    'Simulador interactivo de oferta y demanda: ajusta pendientes y elasticidad, aplica impuestos y observa la pérdida de eficiencia en tiempo real.',
};

export default function SimuladorOfertaDemandaPage() {
  return (
    <main style={{ maxWidth: 'var(--container-max)', margin: '0 auto', padding: 'var(--space-16) 24px var(--space-24)' }}>
      <section style={{ marginBottom: 'var(--space-16)' }}>
        <MicroLabel>Microeconomía</MicroLabel>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-display)', marginTop: 8 }}>
          Simulador de Oferta y Demanda
        </h1>
        <p style={{ marginTop: 8, color: 'var(--text-muted)', maxWidth: '70ch', fontSize: 13 }}>
          Este modelo usa curvas lineales. La demanda es P = a − b·Q y la oferta es P = c + d·Q. Ajusta las
          pendientes para cambiar la elasticidad, o aplica un impuesto por unidad para ver la pérdida de eficiencia.
          Basado en el análisis marshalliano de mercados (Mankiw, <em>Principios de Economía</em>, cap. 4–8).
        </p>
      </section>

      <SimuladorOfertaDemanda />
      <CalculadoraElasticidad />
    </main>
  );
}

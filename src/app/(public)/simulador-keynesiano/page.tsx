import { MicroLabel } from '@/components/ui';
import { SimuladorKeynesiano } from '@/components/tools/SimuladorKeynesianoLazy';

export const metadata = {
  title: 'Simulador del Multiplicador Keynesiano',
  description:
    'Simulador interactivo de política fiscal y multiplicador keynesiano: ajusta la propensión a consumir, impuestos y gasto público para ver las rondas de expansión del PIB.',
};

export default function SimuladorKeynesianoPage() {
  return (
    <main style={{ maxWidth: 'var(--container-max)', margin: '0 auto', padding: 'var(--space-16) 24px var(--space-24)' }}>
      <section style={{ marginBottom: 'var(--space-12)' }}>
        <MicroLabel>Macroeconomía</MicroLabel>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-display)', marginTop: 8 }}>
          Simulador del Multiplicador Keynesiano
        </h1>
        <p style={{ marginTop: 8, color: 'var(--text-muted)', maxWidth: '70ch', fontSize: 13 }}>
          Explora cómo un aumento en el gasto público (ΔG) o la inversión privada (ΔI) se multiplica en rondas
          sucesivas de consumo e ingreso, moderado por el ahorro y los impuestos.
        </p>
      </section>

      <SimuladorKeynesiano />
    </main>
  );
}

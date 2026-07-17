import { SimuladorHipotesis } from '@/components/tools/SimuladorHipotesisLazy';
import { MicroLabel } from '@/components/ui';

export const metadata = {
  title: 'Pruebas de Hipótesis',
  description:
    'Simulador de pruebas de hipótesis estadísticas: ajusta los parámetros y observa en tiempo real cómo cambian las regiones de rechazo.',
};

export default function SimuladorHipotesisPage() {
  return (
    <main style={{ maxWidth: 'var(--container-max)', margin: '0 auto', padding: 'var(--space-16) 24px var(--space-24)' }}>
      <section style={{ marginBottom: 'var(--space-16)' }}>
        <MicroLabel>Estadística</MicroLabel>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-display)', marginTop: 8 }}>
          Simulador: Pruebas de Hipótesis
        </h1>
        <p style={{ marginTop: 8, color: 'var(--text-muted)', maxWidth: '60ch', fontSize: 13 }}>
          Ajusta los parámetros y observa cómo cambian las regiones de rechazo en tiempo real. Si el estadístico
          cae en la región de rechazo (α), se rechaza H₀.
        </p>
      </section>

      <SimuladorHipotesis />
    </main>
  );
}

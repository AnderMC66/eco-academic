import { MicroLabel } from '@/components/ui';
import { Calculadoras } from '@/components/tools/Calculadoras';

export const metadata = {
  title: 'Calculadoras Financieras',
  description: 'Calculadoras de matemática financiera y estadística inferencial: VAN, TIR, WACC y más, paso a paso.',
};

export default function CalculadorasPage() {
  return (
    <main style={{ maxWidth: 'var(--container-max)', margin: '0 auto', padding: 'var(--space-16) 24px var(--space-24)' }}>
      <section style={{ marginBottom: 'var(--space-16)' }}>
        <MicroLabel>Herramientas</MicroLabel>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-display)', marginTop: 8 }}>
          Calculadoras
        </h1>
        <p style={{ marginTop: 8, color: 'var(--text-muted)', maxWidth: '60ch', fontSize: 13 }}>
          Matemática financiera y estadística inferencial, paso a paso.
        </p>
      </section>

      <Calculadoras />
    </main>
  );
}

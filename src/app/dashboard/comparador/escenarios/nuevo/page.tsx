import { EscenarioForm } from '@/components/dashboard/EscenarioForm';

export const metadata = { title: 'Nuevo escenario' };

export default function NuevoEscenarioPage() {
  return (
    <div>
      <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-2xl)', marginBottom: 24 }}>
        Nuevo escenario
      </h1>
      <EscenarioForm />
    </div>
  );
}

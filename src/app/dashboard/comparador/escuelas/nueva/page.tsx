import { EscuelaForm } from '@/components/dashboard/EscuelaForm';

export const metadata = { title: 'Nueva escuela' };

export default function NuevaEscuelaPage() {
  return (
    <div>
      <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-2xl)', marginBottom: 24 }}>
        Nueva escuela
      </h1>
      <EscuelaForm />
    </div>
  );
}

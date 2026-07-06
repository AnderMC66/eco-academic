import { PensamientoEventoForm } from '@/components/dashboard/PensamientoEventoForm';

export const metadata = { title: 'Nuevo evento · Pensamiento Económico' };

export default function NuevoPensamientoEventoPage() {
  return (
    <div>
      <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-2xl)', marginBottom: 24 }}>
        Nuevo evento
      </h1>
      <PensamientoEventoForm />
    </div>
  );
}

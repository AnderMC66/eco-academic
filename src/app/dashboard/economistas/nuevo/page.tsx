import { EconomistaForm } from '@/components/dashboard/EconomistaForm';

export const metadata = { title: 'Nuevo economista · Admin' };

export default function NuevoEconomistaPage() {
  return (
    <div>
      <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-2xl)', marginBottom: 24 }}>
        Nuevo economista
      </h1>
      <EconomistaForm />
    </div>
  );
}

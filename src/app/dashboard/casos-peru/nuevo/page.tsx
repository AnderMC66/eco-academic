import { CasoPeruForm } from '@/components/dashboard/CasoPeruForm';

export const metadata = { title: 'Nuevo caso Perú · Admin' };

export default function NuevoCasoPeruPage() {
  return (
    <div>
      <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-2xl)', marginBottom: 24 }}>
        Nuevo caso Perú
      </h1>
      <CasoPeruForm />
    </div>
  );
}

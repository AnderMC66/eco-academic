import { MateriaForm } from '@/components/dashboard/MateriaForm';

export const metadata = { title: 'Nueva materia · Admin' };

export default function NuevaMateriaPage() {
  return (
    <div>
      <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-2xl)', marginBottom: 24 }}>
        Nueva materia
      </h1>
      <MateriaForm />
    </div>
  );
}

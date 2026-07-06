import { CategoriaRecursoForm } from '@/components/dashboard/CategoriaRecursoForm';

export const metadata = { title: 'Nueva categoría de recursos' };

export default function NuevaCategoriaRecursoPage() {
  return (
    <div>
      <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-2xl)', marginBottom: 24 }}>
        Nueva categoría de recursos
      </h1>
      <CategoriaRecursoForm />
    </div>
  );
}

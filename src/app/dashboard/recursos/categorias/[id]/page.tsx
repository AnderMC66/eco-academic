import { notFound } from 'next/navigation';
import { GetServiceProvider } from '@/infrastructure/DependencyInjection';
import { GetCategoriaRecursoByIdHandler } from '@/application/recursos';
import { CategoriaRecursoForm } from '@/components/dashboard/CategoriaRecursoForm';
import { DeleteButton } from '@/components/dashboard/DeleteButton';

export const metadata = { title: 'Editar categoría de recursos' };

interface Params {
  params: Promise<{ id: string }>;
}

export default async function EditarCategoriaRecursoPage({ params }: Params) {
  const { id } = await params;
  const sp = GetServiceProvider();

  const result = await new GetCategoriaRecursoByIdHandler(sp.categoriaRecursoRepository).Handle({ id });
  if (result.isFailure) {
    notFound();
  }
  const categoria = result.value!;

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-2xl)' }}>Editar categoría</h1>
        <DeleteButton
          url={`/api/recursos/categorias/${id}`}
          confirmMessage={`¿Eliminar la categoría "${categoria.nombre}"? Los recursos asociados también se eliminarán.`}
          redirectTo="/dashboard/recursos/categorias"
        />
      </div>

      <CategoriaRecursoForm
        categoriaId={id}
        defaultValues={{
          slug: categoria.slug,
          nombre: categoria.nombre,
          icono: categoria.icono,
          orden: categoria.orden,
        }}
      />
    </div>
  );
}

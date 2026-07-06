import { notFound } from 'next/navigation';
import { GetServiceProvider } from '@/infrastructure/DependencyInjection';
import { GetRecursoByIdHandler, GetCategoriasRecursosHandler } from '@/application/recursos';
import { RecursoForm } from '@/components/dashboard/RecursoForm';
import { DeleteButton } from '@/components/dashboard/DeleteButton';

export const metadata = { title: 'Editar recurso' };

interface Params {
  params: Promise<{ id: string }>;
}

export default async function EditarRecursoPage({ params }: Params) {
  const { id } = await params;
  const sp = GetServiceProvider();

  const [recursoResult, categoriasResult] = await Promise.all([
    new GetRecursoByIdHandler(sp.recursoRepository).Handle({ id }),
    new GetCategoriasRecursosHandler(sp.categoriaRecursoRepository).Handle(),
  ]);

  if (recursoResult.isFailure) {
    notFound();
  }
  const recurso = recursoResult.value!;
  const categorias = categoriasResult.isSuccess ? categoriasResult.value! : [];

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-2xl)' }}>Editar recurso</h1>
        <DeleteButton
          url={`/api/recursos/${id}`}
          confirmMessage={`¿Eliminar el recurso "${recurso.titulo}"?`}
          redirectTo="/dashboard/recursos"
        />
      </div>

      <RecursoForm
        recursoId={id}
        categorias={categorias}
        defaultValues={{
          categoriaId: recurso.categoriaId,
          titulo: recurso.titulo,
          tag: recurso.tag,
          descripcion: recurso.descripcion,
          highlightLabel: recurso.highlightLabel ?? '',
          highlightValue: recurso.highlightValue ?? '',
          urlExterna: recurso.urlExterna,
          icono: recurso.icono,
          orden: recurso.orden,
        }}
      />
    </div>
  );
}

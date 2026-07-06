import { notFound } from 'next/navigation';
import { GetServiceProvider } from '@/infrastructure/DependencyInjection';
import { GetTemaByIdHandler } from '@/application/temas';
import { TemaForm } from '@/components/dashboard/TemaForm';
import { DeleteButton } from '@/components/dashboard/DeleteButton';

interface Params {
  params: Promise<{ id: string }>;
}

export const metadata = { title: 'Editar tema · Admin' };

export default async function EditarTemaPage({ params }: Params) {
  const { id } = await params;
  const sp = GetServiceProvider();

  const result = await new GetTemaByIdHandler(sp.temaRepository).Handle({ id });
  if (result.isFailure) {
    notFound();
  }
  const tema = result.value!;

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-2xl)' }}>Editar tema</h1>
        <DeleteButton
          url={`/api/temas/${id}`}
          confirmMessage={`¿Eliminar el tema "${tema.titulo}"?`}
          redirectTo={`/dashboard/materias/${tema.materiaId}`}
        />
      </div>

      <TemaForm
        materiaId={tema.materiaId}
        temaId={id}
        defaultValues={{
          slug: tema.slug,
          titulo: tema.titulo,
          bodyMd: tema.bodyMd,
          tieneHerramienta: tema.tieneHerramienta,
          herramientaRef: tema.herramientaRef ?? '',
          orden: tema.orden,
        }}
      />
    </div>
  );
}

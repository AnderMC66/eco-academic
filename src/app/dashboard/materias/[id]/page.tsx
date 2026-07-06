import Link from 'next/link';
import { notFound } from 'next/navigation';
import { GetServiceProvider } from '@/infrastructure/DependencyInjection';
import { GetMateriaByIdHandler } from '@/application/materias';
import { GetTemasByMateriaHandler } from '@/application/temas';
import { Tema } from '@/domain/entities/Tema';
import { Button } from '@/components/ui';
import { DataTable } from '@/components/dashboard/DataTable';
import { MateriaForm } from '@/components/dashboard/MateriaForm';
import { DeleteButton } from '@/components/dashboard/DeleteButton';

interface Params {
  params: Promise<{ id: string }>;
}

export default async function EditarMateriaPage({ params }: Params) {
  const { id } = await params;
  const sp = GetServiceProvider();

  const materiaResult = await new GetMateriaByIdHandler(sp.materiaRepository).Handle({ id });
  if (materiaResult.isFailure) {
    notFound();
  }
  const materia = materiaResult.value!;

  const temasResult = await new GetTemasByMateriaHandler(sp.temaRepository).Handle({ materiaId: id });
  const temas = temasResult.isSuccess ? temasResult.value! : [];

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-2xl)' }}>Editar materia</h1>
        <DeleteButton
          url={`/api/materias/${id}`}
          confirmMessage={`¿Eliminar la materia "${materia.nombre}"? Esto también borrará sus temas.`}
          redirectTo="/dashboard/materias"
        />
      </div>

      <MateriaForm
        materiaId={id}
        defaultValues={{
          slug: materia.slug,
          nombre: materia.nombre,
          descripcion: materia.descripcion,
          icono: materia.icono,
          color: materia.color,
          orden: materia.orden,
        }}
      />

      <div style={{ marginTop: 40 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-lg)' }}>Temas</h2>
          <Link href={`/dashboard/materias/${id}/temas/nuevo`}>
            <Button variant="solid" size="sm">
              Nuevo tema
            </Button>
          </Link>
        </div>

        <DataTable<Tema>
          rows={temas}
          rowKey={(t) => t.id}
          editHref={(t) => `/dashboard/temas/${t.id}`}
          emptyMessage="Esta materia todavía no tiene temas."
          columns={[
            { header: 'Orden', render: (t) => t.orden },
            { header: 'Slug', render: (t) => t.slug },
            { header: 'Título', render: (t) => t.titulo },
            { header: 'Herramienta', render: (t) => (t.tieneHerramienta ? t.herramientaRef ?? 'sí' : '—') },
          ]}
        />
      </div>
    </div>
  );
}

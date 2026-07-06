import { notFound } from 'next/navigation';
import { GetServiceProvider } from '@/infrastructure/DependencyInjection';
import { GetEscuelaByIdHandler } from '@/application/comparador';
import { EscuelaForm } from '@/components/dashboard/EscuelaForm';

interface Params {
  params: Promise<{ id: string }>;
}

export const metadata = { title: 'Editar escuela' };

export default async function EditarEscuelaPage({ params }: Params) {
  const { id } = await params;
  const sp = GetServiceProvider();
  const result = await new GetEscuelaByIdHandler(sp.escuelaRepository).Handle({ id });

  if (result.isFailure) {
    notFound();
  }
  const escuela = result.value!;

  return (
    <div>
      <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-2xl)', marginBottom: 24 }}>
        Editar escuela
      </h1>
      <EscuelaForm
        escuelaId={escuela.id}
        initialValues={{
          slug: escuela.slug,
          nombre: escuela.nombre,
          figuras: escuela.figuras,
          color: escuela.color,
          orden: escuela.orden,
        }}
      />
    </div>
  );
}

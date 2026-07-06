import { notFound } from 'next/navigation';
import { GetServiceProvider } from '@/infrastructure/DependencyInjection';
import { GetCasoPeruByIdHandler } from '@/application/casos-peru';
import { CasoPeruForm } from '@/components/dashboard/CasoPeruForm';

interface Params {
  params: Promise<{ id: string }>;
}

export const metadata = { title: 'Editar caso Perú · Admin' };

export default async function EditarCasoPeruPage({ params }: Params) {
  const { id } = await params;
  const sp = GetServiceProvider();
  const result = await new GetCasoPeruByIdHandler(sp.casoPeruRepository).Handle({ id });

  if (result.isFailure) {
    notFound();
  }
  const caso = result.value!;

  return (
    <div>
      <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-2xl)', marginBottom: 24 }}>
        Editar caso Perú
      </h1>
      <CasoPeruForm
        casoId={caso.id}
        initialValues={{
          slug: caso.slug,
          icono: caso.icono,
          eyebrow: caso.eyebrow,
          titulo: caso.titulo,
          cuerpoMd: caso.cuerpoMd,
          conceptoAplicado: caso.conceptoAplicado,
          pregunta: caso.pregunta,
          orden: caso.orden,
        }}
      />
    </div>
  );
}

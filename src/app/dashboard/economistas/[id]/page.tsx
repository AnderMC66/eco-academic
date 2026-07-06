import { notFound } from 'next/navigation';
import { GetServiceProvider } from '@/infrastructure/DependencyInjection';
import { GetEconomistaByIdHandler } from '@/application/economistas';
import { EconomistaForm } from '@/components/dashboard/EconomistaForm';

interface Params {
  params: Promise<{ id: string }>;
}

export const metadata = { title: 'Editar economista · Admin' };

export default async function EditarEconomistaPage({ params }: Params) {
  const { id } = await params;
  const sp = GetServiceProvider();
  const result = await new GetEconomistaByIdHandler(sp.economistaRepository).Handle({ id });

  if (result.isFailure) {
    notFound();
  }
  const economista = result.value!;

  return (
    <div>
      <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-2xl)', marginBottom: 24 }}>
        Editar economista
      </h1>
      <EconomistaForm
        economistaId={economista.id}
        initialValues={{
          slug: economista.slug,
          nombre: economista.nombre,
          anioNacimiento: economista.anioNacimiento ?? null,
          anioFallecimiento: economista.anioFallecimiento ?? null,
          pais: economista.pais ?? null,
          escuela: economista.escuela,
          fotoUrl: economista.fotoUrl ?? null,
          cita: economista.cita ?? null,
          citaAutor: economista.citaAutor ?? null,
          biografiaMd: economista.biografiaMd,
          aportes: economista.aportes,
          obras: economista.obras,
          orden: economista.orden,
        }}
      />
    </div>
  );
}

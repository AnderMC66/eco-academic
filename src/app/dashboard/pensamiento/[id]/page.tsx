import { notFound } from 'next/navigation';
import { GetServiceProvider } from '@/infrastructure/DependencyInjection';
import { GetPensamientoEventoByIdHandler } from '@/application/pensamiento-economico';
import { PensamientoEventoForm } from '@/components/dashboard/PensamientoEventoForm';

export const metadata = { title: 'Editar evento · Pensamiento Económico' };

interface Params {
  params: Promise<{ id: string }>;
}

export default async function EditarPensamientoEventoPage({ params }: Params) {
  const { id } = await params;
  const sp = GetServiceProvider();
  const result = await new GetPensamientoEventoByIdHandler(sp.pensamientoEventoRepository).Handle({ id });

  if (result.isFailure) {
    notFound();
  }
  const evento = result.value!;

  return (
    <div>
      <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-2xl)', marginBottom: 24 }}>
        Editar evento
      </h1>
      <PensamientoEventoForm
        eventoId={evento.id}
        defaults={{
          escuela: evento.escuela,
          periodo: evento.periodo,
          titulo: evento.titulo,
          cuerpoMd: evento.cuerpoMd,
          cita: evento.cita,
          figuras: evento.figuras,
          orden: evento.orden,
        }}
      />
    </div>
  );
}

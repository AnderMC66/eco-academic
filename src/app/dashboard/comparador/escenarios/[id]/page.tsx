import { notFound } from 'next/navigation';
import { GetServiceProvider } from '@/infrastructure/DependencyInjection';
import { GetEscenarioByIdHandler, GetEscuelasHandler } from '@/application/comparador';
import { EscenarioForm } from '@/components/dashboard/EscenarioForm';
import { RespuestaForm } from '@/components/dashboard/RespuestaForm';

interface Params {
  params: Promise<{ id: string }>;
}

export const metadata = { title: 'Editar escenario' };

export default async function EditarEscenarioPage({ params }: Params) {
  const { id } = await params;
  const sp = GetServiceProvider();

  const [escenarioResult, escuelasResult, respuestasResult] = await Promise.all([
    new GetEscenarioByIdHandler(sp.escenarioRepository).Handle({ id }),
    new GetEscuelasHandler(sp.escuelaRepository).Handle(),
    sp.escenarioRespuestaRepository.GetByEscenario(id),
  ]);

  if (escenarioResult.isFailure) {
    notFound();
  }
  const escenario = escenarioResult.value!;
  const escuelas = escuelasResult.isSuccess ? escuelasResult.value! : [];
  const respuestas = respuestasResult.isSuccess ? respuestasResult.value! : [];

  return (
    <div>
      <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-2xl)', marginBottom: 24 }}>
        Editar escenario
      </h1>

      <EscenarioForm
        escenarioId={escenario.id}
        initialValues={{
          slug: escenario.slug,
          titulo: escenario.titulo,
          descripcion: escenario.descripcion,
          orden: escenario.orden,
        }}
      />

      <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-xl)', margin: '32px 0 16px' }}>
        Respuestas por escuela
      </h2>

      {escuelas.length === 0 && (
        <p style={{ color: 'var(--text-muted)', fontSize: 13 }}>
          No hay escuelas creadas todavía. Crea escuelas primero para poder registrar sus respuestas a este escenario.
        </p>
      )}

      {escuelas.map((escuela) => {
        const respuesta = respuestas.find((r) => r.escuelaId === escuela.id);
        return (
          <RespuestaForm
            key={escuela.id}
            escenarioId={escenario.id}
            escuelaId={escuela.id}
            escuelaNombre={escuela.nombre}
            initialValues={
              respuesta
                ? {
                    id: respuesta.id,
                    diagnosticoMd: respuesta.diagnosticoMd,
                    recetaMd: respuesta.recetaMd,
                    riesgoMd: respuesta.riesgoMd,
                    frase: respuesta.frase,
                  }
                : undefined
            }
          />
        );
      })}
    </div>
  );
}

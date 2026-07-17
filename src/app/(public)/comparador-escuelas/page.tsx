import { GetServiceProvider } from '@/infrastructure/DependencyInjection';
import { GetEscuelasHandler, GetEscenariosConRespuestasHandler } from '@/application/comparador';
import { ComparadorEscuelas } from '@/components/tools/ComparadorEscuelas';
import { MicroLabel } from '@/components/ui';

export const metadata = {
  title: 'Comparador de Escuelas',
  description:
    'Mismo problema económico, cuatro respuestas distintas. Compara el diagnóstico, la receta y el riesgo de cada escuela económica ante un mismo escenario.',
};

export default async function ComparadorEscuelasPage() {
  const sp = GetServiceProvider();

  const [escuelasResult, escenariosResult] = await Promise.all([
    new GetEscuelasHandler(sp.escuelaRepository).Handle(),
    new GetEscenariosConRespuestasHandler(
      sp.escenarioRepository,
      sp.escuelaRepository,
      sp.escenarioRespuestaRepository,
    ).Handle(),
  ]);

  // Los Server Components solo pueden pasar objetos planos a Client Components;
  // las entidades de dominio son instancias de clase, así que se aplanan aquí.
  const escuelas = (escuelasResult.isSuccess ? escuelasResult.value! : []).map((escuela) => ({
    id: escuela.id,
    slug: escuela.slug,
    nombre: escuela.nombre,
    figuras: escuela.figuras,
    color: escuela.color,
    orden: escuela.orden,
  }));
  const escenarios = (escenariosResult.isSuccess ? escenariosResult.value! : []).map(({ escenario, respuestas }) => ({
    escenario: {
      id: escenario.id,
      slug: escenario.slug,
      titulo: escenario.titulo,
      descripcion: escenario.descripcion,
      orden: escenario.orden,
    },
    respuestas: respuestas.map((r) => ({
      id: r.id,
      escenarioId: r.escenarioId,
      escuelaId: r.escuelaId,
      diagnosticoMd: r.diagnosticoMd,
      recetaMd: r.recetaMd,
      riesgoMd: r.riesgoMd,
      frase: r.frase,
    })),
  }));

  return (
    <main style={{ maxWidth: 'var(--container-max)', margin: '0 auto', padding: 'var(--space-16) 24px var(--space-24)' }}>
      <MicroLabel>Comparador</MicroLabel>
      <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-display)', marginTop: 8, marginBottom: 8 }}>
        Comparador de Escuelas Económicas
      </h1>
      <p style={{ color: 'var(--text-muted)', maxWidth: '60ch', marginBottom: 24 }}>
        Mismo problema, cuatro respuestas distintas. Elige un escenario y compara diagnóstico, receta y riesgo
        según cada escuela.
      </p>
      <ComparadorEscuelas escuelas={escuelas} escenarios={escenarios} />
    </main>
  );
}

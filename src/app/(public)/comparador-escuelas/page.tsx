import { getEscuelas, getEscenariosConRespuestas } from '@/lib/content';
import { ComparadorEscuelas } from '@/components/tools/ComparadorEscuelas';
import { MicroLabel } from '@/components/ui';

export const metadata = {
  title: 'Comparador de Escuelas',
  description:
    'Mismo problema económico, cuatro respuestas distintas. Compara el diagnóstico, la receta y el riesgo de cada escuela económica ante un mismo escenario.',
};

export default async function ComparadorEscuelasPage() {
  const [escuelas, escenarios] = await Promise.all([getEscuelas(), getEscenariosConRespuestas()]);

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

import { GetServiceProvider } from '@/infrastructure/DependencyInjection';
import { GetEconomistasHandler } from '@/application/economistas';
import { MicroLabel } from '@/components/ui';
import { EconomistasList } from '@/components/content/EconomistasList';

export const metadata = {
  title: 'Economistas',
  description:
    'Conoce a los grandes economistas de la historia: sus ideas, aportes y obras, organizados por escuela de pensamiento.',
};

export default async function EconomistasPage() {
  const sp = GetServiceProvider();
  const result = await new GetEconomistasHandler(sp.economistaRepository).Handle();

  const economistas = (result.isSuccess ? result.value! : []).map((economista) => ({
    slug: economista.slug,
    nombre: economista.nombre,
    escuela: economista.escuela,
    anioNacimiento: economista.anioNacimiento ?? null,
    anioFallecimiento: economista.anioFallecimiento ?? null,
    pais: economista.pais ?? null,
    fotoUrl: economista.fotoUrl ?? null,
    cita: economista.cita ?? null,
    citaAutor: economista.citaAutor ?? null,
    biografiaMd: economista.biografiaMd,
    aportes: economista.aportes,
    obras: economista.obras,
  }));

  return (
    <main style={{ maxWidth: 'var(--container-max)', margin: '0 auto', padding: 'var(--space-16) 24px var(--space-24)' }}>
      <MicroLabel>Economistas</MicroLabel>
      <h1
        style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'var(--text-display)',
          marginTop: 8,
          marginBottom: 32,
        }}
      >
        Las grandes ideas de la economía
      </h1>

      <EconomistasList economistas={economistas} />
    </main>
  );
}

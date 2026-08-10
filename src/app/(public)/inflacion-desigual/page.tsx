import { cacheLife } from 'next/cache';
import { MicroLabel } from '@/components/ui';
import { InflacionDesigualDashboard } from '@/components/tools/inflacion-desigual/InflacionDesigualDashboard';
import { construirDatosDashboard, type DatosDashboard } from '@/lib/inflacion-desigual/modelo';

export const metadata = {
  title: 'Mapa de Inflación Desigual del Perú',
  description:
    'La inflación oficial del BCRP es un promedio nacional. Este mapa recalcula una inflación efectiva por decil de ingreso y departamento del Perú, cruzando el IPC del BCRP con la estructura de gasto de INEI/ENAHO.',
};

// La API del BCRP se consulta en el servidor y se cachea — no requiere
// credenciales propias, es la API pública del BCRP.
async function cargarDatos(): Promise<{ datos: DatosDashboard | null; error: string | null }> {
  'use cache';
  cacheLife('days');

  try {
    const datos = await construirDatosDashboard();
    return { datos, error: null };
  } catch (err) {
    return { datos: null, error: err instanceof Error ? err.message : 'Error desconocido' };
  }
}

export default async function InflacionDesigualPage() {
  const { datos, error } = await cargarDatos();

  return (
    <main style={{ maxWidth: 'var(--container-max)', margin: '0 auto', padding: 'var(--space-16) 24px var(--space-24)' }}>
      <section style={{ marginBottom: 'var(--space-16)' }}>
        <MicroLabel>Economía Peruana</MicroLabel>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-display)', marginTop: 8 }}>
          Mapa de Inflación Desigual del Perú
        </h1>
        <p style={{ marginTop: 8, color: 'var(--text-muted)', maxWidth: '70ch', fontSize: 13 }}>
          La inflación oficial del BCRP es un promedio nacional. Pero cada hogar consume una canasta distinta: los
          deciles más pobres gastan una proporción mucho mayor en alimentos, que suele subir más rápido que el
          promedio. Este mapa recalcula una &quot;inflación efectiva&quot; cruzando el IPC por rubro del BCRP con la
          estructura de gasto por decil y dominio geográfico de ENAHO/INEI. Herramienta exploratoria/educativa — no
          sustituye una estadística oficial.
        </p>
      </section>

      {datos ? (
        <InflacionDesigualDashboard datos={datos} />
      ) : (
        <p style={{ color: 'var(--data-down)' }}>No se pudo cargar la data del BCRP: {error}</p>
      )}
    </main>
  );
}

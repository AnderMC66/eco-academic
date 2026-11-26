import { Simulador3D } from '@/components/tools/Simulador3DLazy';
import { MicroLabel } from '@/components/ui';

export const metadata = {
  title: 'Simulador 3D',
  description:
    'Simulador 3D interactivo del flujo circular de la economía: visualiza cómo se mueve el dinero entre hogares, empresas, gobierno y sector externo.',
};

export default function Simulador3DPage() {
  return (
    <main style={{ maxWidth: 'var(--container-max)', margin: '0 auto', padding: 'var(--space-16) 24px var(--space-24)' }}>
      <MicroLabel>Herramientas</MicroLabel>
      <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-display)', marginTop: 8, marginBottom: 8 }}>
        Simulador 3D: Flujo Circular de la Economía
      </h1>
      <p style={{ color: 'var(--text-muted)', maxWidth: '60ch', marginBottom: 24 }}>
        Visualiza cómo el dinero fluye entre los sectores económicos. Arrastra para rotar y haz clic en un nodo
        para ver su detalle. El zoom está desactivado a propósito para no secuestrar el scroll de la página.
      </p>
      <Simulador3D />
    </main>
  );
}

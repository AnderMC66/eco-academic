import { Suspense } from 'react';
import { Nav } from '@/components/layout/Nav';
import { Footer } from '@/components/layout/Footer';
import { TickerBar } from '@/components/layout/TickerBar';
import { getSearchIndex } from '@/lib/search-index';

async function NavConIndice() {
  const entries = await getSearchIndex();
  return <Nav searchEntries={entries} />;
}

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <a href="#contenido-principal" className="skip-link">
        Saltar al contenido
      </a>
      {/* El ticker consulta indicadores; si la caché está fría no debe
          bloquear el shell estático de la página. */}
      <Suspense fallback={null}>
        <TickerBar />
      </Suspense>
      <NavConIndice />
      <div id="contenido-principal">{children}</div>
      <Footer />
    </>
  );
}

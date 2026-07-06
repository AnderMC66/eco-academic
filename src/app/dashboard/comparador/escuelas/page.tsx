import Link from 'next/link';
import { GetServiceProvider } from '@/infrastructure/DependencyInjection';
import { GetEscuelasHandler } from '@/application/comparador';
import { DataTable } from '@/components/dashboard/DataTable';
import { Button } from '@/components/ui';

export const metadata = { title: 'Escuelas (comparador)' };

export default async function EscuelasPage() {
  const sp = GetServiceProvider();
  const result = await new GetEscuelasHandler(sp.escuelaRepository).Handle();
  const escuelas = result.isSuccess ? result.value! : [];

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-2xl)' }}>Escuelas (comparador)</h1>
        <Link href="/dashboard/comparador/escuelas/nueva">
          <Button variant="solid" size="sm">Nueva escuela</Button>
        </Link>
      </div>
      <DataTable
        rows={escuelas}
        rowKey={(e) => e.id}
        editHref={(e) => `/dashboard/comparador/escuelas/${e.id}`}
        columns={[
          { header: 'Slug', render: (e) => e.slug },
          { header: 'Nombre', render: (e) => e.nombre },
          { header: 'Figuras', render: (e) => e.figuras },
          { header: 'Orden', render: (e) => e.orden },
        ]}
      />
    </div>
  );
}

import Link from 'next/link';
import { GetServiceProvider } from '@/infrastructure/DependencyInjection';
import { GetEconomistasHandler } from '@/application/economistas';
import { DataTable } from '@/components/dashboard/DataTable';
import { Button } from '@/components/ui';

export const metadata = { title: 'Economistas · Admin' };

export default async function EconomistasAdminPage() {
  const sp = GetServiceProvider();
  const result = await new GetEconomistasHandler(sp.economistaRepository).Handle();
  const economistas = result.isSuccess ? result.value! : [];

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-2xl)' }}>Economistas</h1>
        <Link href="/dashboard/economistas/nuevo">
          <Button variant="solid" size="sm">
            Nuevo economista
          </Button>
        </Link>
      </div>

      <DataTable
        rows={economistas}
        rowKey={(e) => e.id}
        editHref={(e) => `/dashboard/economistas/${e.id}`}
        columns={[
          { header: 'Nombre', render: (e) => e.nombre },
          { header: 'Escuela', render: (e) => e.escuela },
          { header: 'Orden', render: (e) => e.orden },
        ]}
      />
    </div>
  );
}

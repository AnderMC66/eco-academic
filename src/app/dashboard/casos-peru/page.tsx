import Link from 'next/link';
import { GetServiceProvider } from '@/infrastructure/DependencyInjection';
import { GetCasosPeruHandler } from '@/application/casos-peru';
import { DataTable } from '@/components/dashboard/DataTable';
import { Button } from '@/components/ui';

export const metadata = { title: 'Casos Perú · Admin' };

export default async function CasosPeruAdminPage() {
  const sp = GetServiceProvider();
  const result = await new GetCasosPeruHandler(sp.casoPeruRepository).Handle();
  const casos = result.isSuccess ? result.value! : [];

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-2xl)' }}>Casos Perú</h1>
        <Link href="/dashboard/casos-peru/nuevo">
          <Button variant="solid" size="sm">
            Nuevo caso
          </Button>
        </Link>
      </div>

      <DataTable
        rows={casos}
        rowKey={(c) => c.id}
        editHref={(c) => `/dashboard/casos-peru/${c.id}`}
        columns={[
          { header: 'Título', render: (c) => c.titulo },
          { header: 'Eyebrow', render: (c) => c.eyebrow },
          { header: 'Orden', render: (c) => c.orden },
        ]}
      />
    </div>
  );
}

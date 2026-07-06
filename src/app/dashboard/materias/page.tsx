import Link from 'next/link';
import { GetServiceProvider } from '@/infrastructure/DependencyInjection';
import { GetMateriasHandler } from '@/application/materias';
import { Materia } from '@/domain/entities/Materia';
import { Button } from '@/components/ui';
import { DataTable } from '@/components/dashboard/DataTable';

export const metadata = { title: 'Materias · Admin' };

export default async function MateriasAdminPage() {
  const sp = GetServiceProvider();
  const result = await new GetMateriasHandler(sp.materiaRepository).Handle();
  const materias = result.isSuccess ? result.value! : [];

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-2xl)' }}>Materias</h1>
        <Link href="/dashboard/materias/nueva">
          <Button variant="solid" size="sm">
            Nueva materia
          </Button>
        </Link>
      </div>

      <DataTable<Materia>
        rows={materias}
        rowKey={(m) => m.id}
        editHref={(m) => `/dashboard/materias/${m.id}`}
        columns={[
          { header: 'Orden', render: (m) => m.orden },
          { header: 'Slug', render: (m) => m.slug },
          { header: 'Nombre', render: (m) => m.nombre },
        ]}
      />
    </div>
  );
}

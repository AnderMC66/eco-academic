import Link from 'next/link';
import { GetServiceProvider } from '@/infrastructure/DependencyInjection';
import { GetRecursosHandler } from '@/application/recursos';
import { DataTable } from '@/components/dashboard/DataTable';
import { Button } from '@/components/ui';
import type { Recurso } from '@/domain/entities/Recurso';

export const metadata = { title: 'Recursos' };

export default async function RecursosAdminPage() {
  const sp = GetServiceProvider();
  const result = await new GetRecursosHandler(sp.categoriaRecursoRepository, sp.recursoRepository).Handle();
  const grupos = result.isSuccess ? result.value! : [];

  const categoriaPorRecurso = new Map<string, string>();
  const rows: Recurso[] = [];
  for (const grupo of grupos) {
    for (const recurso of grupo.recursos) {
      categoriaPorRecurso.set(recurso.id, grupo.categoria.nombre);
      rows.push(recurso);
    }
  }

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-2xl)' }}>Recursos</h1>
        <div style={{ display: 'flex', gap: 12 }}>
          <Link href="/dashboard/recursos/categorias">
            <Button variant="outline">Categorías</Button>
          </Link>
          <Link href="/dashboard/recursos/nuevo">
            <Button>Nuevo recurso</Button>
          </Link>
        </div>
      </div>

      <DataTable
        rows={rows}
        rowKey={(r) => r.id}
        editHref={(r) => `/dashboard/recursos/${r.id}`}
        columns={[
          { header: 'Categoría', render: (r) => categoriaPorRecurso.get(r.id) ?? '—' },
          { header: 'Título', render: (r) => r.titulo },
          { header: 'Tag', render: (r) => r.tag },
          { header: 'Orden', render: (r) => r.orden },
        ]}
      />
    </div>
  );
}

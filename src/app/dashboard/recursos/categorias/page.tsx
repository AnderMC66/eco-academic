import Link from 'next/link';
import { GetServiceProvider } from '@/infrastructure/DependencyInjection';
import { GetCategoriasRecursosHandler } from '@/application/recursos';
import { DataTable } from '@/components/dashboard/DataTable';
import { Button } from '@/components/ui';

export const metadata = { title: 'Categorías de recursos' };

export default async function CategoriasRecursosPage() {
  const sp = GetServiceProvider();
  const result = await new GetCategoriasRecursosHandler(sp.categoriaRecursoRepository).Handle();
  const categorias = result.isSuccess ? result.value! : [];

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-2xl)' }}>Categorías de recursos</h1>
        <Link href="/dashboard/recursos/categorias/nueva">
          <Button>Nueva categoría</Button>
        </Link>
      </div>

      <DataTable
        rows={categorias}
        rowKey={(c) => c.id}
        editHref={(c) => `/dashboard/recursos/categorias/${c.id}`}
        columns={[
          { header: 'Slug', render: (c) => c.slug },
          { header: 'Nombre', render: (c) => c.nombre },
          { header: 'Ícono', render: (c) => c.icono },
          { header: 'Orden', render: (c) => c.orden },
        ]}
      />
    </div>
  );
}

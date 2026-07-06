import Link from 'next/link';
import { GetServiceProvider } from '@/infrastructure/DependencyInjection';
import { GetPensamientoEventosHandler } from '@/application/pensamiento-economico';
import { DataTable } from '@/components/dashboard/DataTable';
import { Button } from '@/components/ui';

export const metadata = { title: 'Pensamiento Económico' };

export default async function PensamientoAdminPage() {
  const sp = GetServiceProvider();
  const result = await new GetPensamientoEventosHandler(sp.pensamientoEventoRepository).Handle({});
  const eventos = result.isSuccess ? result.value! : [];

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-2xl)' }}>Pensamiento Económico</h1>
        <Link href="/dashboard/pensamiento/nuevo">
          <Button variant="solid">Nuevo evento</Button>
        </Link>
      </div>

      <DataTable
        rows={eventos}
        rowKey={(evento) => evento.id}
        editHref={(evento) => `/dashboard/pensamiento/${evento.id}`}
        columns={[
          { header: 'Período', render: (evento) => evento.periodo },
          { header: 'Título', render: (evento) => evento.titulo },
          { header: 'Escuela', render: (evento) => evento.escuela },
          { header: 'Orden', render: (evento) => evento.orden },
        ]}
        emptyMessage="Sin eventos todavía."
      />
    </div>
  );
}

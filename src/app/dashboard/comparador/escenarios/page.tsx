import Link from 'next/link';
import { GetServiceProvider } from '@/infrastructure/DependencyInjection';
import { GetEscenariosConRespuestasHandler } from '@/application/comparador';
import { DataTable } from '@/components/dashboard/DataTable';
import { Button } from '@/components/ui';

export const metadata = { title: 'Escenarios (comparador)' };

export default async function EscenariosPage() {
  const sp = GetServiceProvider();
  const result = await new GetEscenariosConRespuestasHandler(
    sp.escenarioRepository,
    sp.escuelaRepository,
    sp.escenarioRespuestaRepository,
  ).Handle();

  const items = result.isSuccess ? result.value! : [];

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-2xl)' }}>Escenarios (comparador)</h1>
        <Link href="/dashboard/comparador/escenarios/nuevo">
          <Button variant="solid" size="sm">Nuevo escenario</Button>
        </Link>
      </div>
      <DataTable
        rows={items}
        rowKey={(item) => item.escenario.id}
        editHref={(item) => `/dashboard/comparador/escenarios/${item.escenario.id}`}
        columns={[
          { header: 'Slug', render: (item) => item.escenario.slug },
          { header: 'Título', render: (item) => item.escenario.titulo },
          { header: 'Respuestas', render: (item) => item.respuestas.length },
          { header: 'Orden', render: (item) => item.escenario.orden },
        ]}
      />
    </div>
  );
}

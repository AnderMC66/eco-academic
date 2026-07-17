import { GetServiceProvider } from '@/infrastructure/DependencyInjection';
import { GetIndicadoresHandler } from '@/application/indicadores';
import { GetConfigByKeyHandler } from '@/application/config';
import { Card, StatBlock, MicroLabel } from '@/components/ui';
import { DatosEconomicosCharts, type SerieTrimestral, type FilaHistorico } from '@/components/content/DatosEconomicosCharts';

export const metadata = {
  title: 'Datos Económicos',
  description:
    'Panel de indicadores económicos del Perú: PBI, inflación, tipo de cambio y tasa de referencia, con datos del BCRP.',
};

async function getConfigValue<T>(key: string): Promise<T | null> {
  const sp = GetServiceProvider();
  const result = await new GetConfigByKeyHandler(sp.configRepository).Handle({ key });
  return result.isSuccess ? (result.value!.value as T) : null;
}

export default async function DatosEconomicosPage() {
  const sp = GetServiceProvider();
  const result = await new GetIndicadoresHandler(sp.indicadorRepository).Handle({ soloDashboard: true });
  const indicadores = result.isSuccess ? result.value!.slice().sort((a, b) => a.orden - b.orden) : [];

  const [pbiTrimestral, ipcMensual, historico] = await Promise.all([
    getConfigValue<SerieTrimestral>('dashboard.pbi_trimestral'),
    getConfigValue<SerieTrimestral>('dashboard.ipc_mensual'),
    getConfigValue<FilaHistorico[]>('dashboard.historico'),
  ]);

  return (
    <main style={{ maxWidth: 'var(--container-max)', margin: '0 auto', padding: 'var(--space-16) 24px var(--space-24)' }}>
      <section style={{ marginBottom: 'var(--space-16)' }}>
        <MicroLabel>Datos</MicroLabel>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-display)', marginTop: 8 }}>
          Panel de Datos Económicos
        </h1>
        <p style={{ marginTop: 8, color: 'var(--text-muted)', maxWidth: '60ch', fontSize: 13 }}>
          Los indicadores con actualización automática se sincronizan periódicamente; el resto son valores de
          referencia editados manualmente.
        </p>
      </section>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 16 }}>
        {indicadores.map((ind) => (
          <Card key={ind.simbolo}>
            <StatBlock label={ind.etiqueta} value={ind.valor} change={ind.cambio} direction={ind.direccion} />
          </Card>
        ))}
      </div>

      <DatosEconomicosCharts pbiTrimestral={pbiTrimestral} ipcMensual={ipcMensual} historico={historico ?? []} />
    </main>
  );
}

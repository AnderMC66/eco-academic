import { GetServiceProvider } from '@/infrastructure/DependencyInjection';
import { GetIndicadoresHandler } from '@/application/indicadores';
import { IndicadorRow } from '@/components/dashboard/IndicadorRow';
import { SyncIndicadoresButton } from '@/components/dashboard/SyncIndicadoresButton';

export const metadata = { title: 'Indicadores' };

const HEADERS = [
  'Símbolo',
  'Etiqueta',
  'Valor',
  'Cambio',
  'Dirección',
  'Fuente',
  'Ticker',
  'Dashboard',
  'Orden',
  '',
];

export default async function IndicadoresAdminPage() {
  const sp = GetServiceProvider();
  const result = await new GetIndicadoresHandler(sp.indicadorRepository).Handle({});
  const indicadores = result.isSuccess ? result.value!.slice().sort((a, b) => a.orden - b.orden) : [];

  return (
    <div>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 16,
          flexWrap: 'wrap',
          marginBottom: 8,
        }}
      >
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-2xl)' }}>Indicadores</h1>
        <SyncIndicadoresButton />
      </div>
      <p style={{ color: 'var(--text-muted)', fontSize: 13, marginBottom: 24 }}>
        El ticker y el panel de datos leen de aquí. Los indicadores con fuente &quot;api&quot; se
        sobrescriben periódicamente por el job de sincronización — edítalos solo si necesitas un
        valor de respaldo.
      </p>

      <div style={{ overflowX: 'auto', border: '1px solid var(--border-hairline)', borderRadius: 'var(--radius)' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
          <thead>
            <tr style={{ background: 'var(--surface-well)' }}>
              {HEADERS.map((header) => (
                <th
                  key={header}
                  style={{
                    textAlign: 'left',
                    padding: '10px 10px',
                    fontFamily: 'var(--font-mono)',
                    fontSize: 10,
                    letterSpacing: 'var(--tracking-label)',
                    color: 'var(--text-muted)',
                    textTransform: 'uppercase',
                  }}
                >
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {indicadores.map((indicador) => (
              <IndicadorRow
                key={indicador.simbolo}
                defaults={{
                  simbolo: indicador.simbolo,
                  etiqueta: indicador.etiqueta,
                  valor: indicador.valor,
                  cambio: indicador.cambio,
                  direccion: indicador.direccion,
                  fuente: indicador.fuente,
                  visibleEnTicker: indicador.visibleEnTicker,
                  visibleEnDashboard: indicador.visibleEnDashboard,
                  orden: indicador.orden,
                }}
              />
            ))}
            <IndicadorRow isNew />
          </tbody>
        </table>
      </div>
    </div>
  );
}

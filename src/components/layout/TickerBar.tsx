import { GetServiceProvider } from '@/infrastructure/DependencyInjection';
import { GetIndicadoresHandler } from '@/application/indicadores';
import { TickerTape, type TickerItem } from '@/components/ui';

export async function TickerBar() {
  const handler = new GetIndicadoresHandler(GetServiceProvider().indicadorRepository);
  const result = await handler.Handle({ soloTicker: true });

  const items: TickerItem[] = result.isSuccess
    ? result
        .value!.slice()
        .sort((a, b) => a.orden - b.orden)
        .map((ind) => ({
          symbol: ind.simbolo,
          value: ind.valor,
          change: ind.cambio,
          direction: ind.direccion,
        }))
    : [];

  if (items.length === 0) return null;

  return <TickerTape items={items} />;
}

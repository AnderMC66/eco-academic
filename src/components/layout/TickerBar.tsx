import { getIndicadores } from '@/lib/content';
import { TickerTape, type TickerItem } from '@/components/ui';

export async function TickerBar() {
  const indicadores = await getIndicadores('ticker');

  const items: TickerItem[] = indicadores.map((ind) => ({
    symbol: ind.simbolo,
    value: ind.valor,
    change: ind.cambio,
    direction: ind.direccion,
  }));

  if (items.length === 0) return null;

  return <TickerTape items={items} />;
}

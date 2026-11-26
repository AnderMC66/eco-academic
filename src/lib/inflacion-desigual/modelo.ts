import { fetchSeriesIPC } from './bcrp';
import { calcularDatosDashboard, type DatosDashboard } from './calcular';

export type { DecilResultado, DepartamentoResultado, DatosDashboard } from './calcular';

export async function construirDatosDashboard(): Promise<DatosDashboard> {
  const hoy = new Date();
  const hasta = `${hoy.getFullYear()}-${hoy.getMonth() + 1}`;
  const desde = `${hoy.getFullYear() - 3}-${hoy.getMonth() + 1}`;

  const seriesBcrp = await fetchSeriesIPC(desde, hasta);
  return calcularDatosDashboard(seriesBcrp);
}

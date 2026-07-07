import { NextRequest, NextResponse } from 'next/server';
import { GetServiceProvider } from '@/infrastructure/DependencyInjection';
import { UpsertIndicadorHandler } from '@/application/indicadores';

/**
 * Sincroniza los indicadores con `fuente: 'api'` desde fuentes externas.
 * NUNCA toca filas `fuente: 'manual'` (esas las edita el admin a mano).
 * Protegido con CRON_SECRET — Vercel Cron manda `Authorization: Bearer <secret>`
 * cuando la variable de entorno CRON_SECRET está configurada en el proyecto.
 */
export async function GET(request: NextRequest) {
  const authHeader = request.headers.get('authorization');
  if (authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
    return NextResponse.json({ error: 'No autorizado' }, { status: 401 });
  }

  const sp = GetServiceProvider();
  const handler = new UpsertIndicadorHandler(sp.indicadorRepository);
  const resultados: Record<string, string> = {};

  // Tipo de cambio PEN/USD — fuente confiable, sin problemas de CORS server-side.
  try {
    const resp = await fetch('https://open.er-api.com/v6/latest/USD');
    const data = await resp.json();
    const pen = data?.rates?.PEN;

    if (typeof pen === 'number') {
      const result = await handler.Handle({
        simbolo: 'PEN/USD',
        etiqueta: 'Tipo de Cambio',
        valor: `S/ ${pen.toFixed(3)}`,
        cambio: '',
        direccion: 'neutral',
        fuente: 'api',
        visibleEnTicker: true,
        visibleEnDashboard: true,
        orden: 0,
      });
      resultados['PEN/USD'] = result.isSuccess ? 'ok' : `error: ${result.error}`;
    } else {
      resultados['PEN/USD'] = 'error: respuesta sin campo rates.PEN';
    }
  } catch (error) {
    resultados['PEN/USD'] = `error: ${error instanceof Error ? error.message : String(error)}`;
  }

  // Serie de referencia del BCRP (intento server-side; el navegador no puede
  // llamar esta API directamente por CORS, por eso vive en esta ruta).
  try {
    const resp = await fetch(
      'https://estadisticas.bcrp.gob.pe/estadisticas/Principal/api/es/json/01/010210',
      { headers: { Accept: 'application/json' } },
    );

    if (resp.ok) {
      const data = await resp.json();
      const periods = data?.periods as { name: string; values: string[] }[] | undefined;
      const last = periods?.at(-1);
      const value = last?.values?.[0];

      if (value !== undefined) {
        const result = await handler.Handle({
          simbolo: 'BCRP-010210',
          etiqueta: 'BCRP (serie 010210)',
          valor: value,
          cambio: last?.name ?? '',
          direccion: 'neutral',
          fuente: 'api',
          visibleEnTicker: false,
          visibleEnDashboard: true,
          orden: 90,
        });
        resultados['BCRP-010210'] = result.isSuccess ? 'ok' : `error: ${result.error}`;
      } else {
        resultados['BCRP-010210'] = 'error: shape de respuesta inesperado';
      }
    } else {
      resultados['BCRP-010210'] = `error: status ${resp.status}`;
    }
  } catch (error) {
    resultados['BCRP-010210'] = `error: ${error instanceof Error ? error.message : String(error)}`;
  }

  return NextResponse.json({ sincronizado: new Date().toISOString(), resultados });
}

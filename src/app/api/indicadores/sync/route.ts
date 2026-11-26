import { NextRequest, NextResponse } from 'next/server';
import { GetCurrentUser } from '@/infrastructure/auth/GetCurrentUser';
import { sincronizarIndicadores } from '@/lib/bcrp/sync-indicadores';

/**
 * GET /api/indicadores/sync — Ejecutado por Vercel Cron, protegido con CRON_SECRET.
 */
export async function GET(request: NextRequest) {
  const secret = process.env.CRON_SECRET;
  if (!secret) {
    console.error('[api/indicadores/sync] CRON_SECRET no está configurada; se rechaza la petición.');
    return NextResponse.json({ error: 'Sincronización no configurada' }, { status: 503 });
  }

  const authHeader = request.headers.get('authorization');
  if (authHeader !== `Bearer ${secret}`) {
    return NextResponse.json({ error: 'No autorizado' }, { status: 401 });
  }

  const resultado = await sincronizarIndicadores();
  return NextResponse.json(resultado);
}

/**
 * POST /api/indicadores/sync — Sincronización manual desde /dashboard/indicadores.
 */
export async function POST() {
  const user = await GetCurrentUser();
  if (!user) {
    return NextResponse.json({ error: 'No autenticado' }, { status: 401 });
  }
  if (user.rol !== 'editor' && user.rol !== 'admin') {
    return NextResponse.json({ error: 'No tienes permisos para sincronizar indicadores' }, { status: 403 });
  }

  const resultado = await sincronizarIndicadores();
  return NextResponse.json(resultado);
}

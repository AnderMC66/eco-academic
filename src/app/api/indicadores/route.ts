import { revalidateTag } from 'next/cache';
import { CacheTags } from '@/lib/cache-tags';
import { NextRequest, NextResponse } from 'next/server';
import { InternalError, PUBLIC_CACHE_HEADERS, ParseJsonBody } from '@/lib/api-helpers';
import { GetCurrentUser } from '@/infrastructure/auth/GetCurrentUser';
import { GetServiceProvider } from '@/infrastructure/DependencyInjection';
import { GetIndicadoresHandler } from '@/application/indicadores/queries/GetIndicadoresQuery';
import { UpsertIndicadorHandler } from '@/application/indicadores/commands/UpsertIndicadorCommand';

export async function GET(request: NextRequest) {
  const repo = GetServiceProvider().indicadorRepository;
  const handler = new GetIndicadoresHandler(repo);

  const soloTicker = request.nextUrl.searchParams.get('ticker') === '1';
  const soloDashboard = request.nextUrl.searchParams.get('dashboard') === '1';

  const result = await handler.Handle({ soloTicker, soloDashboard });

  if (result.isFailure) {
    return InternalError('/api/indicadores', result.error);
  }

  return NextResponse.json(result.value, { headers: PUBLIC_CACHE_HEADERS });
}

export async function POST(request: NextRequest) {
  const user = await GetCurrentUser();
  if (!user) {
    return NextResponse.json({ error: 'No autenticado' }, { status: 401 });
  }
  if (user.rol !== 'editor' && user.rol !== 'admin') {
    return NextResponse.json({ error: 'No tienes permisos para esta acción' }, { status: 403 });
  }

  const body = await ParseJsonBody(request);
  if (!body) {
    return NextResponse.json({ error: 'Cuerpo JSON inválido' }, { status: 400 });
  }
  const repo = GetServiceProvider().indicadorRepository;
  const handler = new UpsertIndicadorHandler(repo);

  const result = await handler.Handle(body);

  if (result.isFailure) {
    return NextResponse.json({ error: result.error }, { status: 400 });
  }

  revalidateTag(CacheTags.indicadores, 'max');

  return NextResponse.json(result.value, { status: 201 });
}

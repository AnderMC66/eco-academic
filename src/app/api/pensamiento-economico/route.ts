import { revalidateTag } from 'next/cache';
import { CacheTags } from '@/lib/cache-tags';
import { NextRequest, NextResponse } from 'next/server';
import { InternalError, PUBLIC_CACHE_HEADERS, ParseJsonBody } from '@/lib/api-helpers';
import { GetCurrentUser } from '@/infrastructure/auth/GetCurrentUser';
import { GetServiceProvider } from '@/infrastructure/DependencyInjection';
import { GetPensamientoEventosHandler } from '@/application/pensamiento-economico/queries/GetPensamientoEventosQuery';
import { CreatePensamientoEventoHandler } from '@/application/pensamiento-economico/commands/CreatePensamientoEventoCommand';

export async function GET(request: NextRequest) {
  const repo = GetServiceProvider().pensamientoEventoRepository;
  const handler = new GetPensamientoEventosHandler(repo);

  const escuela = request.nextUrl.searchParams.get('escuela') ?? undefined;
  const result = await handler.Handle({ escuela });

  if (result.isFailure) {
    return InternalError('/api/pensamiento-economico', result.error);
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
  const repo = GetServiceProvider().pensamientoEventoRepository;
  const handler = new CreatePensamientoEventoHandler(repo);

  const result = await handler.Handle(body);

  if (result.isFailure) {
    return NextResponse.json({ error: result.error }, { status: 400 });
  }

  revalidateTag(CacheTags.pensamiento, 'max');

  return NextResponse.json(result.value, { status: 201 });
}

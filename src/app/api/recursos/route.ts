import { revalidateTag } from 'next/cache';
import { CacheTags } from '@/lib/cache-tags';
import { NextRequest, NextResponse } from 'next/server';
import { InternalError, PUBLIC_CACHE_HEADERS, ParseJsonBody } from '@/lib/api-helpers';
import { GetCurrentUser } from '../../../infrastructure/auth/GetCurrentUser';
import { GetServiceProvider } from '@/infrastructure/DependencyInjection';
import { GetRecursosHandler } from '../../../application/recursos/queries/GetRecursosHandler';
import { CreateRecursoHandler } from '../../../application/recursos/commands/CreateRecursoHandler';
import { CreateRecursoCommand } from '../../../application/recursos/commands/CreateRecursoCommand';

export async function GET() {
  const handler = new GetRecursosHandler(GetServiceProvider().categoriaRecursoRepository, GetServiceProvider().recursoRepository);
  const result = await handler.Handle();

  if (result.isFailure) {
    return InternalError('/api/recursos', result.error);
  }

  return NextResponse.json(result.value, { headers: PUBLIC_CACHE_HEADERS });
}

export async function POST(request: NextRequest) {
  const user = await GetCurrentUser();
  if (!user) {
    return NextResponse.json({ error: 'No autenticado' }, { status: 401 });
  }
  if (user.rol !== 'editor' && user.rol !== 'admin') {
    return NextResponse.json({ error: 'No tienes permisos' }, { status: 403 });
  }

  const body = await ParseJsonBody(request);
  if (!body) {
    return NextResponse.json({ error: 'Cuerpo JSON inválido' }, { status: 400 });
  }

  if (!body.categoriaId || !body.titulo || !body.tag || !body.descripcion || !body.urlExterna) {
    return NextResponse.json(
      { error: 'categoriaId, titulo, tag, descripcion y urlExterna son obligatorios' },
      { status: 400 },
    );
  }

  const command: CreateRecursoCommand = {
    categoriaId: String(body.categoriaId),
    titulo: String(body.titulo),
    tag: String(body.tag),
    descripcion: String(body.descripcion),
    highlightLabel: body.highlightLabel ? String(body.highlightLabel) : null,
    highlightValue: body.highlightValue ? String(body.highlightValue) : null,
    urlExterna: String(body.urlExterna),
    icono: body.icono ? String(body.icono) : 'link',
    orden: typeof body.orden === 'number' ? body.orden : 0,
  };

  const handler = new CreateRecursoHandler(GetServiceProvider().recursoRepository);
  const result = await handler.Handle(command);

  if (result.isFailure) {
    return InternalError('/api/recursos', result.error);
  }

  revalidateTag(CacheTags.recursos, 'max');

  return NextResponse.json(result.value, { status: 201 });
}

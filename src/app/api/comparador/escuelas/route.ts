import { revalidateTag } from 'next/cache';
import { CacheTags } from '@/lib/cache-tags';
import { NextRequest, NextResponse } from 'next/server';
import { InternalError, InvalidSlugResponse, PUBLIC_CACHE_HEADERS, ParseJsonBody, SLUG_REGEX } from '@/lib/api-helpers';
import { GetCurrentUser } from '../../../../infrastructure/auth/GetCurrentUser';
import { GetServiceProvider } from '@/infrastructure/DependencyInjection';
import { GetEscuelasHandler } from '../../../../application/comparador/queries/GetEscuelasHandler';
import { CreateEscuelaHandler } from '../../../../application/comparador/commands/CreateEscuelaHandler';
import { CreateEscuelaCommand } from '../../../../application/comparador/commands/CreateEscuelaCommand';

export async function GET() {
  const repository = GetServiceProvider().escuelaRepository;
  const handler = new GetEscuelasHandler(repository);
  const result = await handler.Handle();

  if (result.isFailure) {
    return InternalError('/api/comparador/escuelas', result.error);
  }

  return NextResponse.json(result.value, { headers: PUBLIC_CACHE_HEADERS });
}

export async function POST(request: NextRequest) {
  const user = await GetCurrentUser();
  if (!user) {
    return NextResponse.json({ error: 'No autenticado' }, { status: 401 });
  }
  if (user.rol !== 'editor' && user.rol !== 'admin') {
    return NextResponse.json({ error: 'No tienes permisos para crear escuelas' }, { status: 403 });
  }

  const body = await ParseJsonBody(request);
  if (!body) {
    return NextResponse.json({ error: 'Cuerpo JSON inválido' }, { status: 400 });
  }

  if (!body.slug || !body.nombre || !body.figuras || !body.color) {
    return NextResponse.json(
      { error: 'slug, nombre, figuras y color son obligatorios' },
      { status: 400 },
    );
  }

  if (!SLUG_REGEX.test(String(body.slug))) {
    return InvalidSlugResponse();
  }

  const command: CreateEscuelaCommand = {
    slug: body.slug,
    nombre: body.nombre,
    figuras: body.figuras,
    color: body.color,
    orden: body.orden,
  };

  const repository = GetServiceProvider().escuelaRepository;
  const handler = new CreateEscuelaHandler(repository);
  const result = await handler.Handle(command);

  if (result.isFailure) {
    return NextResponse.json({ error: result.error }, { status: 400 });
  }

  revalidateTag(CacheTags.escuelas, 'max');
  revalidateTag(CacheTags.escenarios, 'max');

  return NextResponse.json(result.value, { status: 201 });
}

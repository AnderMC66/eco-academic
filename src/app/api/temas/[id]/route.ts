import { revalidateTag } from 'next/cache';
import { CacheTags } from '@/lib/cache-tags';
import { NextRequest, NextResponse } from 'next/server';
import { InvalidSlugResponse, ParseJsonBody, SLUG_REGEX } from '@/lib/api-helpers';
import { GetServiceProvider } from '@/infrastructure/DependencyInjection';
import { GetCurrentUser } from '@/infrastructure/auth/GetCurrentUser';
import { UpdateTemaHandler, UpdateTemaCommand, DeleteTemaHandler } from '@/application/temas';

interface Params {
  params: Promise<{ id: string }>;
}

export async function PUT(request: NextRequest, { params }: Params) {
  const user = await GetCurrentUser();
  if (!user) {
    return NextResponse.json({ error: 'No autenticado' }, { status: 401 });
  }
  if (user.rol !== 'editor' && user.rol !== 'admin') {
    return NextResponse.json({ error: 'No tienes permisos para editar temas' }, { status: 403 });
  }

  const { id } = await params;
  const body = await ParseJsonBody(request);
  if (!body) {
    return NextResponse.json({ error: 'Cuerpo JSON inválido' }, { status: 400 });
  }

  // El POST ya rechazaba slugs con formato inválido; el PUT no, así que se
  // podía romper una URL pública editando un registro existente.
  if (body.slug !== undefined && !SLUG_REGEX.test(String(body.slug))) {
    return InvalidSlugResponse();
  }

  const command: UpdateTemaCommand = {
    id,
    materiaId: body.materiaId,
    slug: body.slug,
    titulo: body.titulo,
    bodyMd: body.bodyMd ?? '',
    tieneHerramienta: body.tieneHerramienta ?? false,
    herramientaRef: body.herramientaRef ?? null,
    orden: body.orden ?? 0,
  };

  const sp = GetServiceProvider();
  const handler = new UpdateTemaHandler(sp.temaRepository);
  const result = await handler.Handle(command);

  if (result.isFailure) {
    return NextResponse.json({ error: result.error }, { status: 400 });
  }

  revalidateTag(CacheTags.temas, 'max');

  return NextResponse.json(result.value);
}

export async function DELETE(_request: NextRequest, { params }: Params) {
  const user = await GetCurrentUser();
  if (!user) {
    return NextResponse.json({ error: 'No autenticado' }, { status: 401 });
  }
  if (user.rol !== 'editor' && user.rol !== 'admin') {
    return NextResponse.json({ error: 'No tienes permisos para eliminar temas' }, { status: 403 });
  }

  const { id } = await params;
  const sp = GetServiceProvider();
  const handler = new DeleteTemaHandler(sp.temaRepository);
  const result = await handler.Handle({ id });

  if (result.isFailure) {
    return NextResponse.json({ error: result.error }, { status: 400 });
  }

  revalidateTag(CacheTags.temas, 'max');

  return new NextResponse(null, { status: 204 });
}

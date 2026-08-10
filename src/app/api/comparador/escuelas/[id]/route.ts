import { revalidateTag } from 'next/cache';
import { CacheTags } from '@/lib/cache-tags';
import { NextRequest, NextResponse } from 'next/server';
import { InvalidSlugResponse, ParseJsonBody, SLUG_REGEX } from '@/lib/api-helpers';
import { GetCurrentUser } from '../../../../../infrastructure/auth/GetCurrentUser';
import { GetServiceProvider } from '@/infrastructure/DependencyInjection';
import { UpdateEscuelaHandler } from '../../../../../application/comparador/commands/UpdateEscuelaHandler';
import { UpdateEscuelaCommand } from '../../../../../application/comparador/commands/UpdateEscuelaCommand';
import { DeleteEscuelaHandler } from '../../../../../application/comparador/commands/DeleteEscuelaHandler';

interface Params {
  params: Promise<{ id: string }>;
}

export async function PUT(request: NextRequest, { params }: Params) {
  const user = await GetCurrentUser();
  if (!user) {
    return NextResponse.json({ error: 'No autenticado' }, { status: 401 });
  }
  if (user.rol !== 'editor' && user.rol !== 'admin') {
    return NextResponse.json({ error: 'No tienes permisos para editar escuelas' }, { status: 403 });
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

  const command: UpdateEscuelaCommand = {
    id,
    slug: body.slug,
    nombre: body.nombre,
    figuras: body.figuras,
    color: body.color,
    orden: body.orden,
  };

  const repository = GetServiceProvider().escuelaRepository;
  const handler = new UpdateEscuelaHandler(repository);
  const result = await handler.Handle(command);

  if (result.isFailure) {
    const status = result.error?.includes('not found') ? 404 : 400;
    return NextResponse.json({ error: result.error }, { status });
  }

  revalidateTag(CacheTags.escuelas, 'max');
  revalidateTag(CacheTags.escenarios, 'max');

  return NextResponse.json(result.value);
}

export async function DELETE(_request: NextRequest, { params }: Params) {
  const user = await GetCurrentUser();
  if (!user) {
    return NextResponse.json({ error: 'No autenticado' }, { status: 401 });
  }
  if (user.rol !== 'editor' && user.rol !== 'admin') {
    return NextResponse.json({ error: 'No tienes permisos para borrar escuelas' }, { status: 403 });
  }

  const { id } = await params;
  const repository = GetServiceProvider().escuelaRepository;
  const handler = new DeleteEscuelaHandler(repository);
  const result = await handler.Handle({ id });

  if (result.isFailure) {
    return NextResponse.json({ error: result.error }, { status: 400 });
  }

  revalidateTag(CacheTags.escuelas, 'max');
  revalidateTag(CacheTags.escenarios, 'max');

  return NextResponse.json({ ok: true });
}

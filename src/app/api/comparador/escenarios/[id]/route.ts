import { revalidateTag } from 'next/cache';
import { CacheTags } from '@/lib/cache-tags';
import { NextRequest, NextResponse } from 'next/server';
import { InvalidSlugResponse, ParseJsonBody, SLUG_REGEX } from '@/lib/api-helpers';
import { GetCurrentUser } from '../../../../../infrastructure/auth/GetCurrentUser';
import { GetServiceProvider } from '@/infrastructure/DependencyInjection';
import { UpdateEscenarioHandler } from '../../../../../application/comparador/commands/UpdateEscenarioHandler';
import { UpdateEscenarioCommand } from '../../../../../application/comparador/commands/UpdateEscenarioCommand';
import { DeleteEscenarioHandler } from '../../../../../application/comparador/commands/DeleteEscenarioHandler';

interface Params {
  params: Promise<{ id: string }>;
}

export async function PUT(request: NextRequest, { params }: Params) {
  const user = await GetCurrentUser();
  if (!user) {
    return NextResponse.json({ error: 'No autenticado' }, { status: 401 });
  }
  if (user.rol !== 'editor' && user.rol !== 'admin') {
    return NextResponse.json({ error: 'No tienes permisos para editar escenarios' }, { status: 403 });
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

  const command: UpdateEscenarioCommand = {
    id,
    slug: body.slug,
    titulo: body.titulo,
    descripcion: body.descripcion,
    orden: body.orden,
  };

  const repository = GetServiceProvider().escenarioRepository;
  const handler = new UpdateEscenarioHandler(repository);
  const result = await handler.Handle(command);

  if (result.isFailure) {
    const status = result.error?.includes('not found') ? 404 : 400;
    return NextResponse.json({ error: result.error }, { status });
  }

  revalidateTag(CacheTags.escenarios, 'max');

  return NextResponse.json(result.value);
}

export async function DELETE(_request: NextRequest, { params }: Params) {
  const user = await GetCurrentUser();
  if (!user) {
    return NextResponse.json({ error: 'No autenticado' }, { status: 401 });
  }
  if (user.rol !== 'editor' && user.rol !== 'admin') {
    return NextResponse.json({ error: 'No tienes permisos para borrar escenarios' }, { status: 403 });
  }

  const { id } = await params;
  const repository = GetServiceProvider().escenarioRepository;
  const handler = new DeleteEscenarioHandler(repository);
  const result = await handler.Handle({ id });

  if (result.isFailure) {
    return NextResponse.json({ error: result.error }, { status: 400 });
  }

  revalidateTag(CacheTags.escenarios, 'max');

  return NextResponse.json({ ok: true });
}

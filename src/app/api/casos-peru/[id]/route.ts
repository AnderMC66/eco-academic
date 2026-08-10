import { revalidateTag } from 'next/cache';
import { CacheTags } from '@/lib/cache-tags';
import { NextRequest, NextResponse } from 'next/server';
import { InvalidSlugResponse, ParseJsonBody, SLUG_REGEX } from '@/lib/api-helpers';
import { GetCurrentUser } from '../../../../infrastructure/auth/GetCurrentUser';
import { GetServiceProvider } from '@/infrastructure/DependencyInjection';
import { UpdateCasoPeruHandler } from '../../../../application/casos-peru/commands/UpdateCasoPeruHandler';
import { UpdateCasoPeruCommand } from '../../../../application/casos-peru/commands/UpdateCasoPeruCommand';
import { DeleteCasoPeruHandler } from '../../../../application/casos-peru/commands/DeleteCasoPeruHandler';

interface Params {
  params: Promise<{ id: string }>;
}

export async function PUT(request: NextRequest, { params }: Params) {
  const user = await GetCurrentUser();
  if (!user) {
    return NextResponse.json({ error: 'No autenticado' }, { status: 401 });
  }
  if (user.rol !== 'editor' && user.rol !== 'admin') {
    return NextResponse.json({ error: 'No tienes permisos para editar casos' }, { status: 403 });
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

  const command: UpdateCasoPeruCommand = {
    id,
    slug: body.slug,
    icono: body.icono,
    eyebrow: body.eyebrow,
    titulo: body.titulo,
    cuerpoMd: body.cuerpoMd,
    conceptoAplicado: body.conceptoAplicado,
    pregunta: body.pregunta,
    orden: body.orden ?? 0,
  };

  const repository = GetServiceProvider().casoPeruRepository;
  const handler = new UpdateCasoPeruHandler(repository);
  const result = await handler.Handle(command);

  if (result.isFailure) {
    const status = result.error?.includes('No existe') ? 404 : 400;
    return NextResponse.json({ error: result.error }, { status });
  }

  revalidateTag(CacheTags.casosPeru, 'max');

  return NextResponse.json(result.value);
}

export async function DELETE(_request: NextRequest, { params }: Params) {
  const user = await GetCurrentUser();
  if (!user) {
    return NextResponse.json({ error: 'No autenticado' }, { status: 401 });
  }
  if (user.rol !== 'editor' && user.rol !== 'admin') {
    return NextResponse.json({ error: 'No tienes permisos para borrar casos' }, { status: 403 });
  }

  const { id } = await params;
  const repository = GetServiceProvider().casoPeruRepository;
  const handler = new DeleteCasoPeruHandler(repository);
  const result = await handler.Handle({ id });

  if (result.isFailure) {
    return NextResponse.json({ error: result.error }, { status: 400 });
  }

  revalidateTag(CacheTags.casosPeru, 'max');

  return NextResponse.json({ ok: true });
}

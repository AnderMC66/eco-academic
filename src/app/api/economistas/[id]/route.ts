import { revalidateTag } from 'next/cache';
import { CacheTags } from '@/lib/cache-tags';
import { NextRequest, NextResponse } from 'next/server';
import { InvalidSlugResponse, ParseJsonBody, SLUG_REGEX } from '@/lib/api-helpers';
import { GetCurrentUser } from '../../../../infrastructure/auth/GetCurrentUser';
import { GetServiceProvider } from '@/infrastructure/DependencyInjection';
import { UpdateEconomistaHandler } from '../../../../application/economistas/commands/UpdateEconomistaHandler';
import { UpdateEconomistaCommand } from '../../../../application/economistas/commands/UpdateEconomistaCommand';
import { DeleteEconomistaHandler } from '../../../../application/economistas/commands/DeleteEconomistaHandler';

interface Params {
  params: Promise<{ id: string }>;
}

export async function PUT(request: NextRequest, { params }: Params) {
  const user = await GetCurrentUser();
  if (!user) {
    return NextResponse.json({ error: 'No autenticado' }, { status: 401 });
  }
  if (user.rol !== 'editor' && user.rol !== 'admin') {
    return NextResponse.json({ error: 'No tienes permisos para editar economistas' }, { status: 403 });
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

  const command: UpdateEconomistaCommand = {
    id,
    slug: body.slug,
    nombre: body.nombre,
    anioNacimiento: body.anioNacimiento ?? null,
    anioFallecimiento: body.anioFallecimiento ?? null,
    pais: body.pais ?? null,
    escuela: body.escuela,
    fotoUrl: body.fotoUrl ?? null,
    cita: body.cita ?? null,
    citaAutor: body.citaAutor ?? null,
    biografiaMd: body.biografiaMd,
    aportes: body.aportes ?? [],
    obras: body.obras ?? [],
    orden: body.orden ?? 0,
  };

  const repository = GetServiceProvider().economistaRepository;
  const handler = new UpdateEconomistaHandler(repository);
  const result = await handler.Handle(command);

  if (result.isFailure) {
    const status = result.error?.includes('No existe') ? 404 : 400;
    return NextResponse.json({ error: result.error }, { status });
  }

  revalidateTag(CacheTags.economistas, 'max');

  return NextResponse.json(result.value);
}

export async function DELETE(_request: NextRequest, { params }: Params) {
  const user = await GetCurrentUser();
  if (!user) {
    return NextResponse.json({ error: 'No autenticado' }, { status: 401 });
  }
  if (user.rol !== 'editor' && user.rol !== 'admin') {
    return NextResponse.json({ error: 'No tienes permisos para borrar economistas' }, { status: 403 });
  }

  const { id } = await params;
  const repository = GetServiceProvider().economistaRepository;
  const handler = new DeleteEconomistaHandler(repository);
  const result = await handler.Handle({ id });

  if (result.isFailure) {
    return NextResponse.json({ error: result.error }, { status: 400 });
  }

  revalidateTag(CacheTags.economistas, 'max');

  return NextResponse.json({ ok: true });
}

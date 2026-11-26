import { revalidateTag } from 'next/cache';
import { CacheTags } from '@/lib/cache-tags';
import { NextRequest, NextResponse } from 'next/server';
import { InternalError, InvalidSlugResponse, ParseJsonBody, SLUG_REGEX } from '@/lib/api-helpers';
import { GetCurrentUser } from '../../../../../infrastructure/auth/GetCurrentUser';
import { GetServiceProvider } from '@/infrastructure/DependencyInjection';
import { UpdateCategoriaRecursoHandler } from '../../../../../application/recursos/commands/UpdateCategoriaRecursoHandler';
import { UpdateCategoriaRecursoCommand } from '../../../../../application/recursos/commands/UpdateCategoriaRecursoCommand';
import { DeleteCategoriaRecursoHandler } from '../../../../../application/recursos/commands/DeleteCategoriaRecursoHandler';

interface Params {
  params: Promise<{ id: string }>;
}

export async function PUT(request: NextRequest, { params }: Params) {
  const user = await GetCurrentUser();
  if (!user) {
    return NextResponse.json({ error: 'No autenticado' }, { status: 401 });
  }
  if (user.rol !== 'editor' && user.rol !== 'admin') {
    return NextResponse.json({ error: 'No tienes permisos' }, { status: 403 });
  }

  const { id } = await params;
  const body = await ParseJsonBody(request);
  if (!body) {
    return NextResponse.json({ error: 'Cuerpo JSON inválido' }, { status: 400 });
  }

  if (!body.slug || !body.nombre) {
    return NextResponse.json({ error: 'slug y nombre son obligatorios' }, { status: 400 });
  }

  if (!SLUG_REGEX.test(String(body.slug))) {
    return InvalidSlugResponse();
  }

  const command: UpdateCategoriaRecursoCommand = {
    id,
    slug: String(body.slug),
    nombre: String(body.nombre),
    icono: body.icono ? String(body.icono) : 'folder',
    orden: typeof body.orden === 'number' ? body.orden : 0,
  };

  const handler = new UpdateCategoriaRecursoHandler(GetServiceProvider().categoriaRecursoRepository);
  const result = await handler.Handle(command);

  if (result.isFailure) {
    return InternalError('/api/recursos/categorias/[id]', result.error);
  }

  revalidateTag(CacheTags.categoriasRecursos, 'max');
  revalidateTag(CacheTags.recursos, 'max');

  return NextResponse.json(result.value);
}

export async function DELETE(_request: NextRequest, { params }: Params) {
  const user = await GetCurrentUser();
  if (!user) {
    return NextResponse.json({ error: 'No autenticado' }, { status: 401 });
  }
  if (user.rol !== 'editor' && user.rol !== 'admin') {
    return NextResponse.json({ error: 'No tienes permisos' }, { status: 403 });
  }

  const { id } = await params;
  const handler = new DeleteCategoriaRecursoHandler(GetServiceProvider().categoriaRecursoRepository);
  const result = await handler.Handle({ id });

  if (result.isFailure) {
    return InternalError('/api/recursos/categorias/[id]', result.error);
  }

  revalidateTag(CacheTags.categoriasRecursos, 'max');
  revalidateTag(CacheTags.recursos, 'max');

  return new NextResponse(null, { status: 204 });
}

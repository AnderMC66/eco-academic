import { revalidateTag } from 'next/cache';
import { CacheTags } from '@/lib/cache-tags';
import { NextRequest, NextResponse } from 'next/server';
import { InternalError } from '@/lib/api-helpers';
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
  const body: Omit<UpdateCategoriaRecursoCommand, 'id'> = await request.json();

  const handler = new UpdateCategoriaRecursoHandler(GetServiceProvider().categoriaRecursoRepository);
  const result = await handler.Handle({ ...body, id });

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

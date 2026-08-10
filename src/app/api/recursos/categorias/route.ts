import { revalidateTag } from 'next/cache';
import { CacheTags } from '@/lib/cache-tags';
import { NextRequest, NextResponse } from 'next/server';
import { InternalError, PUBLIC_CACHE_HEADERS } from '@/lib/api-helpers';
import { GetCurrentUser } from '../../../../infrastructure/auth/GetCurrentUser';
import { GetServiceProvider } from '@/infrastructure/DependencyInjection';
import { GetCategoriasRecursosHandler } from '../../../../application/recursos/queries/GetCategoriasRecursosHandler';
import { CreateCategoriaRecursoHandler } from '../../../../application/recursos/commands/CreateCategoriaRecursoHandler';
import { CreateCategoriaRecursoCommand } from '../../../../application/recursos/commands/CreateCategoriaRecursoCommand';

export async function GET() {
  const handler = new GetCategoriasRecursosHandler(GetServiceProvider().categoriaRecursoRepository);
  const result = await handler.Handle();

  if (result.isFailure) {
    return InternalError('/api/recursos/categorias', result.error);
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

  const body: CreateCategoriaRecursoCommand = await request.json();

  const handler = new CreateCategoriaRecursoHandler(GetServiceProvider().categoriaRecursoRepository);
  const result = await handler.Handle(body);

  if (result.isFailure) {
    return InternalError('/api/recursos/categorias', result.error);
  }

  revalidateTag(CacheTags.categoriasRecursos, 'max');
  revalidateTag(CacheTags.recursos, 'max');

  return NextResponse.json(result.value, { status: 201 });
}

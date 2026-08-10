import { revalidateTag } from 'next/cache';
import { CacheTags } from '@/lib/cache-tags';
import { NextRequest, NextResponse } from 'next/server';
import { InternalError } from '@/lib/api-helpers';
import { GetCurrentUser } from '../../../../infrastructure/auth/GetCurrentUser';
import { GetServiceProvider } from '@/infrastructure/DependencyInjection';
import { UpdateRecursoHandler } from '../../../../application/recursos/commands/UpdateRecursoHandler';
import { UpdateRecursoCommand } from '../../../../application/recursos/commands/UpdateRecursoCommand';
import { DeleteRecursoHandler } from '../../../../application/recursos/commands/DeleteRecursoHandler';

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
  const body: Omit<UpdateRecursoCommand, 'id'> = await request.json();

  const handler = new UpdateRecursoHandler(GetServiceProvider().recursoRepository);
  const result = await handler.Handle({ ...body, id });

  if (result.isFailure) {
    return InternalError('/api/recursos/[id]', result.error);
  }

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
  const handler = new DeleteRecursoHandler(GetServiceProvider().recursoRepository);
  const result = await handler.Handle({ id });

  if (result.isFailure) {
    return InternalError('/api/recursos/[id]', result.error);
  }

  revalidateTag(CacheTags.recursos, 'max');

  return new NextResponse(null, { status: 204 });
}

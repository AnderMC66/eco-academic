import { revalidateTag } from 'next/cache';
import { CacheTags } from '@/lib/cache-tags';
import { NextRequest, NextResponse } from 'next/server';
import { InternalError } from '@/lib/api-helpers';
import { GetCurrentUser } from '../../../../infrastructure/auth/GetCurrentUser';
import { GetServiceProvider } from '@/infrastructure/DependencyInjection';
import { GetConfigByKeyHandler } from '../../../../application/config/queries/GetConfigHandler';

interface Params {
  params: Promise<{ key: string }>;
}

export async function GET(_request: NextRequest, { params }: Params) {
  const { key } = await params;
  const handler = new GetConfigByKeyHandler(GetServiceProvider().configRepository);
  const result = await handler.Handle({ key });

  if (result.isFailure) {
    return NextResponse.json({ error: result.error }, { status: 404 });
  }

  return NextResponse.json(result.value);
}

export async function DELETE(_request: NextRequest, { params }: Params) {
  const user = await GetCurrentUser();
  if (!user) {
    return NextResponse.json({ error: 'No autenticado' }, { status: 401 });
  }
  if (user.rol !== 'editor' && user.rol !== 'admin') {
    return NextResponse.json({ error: 'No tienes permisos para borrar configuración' }, { status: 403 });
  }

  const { key } = await params;
  const repository = GetServiceProvider().configRepository;
  const configResult = await repository.GetByKey(key);

  if (configResult.isFailure) {
    return NextResponse.json({ error: configResult.error }, { status: 404 });
  }

  const deleteResult = await repository.Delete(configResult.value!.id);

  if (deleteResult.isFailure) {
    return InternalError('/api/config/[key]', deleteResult.error);
  }

  revalidateTag(CacheTags.config, 'max');

  return new NextResponse(null, { status: 204 });
}

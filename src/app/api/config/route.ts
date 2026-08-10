import { revalidateTag } from 'next/cache';
import { CacheTags } from '@/lib/cache-tags';
import { NextRequest, NextResponse } from 'next/server';
import { InternalError } from '@/lib/api-helpers';
import { GetCurrentUser } from '../../../infrastructure/auth/GetCurrentUser';
import { GetServiceProvider } from '@/infrastructure/DependencyInjection';
import { CreateConfigHandler } from '../../../application/config/commands/CreateConfigHandler';
import { CreateConfigCommand } from '../../../application/config/commands/CreateConfigCommand';

export async function GET() {
  const repository = GetServiceProvider().configRepository;
  const result = await repository.GetAll();

  if (result.isFailure) {
    return InternalError('/api/config', result.error);
  }

  return NextResponse.json(result.value);
}

export async function POST(request: NextRequest) {
  const user = await GetCurrentUser();
  if (!user) {
    return NextResponse.json({ error: 'No autenticado' }, { status: 401 });
  }
  if (user.rol !== 'editor' && user.rol !== 'admin') {
    return NextResponse.json({ error: 'No tienes permisos para crear configuración' }, { status: 403 });
  }

  const body: CreateConfigCommand = await request.json();

  if (!body.key || !body.value) {
    return NextResponse.json({ error: 'key and value are required' }, { status: 400 });
  }

  const handler = new CreateConfigHandler(GetServiceProvider().configRepository);
  const result = await handler.Handle(body);

  if (result.isFailure) {
    const status = result.error?.includes('already exists') ? 409 : 500;
    return NextResponse.json({ error: result.error }, { status });
  }

  revalidateTag(CacheTags.config, 'max');

  return NextResponse.json(result.value, { status: 201 });
}

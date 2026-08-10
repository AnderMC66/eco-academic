import { revalidateTag } from 'next/cache';
import { CacheTags } from '@/lib/cache-tags';
import { NextRequest, NextResponse } from 'next/server';
import { ParseJsonBody } from '@/lib/api-helpers';
import { GetCurrentUser } from '@/infrastructure/auth/GetCurrentUser';
import { GetServiceProvider } from '@/infrastructure/DependencyInjection';
import { UpdatePensamientoEventoHandler } from '@/application/pensamiento-economico/commands/UpdatePensamientoEventoCommand';
import { DeletePensamientoEventoHandler } from '@/application/pensamiento-economico/commands/DeletePensamientoEventoCommand';

async function RequireEditor() {
  const user = await GetCurrentUser();
  if (!user) return { error: NextResponse.json({ error: 'No autenticado' }, { status: 401 }) };
  if (user.rol !== 'editor' && user.rol !== 'admin') {
    return { error: NextResponse.json({ error: 'No tienes permisos para esta acción' }, { status: 403 }) };
  }
  return { user };
}

export async function PUT(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const auth = await RequireEditor();
  if (auth.error) return auth.error;

  const { id } = await params;
  const body = await ParseJsonBody(request);
  if (!body) {
    return NextResponse.json({ error: 'Cuerpo JSON inválido' }, { status: 400 });
  }
  const repo = GetServiceProvider().pensamientoEventoRepository;
  const handler = new UpdatePensamientoEventoHandler(repo);

  const result = await handler.Handle({ ...body, id });

  if (result.isFailure) {
    return NextResponse.json({ error: result.error }, { status: 400 });
  }

  revalidateTag(CacheTags.pensamiento, 'max');

  return NextResponse.json(result.value);
}

export async function DELETE(_request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const auth = await RequireEditor();
  if (auth.error) return auth.error;

  const { id } = await params;
  const repo = GetServiceProvider().pensamientoEventoRepository;
  const handler = new DeletePensamientoEventoHandler(repo);

  const result = await handler.Handle({ id });

  if (result.isFailure) {
    return NextResponse.json({ error: result.error }, { status: 400 });
  }

  revalidateTag(CacheTags.pensamiento, 'max');

  return NextResponse.json({ ok: true });
}

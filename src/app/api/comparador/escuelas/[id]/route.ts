import { NextRequest, NextResponse } from 'next/server';
import { ParseJsonBody } from '@/lib/api-helpers';
import { GetCurrentUser } from '../../../../../infrastructure/auth/GetCurrentUser';
import { GetServiceProvider } from '@/infrastructure/DependencyInjection';
import { UpdateEscuelaHandler } from '../../../../../application/comparador/commands/UpdateEscuelaHandler';
import { UpdateEscuelaCommand } from '../../../../../application/comparador/commands/UpdateEscuelaCommand';
import { DeleteEscuelaHandler } from '../../../../../application/comparador/commands/DeleteEscuelaHandler';

interface Params {
  params: Promise<{ id: string }>;
}

export async function PUT(request: NextRequest, { params }: Params) {
  const user = await GetCurrentUser();
  if (!user) {
    return NextResponse.json({ error: 'No autenticado' }, { status: 401 });
  }
  if (user.rol !== 'editor' && user.rol !== 'admin') {
    return NextResponse.json({ error: 'No tienes permisos para editar escuelas' }, { status: 403 });
  }

  const { id } = await params;
  const body = await ParseJsonBody(request);
  if (!body) {
    return NextResponse.json({ error: 'Cuerpo JSON inválido' }, { status: 400 });
  }

  const command: UpdateEscuelaCommand = {
    id,
    slug: body.slug,
    nombre: body.nombre,
    figuras: body.figuras,
    color: body.color,
    orden: body.orden,
  };

  const repository = GetServiceProvider().escuelaRepository;
  const handler = new UpdateEscuelaHandler(repository);
  const result = await handler.Handle(command);

  if (result.isFailure) {
    const status = result.error?.includes('not found') ? 404 : 400;
    return NextResponse.json({ error: result.error }, { status });
  }

  return NextResponse.json(result.value);
}

export async function DELETE(_request: NextRequest, { params }: Params) {
  const user = await GetCurrentUser();
  if (!user) {
    return NextResponse.json({ error: 'No autenticado' }, { status: 401 });
  }
  if (user.rol !== 'editor' && user.rol !== 'admin') {
    return NextResponse.json({ error: 'No tienes permisos para borrar escuelas' }, { status: 403 });
  }

  const { id } = await params;
  const repository = GetServiceProvider().escuelaRepository;
  const handler = new DeleteEscuelaHandler(repository);
  const result = await handler.Handle({ id });

  if (result.isFailure) {
    return NextResponse.json({ error: result.error }, { status: 400 });
  }

  return NextResponse.json({ ok: true });
}

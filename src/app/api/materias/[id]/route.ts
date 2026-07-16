import { NextRequest, NextResponse } from 'next/server';
import { ParseJsonBody } from '@/lib/api-helpers';
import { GetServiceProvider } from '@/infrastructure/DependencyInjection';
import { GetCurrentUser } from '@/infrastructure/auth/GetCurrentUser';
import { UpdateMateriaHandler, UpdateMateriaCommand, DeleteMateriaHandler } from '@/application/materias';

interface Params {
  params: Promise<{ id: string }>;
}

export async function PUT(request: NextRequest, { params }: Params) {
  const user = await GetCurrentUser();
  if (!user) {
    return NextResponse.json({ error: 'No autenticado' }, { status: 401 });
  }
  if (user.rol !== 'editor' && user.rol !== 'admin') {
    return NextResponse.json({ error: 'No tienes permisos para editar materias' }, { status: 403 });
  }

  const { id } = await params;
  const body = await ParseJsonBody(request);
  if (!body) {
    return NextResponse.json({ error: 'Cuerpo JSON inválido' }, { status: 400 });
  }

  const command: UpdateMateriaCommand = {
    id,
    slug: body.slug,
    nombre: body.nombre,
    descripcion: body.descripcion ?? '',
    icono: body.icono ?? 'book-open',
    color: body.color ?? '#00C8E8',
    orden: body.orden ?? 0,
  };

  const sp = GetServiceProvider();
  const handler = new UpdateMateriaHandler(sp.materiaRepository);
  const result = await handler.Handle(command);

  if (result.isFailure) {
    return NextResponse.json({ error: result.error }, { status: 400 });
  }

  return NextResponse.json(result.value);
}

export async function DELETE(_request: NextRequest, { params }: Params) {
  const user = await GetCurrentUser();
  if (!user) {
    return NextResponse.json({ error: 'No autenticado' }, { status: 401 });
  }
  if (user.rol !== 'editor' && user.rol !== 'admin') {
    return NextResponse.json({ error: 'No tienes permisos para eliminar materias' }, { status: 403 });
  }

  const { id } = await params;
  const sp = GetServiceProvider();
  const handler = new DeleteMateriaHandler(sp.materiaRepository);
  const result = await handler.Handle({ id });

  if (result.isFailure) {
    return NextResponse.json({ error: result.error }, { status: 400 });
  }

  return new NextResponse(null, { status: 204 });
}

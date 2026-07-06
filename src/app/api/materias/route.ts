import { NextRequest, NextResponse } from 'next/server';
import { GetServiceProvider } from '@/infrastructure/DependencyInjection';
import { GetCurrentUser } from '@/infrastructure/auth/GetCurrentUser';
import { CreateMateriaHandler, CreateMateriaCommand, GetMateriasHandler } from '@/application/materias';

export async function GET() {
  const sp = GetServiceProvider();
  const handler = new GetMateriasHandler(sp.materiaRepository);
  const result = await handler.Handle();

  if (result.isFailure) {
    return NextResponse.json({ error: result.error }, { status: 500 });
  }

  return NextResponse.json(result.value);
}

export async function POST(request: NextRequest) {
  const user = await GetCurrentUser();
  if (!user) {
    return NextResponse.json({ error: 'No autenticado' }, { status: 401 });
  }
  if (user.rol !== 'editor' && user.rol !== 'admin') {
    return NextResponse.json({ error: 'No tienes permisos para crear materias' }, { status: 403 });
  }

  const body = await request.json();

  if (!body.slug || !body.nombre) {
    return NextResponse.json({ error: 'slug y nombre son obligatorios' }, { status: 400 });
  }

  const command: CreateMateriaCommand = {
    slug: body.slug,
    nombre: body.nombre,
    descripcion: body.descripcion ?? '',
    icono: body.icono ?? 'book-open',
    color: body.color ?? '#00C8E8',
    orden: body.orden ?? 0,
  };

  const sp = GetServiceProvider();
  const handler = new CreateMateriaHandler(sp.materiaRepository);
  const result = await handler.Handle(command);

  if (result.isFailure) {
    return NextResponse.json({ error: result.error }, { status: 400 });
  }

  return NextResponse.json(result.value, { status: 201 });
}

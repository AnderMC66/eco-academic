import { NextRequest, NextResponse } from 'next/server';
import { GetServiceProvider } from '@/infrastructure/DependencyInjection';
import { GetCurrentUser } from '@/infrastructure/auth/GetCurrentUser';
import { CreateTemaHandler, CreateTemaCommand, GetTemasByMateriaHandler } from '@/application/temas';

export async function GET(request: NextRequest) {
  const materiaId = request.nextUrl.searchParams.get('materiaId');

  if (!materiaId) {
    return NextResponse.json({ error: 'materiaId es obligatorio' }, { status: 400 });
  }

  const sp = GetServiceProvider();
  const handler = new GetTemasByMateriaHandler(sp.temaRepository);
  const result = await handler.Handle({ materiaId });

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
    return NextResponse.json({ error: 'No tienes permisos para crear temas' }, { status: 403 });
  }

  const body = await request.json();

  if (!body.materiaId || !body.slug || !body.titulo) {
    return NextResponse.json({ error: 'materiaId, slug y titulo son obligatorios' }, { status: 400 });
  }

  const command: CreateTemaCommand = {
    materiaId: body.materiaId,
    slug: body.slug,
    titulo: body.titulo,
    bodyMd: body.bodyMd ?? '',
    tieneHerramienta: body.tieneHerramienta ?? false,
    herramientaRef: body.herramientaRef ?? null,
    orden: body.orden ?? 0,
  };

  const sp = GetServiceProvider();
  const handler = new CreateTemaHandler(sp.temaRepository);
  const result = await handler.Handle(command);

  if (result.isFailure) {
    return NextResponse.json({ error: result.error }, { status: 400 });
  }

  return NextResponse.json(result.value, { status: 201 });
}

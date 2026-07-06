import { NextRequest, NextResponse } from 'next/server';
import { GetCurrentUser } from '../../../../infrastructure/auth/GetCurrentUser';
import { GetServiceProvider } from '@/infrastructure/DependencyInjection';
import { GetEscenariosConRespuestasHandler } from '../../../../application/comparador/queries/GetEscenariosConRespuestasHandler';
import { CreateEscenarioHandler } from '../../../../application/comparador/commands/CreateEscenarioHandler';
import { CreateEscenarioCommand } from '../../../../application/comparador/commands/CreateEscenarioCommand';

export async function GET() {
  const handler = new GetEscenariosConRespuestasHandler(
    GetServiceProvider().escenarioRepository,
    GetServiceProvider().escuelaRepository,
    GetServiceProvider().escenarioRespuestaRepository,
  );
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
    return NextResponse.json({ error: 'No tienes permisos para crear escenarios' }, { status: 403 });
  }

  const body = await request.json();

  if (!body.slug || !body.titulo || !body.descripcion) {
    return NextResponse.json(
      { error: 'slug, titulo y descripcion son obligatorios' },
      { status: 400 },
    );
  }

  const command: CreateEscenarioCommand = {
    slug: body.slug,
    titulo: body.titulo,
    descripcion: body.descripcion,
    orden: body.orden,
  };

  const repository = GetServiceProvider().escenarioRepository;
  const handler = new CreateEscenarioHandler(repository);
  const result = await handler.Handle(command);

  if (result.isFailure) {
    return NextResponse.json({ error: result.error }, { status: 400 });
  }

  return NextResponse.json(result.value, { status: 201 });
}

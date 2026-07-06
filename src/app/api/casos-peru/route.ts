import { NextRequest, NextResponse } from 'next/server';
import { GetCurrentUser } from '../../../infrastructure/auth/GetCurrentUser';
import { GetServiceProvider } from '@/infrastructure/DependencyInjection';
import { CreateCasoPeruHandler } from '../../../application/casos-peru/commands/CreateCasoPeruHandler';
import { CreateCasoPeruCommand } from '../../../application/casos-peru/commands/CreateCasoPeruCommand';
import { GetCasosPeruHandler } from '../../../application/casos-peru/queries/GetCasosPeruHandler';

export async function GET() {
  const repository = GetServiceProvider().casoPeruRepository;
  const handler = new GetCasosPeruHandler(repository);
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
    return NextResponse.json({ error: 'No tienes permisos para crear casos' }, { status: 403 });
  }

  const body = await request.json();

  if (!body.slug || !body.titulo || !body.cuerpoMd) {
    return NextResponse.json({ error: 'slug, titulo y cuerpoMd son obligatorios' }, { status: 400 });
  }

  const command: CreateCasoPeruCommand = {
    slug: body.slug,
    icono: body.icono ?? 'help-circle',
    eyebrow: body.eyebrow ?? '',
    titulo: body.titulo,
    cuerpoMd: body.cuerpoMd,
    conceptoAplicado: body.conceptoAplicado ?? '',
    pregunta: body.pregunta ?? '',
    orden: body.orden,
  };

  const repository = GetServiceProvider().casoPeruRepository;
  const handler = new CreateCasoPeruHandler(repository);
  const result = await handler.Handle(command);

  if (result.isFailure) {
    return NextResponse.json({ error: result.error }, { status: 400 });
  }

  return NextResponse.json(result.value, { status: 201 });
}

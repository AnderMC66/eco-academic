import { revalidateTag } from 'next/cache';
import { CacheTags } from '@/lib/cache-tags';
import { NextRequest, NextResponse } from 'next/server';
import { InternalError, InvalidSlugResponse, PUBLIC_CACHE_HEADERS, ParseJsonBody, SLUG_REGEX } from '@/lib/api-helpers';
import { GetCurrentUser } from '../../../infrastructure/auth/GetCurrentUser';
import { GetServiceProvider } from '@/infrastructure/DependencyInjection';
import { CreateEconomistaHandler } from '../../../application/economistas/commands/CreateEconomistaHandler';
import { CreateEconomistaCommand } from '../../../application/economistas/commands/CreateEconomistaCommand';
import { GetEconomistasHandler } from '../../../application/economistas/queries/GetEconomistasHandler';

export async function GET() {
  const repository = GetServiceProvider().economistaRepository;
  const handler = new GetEconomistasHandler(repository);
  const result = await handler.Handle();

  if (result.isFailure) {
    return InternalError('/api/economistas', result.error);
  }

  return NextResponse.json(result.value, { headers: PUBLIC_CACHE_HEADERS });
}

export async function POST(request: NextRequest) {
  const user = await GetCurrentUser();
  if (!user) {
    return NextResponse.json({ error: 'No autenticado' }, { status: 401 });
  }
  if (user.rol !== 'editor' && user.rol !== 'admin') {
    return NextResponse.json({ error: 'No tienes permisos para crear economistas' }, { status: 403 });
  }

  const body = await ParseJsonBody(request);
  if (!body) {
    return NextResponse.json({ error: 'Cuerpo JSON inválido' }, { status: 400 });
  }

  if (!body.slug || !body.nombre || !body.escuela || !body.biografiaMd) {
    return NextResponse.json(
      { error: 'slug, nombre, escuela y biografiaMd son obligatorios' },
      { status: 400 },
    );
  }

  if (!SLUG_REGEX.test(String(body.slug))) {
    return InvalidSlugResponse();
  }

  const command: CreateEconomistaCommand = {
    slug: body.slug,
    nombre: body.nombre,
    anioNacimiento: body.anioNacimiento ?? null,
    anioFallecimiento: body.anioFallecimiento ?? null,
    pais: body.pais ?? null,
    escuela: body.escuela,
    fotoUrl: body.fotoUrl ?? null,
    cita: body.cita ?? null,
    citaAutor: body.citaAutor ?? null,
    biografiaMd: body.biografiaMd,
    aportes: body.aportes ?? [],
    obras: body.obras ?? [],
    orden: body.orden,
  };

  const repository = GetServiceProvider().economistaRepository;
  const handler = new CreateEconomistaHandler(repository);
  const result = await handler.Handle(command);

  if (result.isFailure) {
    return NextResponse.json({ error: result.error }, { status: 400 });
  }

  revalidateTag(CacheTags.economistas, 'max');

  return NextResponse.json(result.value, { status: 201 });
}

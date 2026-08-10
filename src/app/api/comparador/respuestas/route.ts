import { revalidateTag } from 'next/cache';
import { CacheTags } from '@/lib/cache-tags';
import { NextRequest, NextResponse } from 'next/server';
import { ParseJsonBody } from '@/lib/api-helpers';
import { GetCurrentUser } from '../../../../infrastructure/auth/GetCurrentUser';
import { GetServiceProvider } from '@/infrastructure/DependencyInjection';
import { UpsertEscenarioRespuestaHandler } from '../../../../application/comparador/commands/UpsertEscenarioRespuestaHandler';
import { UpsertEscenarioRespuestaCommand } from '../../../../application/comparador/commands/UpsertEscenarioRespuestaCommand';

export async function POST(request: NextRequest) {
  const user = await GetCurrentUser();
  if (!user) {
    return NextResponse.json({ error: 'No autenticado' }, { status: 401 });
  }
  if (user.rol !== 'editor' && user.rol !== 'admin') {
    return NextResponse.json({ error: 'No tienes permisos para editar respuestas del comparador' }, { status: 403 });
  }

  const body = await ParseJsonBody(request);
  if (!body) {
    return NextResponse.json({ error: 'Cuerpo JSON inválido' }, { status: 400 });
  }

  if (!body.escenarioId || !body.escuelaId || !body.diagnosticoMd || !body.recetaMd || !body.riesgoMd || !body.frase) {
    return NextResponse.json(
      { error: 'escenarioId, escuelaId, diagnosticoMd, recetaMd, riesgoMd y frase son obligatorios' },
      { status: 400 },
    );
  }

  const command: UpsertEscenarioRespuestaCommand = {
    id: body.id,
    escenarioId: body.escenarioId,
    escuelaId: body.escuelaId,
    diagnosticoMd: body.diagnosticoMd,
    recetaMd: body.recetaMd,
    riesgoMd: body.riesgoMd,
    frase: body.frase,
  };

  const repository = GetServiceProvider().escenarioRespuestaRepository;
  const handler = new UpsertEscenarioRespuestaHandler(repository);
  const result = await handler.Handle(command);

  if (result.isFailure) {
    return NextResponse.json({ error: result.error }, { status: 400 });
  }

  revalidateTag(CacheTags.escenarios, 'max');

  return NextResponse.json(result.value, { status: 201 });
}

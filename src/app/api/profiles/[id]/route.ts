import { NextRequest, NextResponse } from 'next/server';
import { InternalError, ParseJsonBody } from '@/lib/api-helpers';
import { GetCurrentUser } from '@/infrastructure/auth/GetCurrentUser';
import { CreateServerSupabaseClient } from '@/infrastructure/supabase/SupabaseClient';

const ROLES = ['lector', 'editor', 'admin'] as const;

interface Params {
  params: Promise<{ id: string }>;
}

export async function PATCH(request: NextRequest, { params }: Params) {
  const user = await GetCurrentUser();
  if (!user) {
    return NextResponse.json({ error: 'No autenticado' }, { status: 401 });
  }
  if (user.rol !== 'admin') {
    return NextResponse.json({ error: 'No tienes permisos para cambiar roles' }, { status: 403 });
  }

  const { id } = await params;
  const body = await ParseJsonBody(request);
  if (!body) {
    return NextResponse.json({ error: 'Cuerpo JSON inválido' }, { status: 400 });
  }

  if (!ROLES.includes(body.rol)) {
    return NextResponse.json({ error: `rol debe ser uno de: ${ROLES.join(', ')}` }, { status: 400 });
  }

  // Un admin podía degradarse a sí mismo a 'lector' y perder el acceso al
  // panel en el acto, sin forma de revertirlo desde la interfaz.
  if (id === user.id && body.rol !== 'admin') {
    return NextResponse.json(
      { error: 'No puedes quitarte tu propio rol de admin. Pídeselo a otro administrador.' },
      { status: 409 },
    );
  }

  const supabase = CreateServerSupabaseClient();

  // Degradar al último admin dejaba el panel cerrado de forma permanente: la
  // app no expone ningún camino para volver a conceder el rol 'admin', así
  // que recuperarlo exigía entrar a la base de datos a mano.
  if (body.rol !== 'admin') {
    const { data: admins, error: adminsError } = await supabase
      .from('profiles')
      .select('id')
      .eq('rol', 'admin');

    if (adminsError) {
      return InternalError('/api/profiles/[id] (conteo de admins)', adminsError.message);
    }

    const esAdminActual = admins?.some((a) => a.id === id) ?? false;
    if (esAdminActual && (admins?.length ?? 0) <= 1) {
      return NextResponse.json(
        { error: 'Es el único administrador: nombra a otro antes de quitarle el rol.' },
        { status: 409 },
      );
    }
  }

  const { data, error } = await supabase
    .from('profiles')
    .update({ rol: body.rol })
    .eq('id', id)
    .select()
    .single();

  if (error) {
    return InternalError('/api/profiles/[id]', error.message);
  }

  return NextResponse.json(data);
}

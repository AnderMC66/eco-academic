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

  const supabase = CreateServerSupabaseClient();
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

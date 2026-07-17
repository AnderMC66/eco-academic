import { NextResponse } from 'next/server';
import { InternalError } from '@/lib/api-helpers';
import { GetCurrentUser } from '@/infrastructure/auth/GetCurrentUser';
import { CreateServerSupabaseClient } from '@/infrastructure/supabase/SupabaseClient';

export async function GET() {
  const user = await GetCurrentUser();
  if (!user) {
    return NextResponse.json({ error: 'No autenticado' }, { status: 401 });
  }
  if (user.rol !== 'admin') {
    return NextResponse.json({ error: 'No tienes permisos para ver usuarios' }, { status: 403 });
  }

  const supabase = CreateServerSupabaseClient();
  const { data, error } = await supabase
    .from('profiles')
    .select('id, nombre, email, rol, created_at')
    .order('created_at', { ascending: true });

  if (error) {
    return InternalError('/api/profiles', error.message);
  }

  return NextResponse.json(data);
}

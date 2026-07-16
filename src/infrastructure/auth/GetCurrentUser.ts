import { cache } from 'react';
import { CreateSupabaseServerClient } from '../supabase/SupabaseServerClient';

export interface CurrentUser {
  id: string;
  email?: string;
  rol: string;
}

/**
 * Devuelve el usuario autenticado (con su rol del profile) o null si no hay
 * sesión. Pensado para usarse en Route Handlers y Server Components.
 *
 * Envuelto en cache() para deduplicar dentro de un mismo render: el layout
 * del dashboard y cada página lo llaman, y cada llamada son dos viajes a
 * Supabase (auth + profile).
 */
export const GetCurrentUser = cache(async function GetCurrentUser(): Promise<CurrentUser | null> {
  const supabase = await CreateSupabaseServerClient();

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user) {
    return null;
  }

  const { data: profile } = await supabase
    .from('profiles')
    .select('rol')
    .eq('id', user.id)
    .single();

  return {
    id: user.id,
    email: user.email ?? undefined,
    rol: profile?.rol ?? 'lector',
  };
});

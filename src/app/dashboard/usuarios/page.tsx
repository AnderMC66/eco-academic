import { redirect } from 'next/navigation';
import { GetCurrentUser } from '@/infrastructure/auth/GetCurrentUser';
import { CreateServerSupabaseClient } from '@/infrastructure/supabase/SupabaseClient';
import { RoleSelect } from '@/components/dashboard/RoleSelect';

export const metadata = { title: 'Usuarios' };

interface ProfileRow {
  id: string;
  nombre: string | null;
  email: string;
  rol: string;
  created_at: string;
}

export default async function UsuariosPage() {
  const user = await GetCurrentUser();
  if (user?.rol !== 'admin') {
    redirect('/dashboard');
  }

  const supabase = CreateServerSupabaseClient();
  const { data } = await supabase
    .from('profiles')
    .select('id, nombre, email, rol, created_at')
    .order('created_at', { ascending: true });

  const profiles = (data ?? []) as ProfileRow[];

  return (
    <div>
      <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-2xl)', marginBottom: 24 }}>Usuarios</h1>
      <div style={{ overflowX: 'auto', border: '1px solid var(--border-hairline)', borderRadius: 'var(--radius)' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
          <thead>
            <tr style={{ background: 'var(--surface-well)' }}>
              <th style={{ textAlign: 'left', padding: '10px 16px' }}>Nombre</th>
              <th style={{ textAlign: 'left', padding: '10px 16px' }}>Email</th>
              <th style={{ textAlign: 'left', padding: '10px 16px' }}>Rol</th>
            </tr>
          </thead>
          <tbody>
            {profiles.map((profile) => (
              <tr key={profile.id} style={{ borderTop: '1px solid var(--border-soft)' }}>
                <td style={{ padding: '10px 16px' }}>{profile.nombre ?? '—'}</td>
                <td style={{ padding: '10px 16px' }}>{profile.email}</td>
                <td style={{ padding: '10px 16px' }}>
                  <RoleSelect profileId={profile.id} currentRol={profile.rol} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

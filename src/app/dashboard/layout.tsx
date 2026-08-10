import { Suspense } from 'react';
import { redirect } from 'next/navigation';
import { GetCurrentUser } from '@/infrastructure/auth/GetCurrentUser';
import { SidebarNav } from '@/components/dashboard/SidebarNav';

/**
 * El dashboard es por definición contenido de petición: depende de la sesión
 * (cookies) y de datos que deben estar frescos al editar. Con Cache
 * Components eso obliga a declararlo explícitamente con un límite de
 * <Suspense>; si no, el build falla con "Uncached data was accessed outside
 * of <Suspense>". La cáscara se sirve al instante y el contenido autenticado
 * llega en streaming.
 */
export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={<DashboardCargando />}>
      <DashboardAutenticado>{children}</DashboardAutenticado>
    </Suspense>
  );
}

async function DashboardAutenticado({ children }: { children: React.ReactNode }) {
  const user = await GetCurrentUser();

  if (!user) {
    redirect('/login');
  }
  if (user.rol !== 'editor' && user.rol !== 'admin') {
    redirect('/');
  }

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      <SidebarNav isAdmin={user.rol === 'admin'} />
      <main style={{ flex: 1, padding: 'var(--space-8) var(--space-8)' }}>{children}</main>
    </div>
  );
}

function DashboardCargando() {
  return (
    <div className="loading-screen">
      <div className="loading-spinner" />
      Cargando panel
    </div>
  );
}

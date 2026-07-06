import { redirect } from 'next/navigation';
import { GetCurrentUser } from '@/infrastructure/auth/GetCurrentUser';
import { SidebarNav } from '@/components/dashboard/SidebarNav';

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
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

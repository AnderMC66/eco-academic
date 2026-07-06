import { TemaForm } from '@/components/dashboard/TemaForm';

interface Params {
  params: Promise<{ id: string }>;
}

export const metadata = { title: 'Nuevo tema · Admin' };

export default async function NuevoTemaPage({ params }: Params) {
  const { id } = await params;

  return (
    <div>
      <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-2xl)', marginBottom: 24 }}>
        Nuevo tema
      </h1>
      <TemaForm materiaId={id} />
    </div>
  );
}

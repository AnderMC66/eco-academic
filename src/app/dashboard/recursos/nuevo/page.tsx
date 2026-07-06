import { GetServiceProvider } from '@/infrastructure/DependencyInjection';
import { GetCategoriasRecursosHandler } from '@/application/recursos';
import { RecursoForm } from '@/components/dashboard/RecursoForm';

export const metadata = { title: 'Nuevo recurso' };

export default async function NuevoRecursoPage() {
  const sp = GetServiceProvider();
  const categoriasResult = await new GetCategoriasRecursosHandler(sp.categoriaRecursoRepository).Handle();
  const categorias = categoriasResult.isSuccess ? categoriasResult.value! : [];

  return (
    <div>
      <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-2xl)', marginBottom: 24 }}>
        Nuevo recurso
      </h1>
      {categorias.length === 0 ? (
        <p style={{ color: 'var(--text-muted)', fontSize: 13 }}>
          Crea primero una categoría de recursos antes de agregar un recurso.
        </p>
      ) : (
        <RecursoForm categorias={categorias} />
      )}
    </div>
  );
}

import Link from 'next/link';
import { GetServiceProvider } from '@/infrastructure/DependencyInjection';
import { GetMateriasHandler } from '@/application/materias';
import { GetEconomistasHandler } from '@/application/economistas';
import { GetCasosPeruHandler } from '@/application/casos-peru';
import { GetPensamientoEventosHandler } from '@/application/pensamiento-economico';
import { GetEscuelasHandler } from '@/application/comparador';
import { GetRecursosHandler } from '@/application/recursos';
import { GetIndicadoresHandler } from '@/application/indicadores';
import { Card, StatBlock } from '@/components/ui';

export const metadata = { title: 'Panel admin' };

export default async function DashboardHomePage() {
  const sp = GetServiceProvider();

  const [materias, economistas, casos, pensamiento, escuelas, recursosPorCategoria, indicadores] = await Promise.all([
    new GetMateriasHandler(sp.materiaRepository).Handle(),
    new GetEconomistasHandler(sp.economistaRepository).Handle(),
    new GetCasosPeruHandler(sp.casoPeruRepository).Handle(),
    new GetPensamientoEventosHandler(sp.pensamientoEventoRepository).Handle({}),
    new GetEscuelasHandler(sp.escuelaRepository).Handle(),
    new GetRecursosHandler(sp.categoriaRecursoRepository, sp.recursoRepository).Handle(),
    new GetIndicadoresHandler(sp.indicadorRepository).Handle({}),
  ]);

  const totalRecursos = recursosPorCategoria.isSuccess
    ? recursosPorCategoria.value!.reduce((acc, grupo) => acc + grupo.recursos.length, 0)
    : 0;

  const stats = [
    { label: 'Materias', value: materias.isSuccess ? materias.value!.length : 0, href: '/dashboard/materias' },
    { label: 'Economistas', value: economistas.isSuccess ? economistas.value!.length : 0, href: '/dashboard/economistas' },
    { label: 'Casos Perú', value: casos.isSuccess ? casos.value!.length : 0, href: '/dashboard/casos-peru' },
    { label: 'Eventos (pensamiento)', value: pensamiento.isSuccess ? pensamiento.value!.length : 0, href: '/dashboard/pensamiento' },
    { label: 'Escuelas (comparador)', value: escuelas.isSuccess ? escuelas.value!.length : 0, href: '/dashboard/comparador/escuelas' },
    { label: 'Recursos', value: totalRecursos, href: '/dashboard/recursos' },
    { label: 'Indicadores', value: indicadores.isSuccess ? indicadores.value!.length : 0, href: '/dashboard/indicadores' },
  ];

  return (
    <div>
      <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-2xl)', marginBottom: 24 }}>
        Resumen
      </h1>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 16 }}>
        {stats.map((stat) => (
          <Link key={stat.href} href={stat.href}>
            <Card hover>
              <StatBlock label={stat.label} value={stat.value} />
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}

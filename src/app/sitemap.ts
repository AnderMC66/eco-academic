import type { MetadataRoute } from 'next';
import { GetServiceProvider } from '@/infrastructure/DependencyInjection';
import { GetMateriasHandler } from '@/application/materias';
import { SITE_URL } from '@/lib/site';

const STATIC_ROUTES: Array<{ path: string; changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency']; priority: number }> = [
  { path: '', changeFrequency: 'weekly', priority: 1 },
  { path: '/materias', changeFrequency: 'weekly', priority: 0.9 },
  { path: '/materias/simulador-hipotesis', changeFrequency: 'monthly', priority: 0.6 },
  { path: '/economistas', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/pensamiento-economico', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/comparador-escuelas', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/economia-peruana', changeFrequency: 'weekly', priority: 0.8 },
  { path: '/datos-economicos', changeFrequency: 'daily', priority: 0.8 },
  { path: '/recursos', changeFrequency: 'monthly', priority: 0.6 },
  { path: '/calculadoras', changeFrequency: 'monthly', priority: 0.6 },
  { path: '/simulador-3d', changeFrequency: 'monthly', priority: 0.6 },
  { path: '/simulador-oferta-demanda', changeFrequency: 'monthly', priority: 0.6 },
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticEntries: MetadataRoute.Sitemap = STATIC_ROUTES.map((route) => ({
    url: `${SITE_URL}${route.path}`,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  const sp = GetServiceProvider();
  const handler = new GetMateriasHandler(sp.materiaRepository);
  const result = await handler.Handle();
  const materiaEntries: MetadataRoute.Sitemap = (result.value ?? []).map((materia) => ({
    url: `${SITE_URL}/materias/${materia.slug}`,
    lastModified: materia.updatedAt,
    changeFrequency: 'monthly',
    priority: 0.7,
  }));

  return [...staticEntries, ...materiaEntries];
}

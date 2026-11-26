import type { MetadataRoute } from 'next';
import { getMaterias, getEconomistas } from '@/lib/content';
import { SITE_URL } from '@/lib/site';

// '/materias' no aparece: es un redirect 301 a '/#materias', y listar una
// redirección en el sitemap es un error de indexación. '/datos-economicos'
// tampoco: esa ruta se eliminó del proyecto y devolvía 404.
const STATIC_ROUTES: Array<{ path: string; changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency']; priority: number }> = [
  { path: '', changeFrequency: 'weekly', priority: 1 },
  { path: '/materias/simulador-hipotesis', changeFrequency: 'monthly', priority: 0.6 },
  { path: '/economistas', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/pensamiento-economico', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/comparador-escuelas', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/economia-peruana', changeFrequency: 'weekly', priority: 0.8 },
  { path: '/economia-regional', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/economia-mundial', changeFrequency: 'weekly', priority: 0.7 },
  { path: '/inflacion-desigual', changeFrequency: 'daily', priority: 0.8 },
  { path: '/recursos', changeFrequency: 'monthly', priority: 0.6 },
  { path: '/calculadoras', changeFrequency: 'monthly', priority: 0.6 },
  { path: '/simulador-3d', changeFrequency: 'monthly', priority: 0.6 },
  { path: '/simulador-oferta-demanda', changeFrequency: 'monthly', priority: 0.6 },
  { path: '/simulador-keynesiano', changeFrequency: 'monthly', priority: 0.6 },
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticEntries: MetadataRoute.Sitemap = STATIC_ROUTES.map((route) => ({
    url: `${SITE_URL}${route.path}`,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  // Si la base no está disponible (p.ej. un build sin credenciales de
  // Supabase), el sitemap degrada a las rutas estáticas en vez de tumbar
  // todo el build.
  let dynamicEntries: MetadataRoute.Sitemap = [];
  try {
    const [materias, economistas] = await Promise.all([getMaterias(), getEconomistas()]);

    dynamicEntries = [
      ...materias.map((materia) => ({
        url: `${SITE_URL}/materias/${materia.slug}`,
        lastModified: new Date(materia.updatedAt),
        changeFrequency: 'monthly' as const,
        priority: 0.7,
      })),
      ...economistas.map((economista) => ({
        url: `${SITE_URL}/economistas/${economista.slug}`,
        changeFrequency: 'monthly' as const,
        priority: 0.6,
      })),
    ];
  } catch (error) {
    console.error('[sitemap] No se pudo cargar el contenido dinámico:', error);
  }

  return [...staticEntries, ...dynamicEntries];
}

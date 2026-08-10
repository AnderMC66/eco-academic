/**
 * Tags de caché compartidos entre las lecturas (`use cache` + `cacheTag`) del
 * sitio público y las escrituras del dashboard (`revalidateTag`).
 *
 * El sitio se alimenta de Supabase, que Next no puede invalidar por sí solo:
 * sin estos tags el contenido editado en /dashboard nunca llegaría a las
 * páginas públicas prerenderizadas. Cada route handler de escritura debe
 * invalidar el tag de su entidad.
 */
export const CacheTags = {
  materias: 'materias',
  temas: 'temas',
  economistas: 'economistas',
  casosPeru: 'casos-peru',
  pensamiento: 'pensamiento',
  escuelas: 'escuelas',
  escenarios: 'escenarios',
  recursos: 'recursos',
  categoriasRecursos: 'categorias-recursos',
  indicadores: 'indicadores',
  config: 'config',
} as const;

export type CacheTag = (typeof CacheTags)[keyof typeof CacheTags];

import type { Escuela } from '@/domain/enums/Escuela';

/**
 * Etiquetas legibles de cada escuela de pensamiento.
 *
 * Antes los filtros de /economistas eran una lista fija de 6 valores que
 * omitía 'preclasica', 'conductual' y 'moderna': un economista de esas
 * escuelas no era alcanzable por ningún filtro. Al centralizar aquí, añadir
 * una escuela al enum obliga a darle etiqueta y aparece sola en la UI.
 */
export const ESCUELA_LABELS: Record<Escuela, string> = {
  preclasica: 'Preclásica',
  clasica: 'Escuela Clásica',
  marxista: 'Marxismo',
  neoclasica: 'Neoclásica',
  keynesiana: 'Keynesianismo',
  monetarista: 'Monetarismo',
  conductual: 'Conductual',
  moderna: 'Moderna',
};

export function etiquetaEscuela(escuela: string): string {
  return ESCUELA_LABELS[escuela as Escuela] ?? escuela;
}

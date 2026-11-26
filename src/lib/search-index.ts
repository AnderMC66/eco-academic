import { cacheLife, cacheTag } from 'next/cache';
import { CacheTags } from './cache-tags';
import { getCasosPeru, getEconomistas, getMaterias } from './content';

export interface SearchEntry {
  id: string;
  title: string;
  subtitle: string;
  category: 'Materia' | 'Economista' | 'Caso Perú' | 'Herramienta' | 'Datos';
  href: string;
}

const STATIC_ENTRIES: SearchEntry[] = [
  {
    id: 'tool-sim3d',
    title: 'Simulador 3D: Flujo Circular',
    subtitle: 'Visualiza flujos entre hogares, empresas, Estado y mundo',
    category: 'Herramienta',
    href: '/simulador-3d',
  },
  {
    id: 'tool-oferta-demanda',
    title: 'Simulador de Oferta y Demanda',
    subtitle: 'Curvas lineales, elasticidad, impuestos y pérdida de peso muerto',
    category: 'Herramienta',
    href: '/simulador-oferta-demanda',
  },
  {
    id: 'tool-keynesiano',
    title: 'Simulador del Multiplicador Keynesiano',
    subtitle: 'Política fiscal, PMC, impuestos y rondas de gasto',
    category: 'Herramienta',
    href: '/simulador-keynesiano',
  },
  {
    id: 'tool-calculadoras',
    title: 'Calculadoras Financieras y Estadísticas',
    subtitle: 'VAN, TIR, WACC, interés compuesto, Z/t, ANOVA y soles históricos',
    category: 'Herramienta',
    href: '/calculadoras',
  },
  {
    id: 'tool-hipotesis',
    title: 'Simulador de Pruebas de Hipótesis',
    subtitle: 'Distribuciones Z y t, regiones de rechazo y valor-p',
    category: 'Herramienta',
    href: '/materias/simulador-hipotesis',
  },
  {
    id: 'tool-comparador',
    title: 'Comparador de Escuelas Económicas',
    subtitle: 'Diagnóstico, receta y riesgo por escuela ante un mismo escenario',
    category: 'Materia',
    href: '/comparador-escuelas',
  },
  {
    id: 'data-peru',
    title: 'Economía Peruana (El Correo Económico)',
    subtitle: 'Casos aplicados y cifras del BCRP',
    category: 'Datos',
    href: '/economia-peruana',
  },
  {
    id: 'data-regional',
    title: 'Explorador Regional del Perú',
    subtitle: 'Mapa departamental, población y aporte al PBI por región',
    category: 'Datos',
    href: '/economia-regional',
  },
  {
    id: 'data-inflacion-desigual',
    title: 'Mapa de Inflación Desigual del Perú',
    subtitle: 'Inflación efectiva por decil de ingreso y departamento',
    category: 'Datos',
    href: '/inflacion-desigual',
  },
  {
    id: 'data-mundial',
    title: 'Perspectiva Mundial (Banco Mundial)',
    subtitle: 'PIB, crecimiento, PIB per cápita e inflación comparada',
    category: 'Datos',
    href: '/economia-mundial',
  },
  {
    id: 'page-pensamiento',
    title: 'Línea de Tiempo del Pensamiento Económico',
    subtitle: '400 años de historia de las ideas económicas',
    category: 'Materia',
    href: '/pensamiento-economico',
  },
  {
    id: 'page-recursos',
    title: 'Biblioteca de Recursos',
    subtitle: 'Libros, datos abiertos y herramientas recomendadas',
    category: 'Datos',
    href: '/recursos',
  },
];

export async function getSearchIndex(): Promise<SearchEntry[]> {
  'use cache';
  cacheTag(CacheTags.materias, CacheTags.economistas, CacheTags.casosPeru);
  cacheLife('days');

  const [materias, economistas, casos] = await Promise.all([
    getMaterias(),
    getEconomistas(),
    getCasosPeru(),
  ]);

  return [
    ...STATIC_ENTRIES,
    ...materias.map((m) => ({
      id: `mat-${m.id}`,
      title: m.nombre,
      subtitle: m.descripcion,
      category: 'Materia' as const,
      href: `/materias/${m.slug}`,
    })),
    ...economistas.map((e) => ({
      id: `eco-${e.id}`,
      title: e.nombre,
      subtitle: [e.escuela, e.pais].filter(Boolean).join(' · '),
      category: 'Economista' as const,
      href: `/economistas/${e.slug}`,
    })),
    ...casos.map((c) => ({
      id: `caso-${c.id}`,
      title: c.titulo,
      subtitle: c.conceptoAplicado || c.eyebrow,
      category: 'Caso Perú' as const,
      href: '/economia-peruana',
    })),
  ];
}

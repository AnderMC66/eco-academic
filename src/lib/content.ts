import { cacheLife, cacheTag } from 'next/cache';
import { GetServiceProvider } from '@/infrastructure/DependencyInjection';
import { GetMateriasHandler, GetMateriaBySlugHandler } from '@/application/materias';
import { GetTemasByMateriaHandler } from '@/application/temas';
import { GetEconomistasHandler } from '@/application/economistas';
import { GetCasosPeruHandler } from '@/application/casos-peru';
import { GetPensamientoEventosHandler } from '@/application/pensamiento-economico';
import { GetIndicadoresHandler } from '@/application/indicadores';
import { GetEscuelasHandler, GetEscenariosConRespuestasHandler } from '@/application/comparador';
import { GetRecursosHandler } from '@/application/recursos';
import { CacheTags } from './cache-tags';

/**
 * Capa de lectura del sitio público.
 *
 * Dos razones para que exista, y ambas importan:
 *
 * 1. CACHÉ. Cada función se cachea con `use cache` y se etiqueta con
 *    `cacheTag`, de modo que el dashboard pueda invalidarla con
 *    `revalidateTag` al guardar. Sin esto las páginas quedaban congeladas en
 *    el build: lo que se editaba en /dashboard no llegaba nunca al público.
 *
 * 2. SERIALIZACIÓN. Las entidades de dominio son instancias de clase (con
 *    getters privados) y no atraviesan ni el límite de `use cache` ni el de
 *    Server → Client Component. Aquí se aplanan una sola vez a DTOs planos,
 *    en vez de repetir ese mapeo en cada página.
 *
 * Perfil de caché: `days` para contenido editorial (cambia poco y se invalida
 * por tag al guardar) y `hours` para indicadores (los refresca el cron diario).
 */

/**
 * Slugs canónicos del seed (`supabase/seed.sql`).
 *
 * Solo se usan como red de seguridad de `generateStaticParams`: con Cache
 * Components, devolver una lista vacía aborta el build entero, así que si la
 * base no responde durante la compilación (credenciales caducadas, corte de
 * red) se prerenderizan estas rutas conocidas en vez de tumbar el despliegue.
 * Nunca sustituyen al contenido real: si el slug no existe la página hace
 * notFound() con normalidad.
 */
const MATERIA_SLUGS_SEMILLA = [
  'macroeconomia',
  'microeconomia',
  'estadistica',
  'matematicas',
  'economia-politica',
];

const ECONOMISTA_SLUGS_SEMILLA = ['adam-smith', 'karl-marx', 'keynes', 'friedman', 'ricardo', 'marshall'];

/**
 * Un fallo de lectura devuelve lista vacía para no tumbar la página, pero se
 * registra: sin esto una caída de Supabase se ve exactamente igual que "aún
 * no hay contenido" y pasa desapercibida en producción.
 */
function reportarFallo(origen: string, error: string | undefined): void {
  console.error(`[content] ${origen} falló: ${error ?? 'error desconocido'}`);
}

// ── DTOs ──────────────────────────────────────────────────────────────────

export interface MateriaDto {
  id: string;
  slug: string;
  nombre: string;
  descripcion: string;
  icono: string;
  color: string;
  orden: number;
  updatedAt: string;
}

export interface TemaDto {
  id: string;
  slug: string;
  titulo: string;
  bodyMd: string;
  tieneHerramienta: boolean;
  herramientaRef: string | null;
  orden: number;
}

export interface EconomistaDto {
  id: string;
  slug: string;
  nombre: string;
  escuela: string;
  anioNacimiento: number | null;
  anioFallecimiento: number | null;
  pais: string | null;
  fotoUrl: string | null;
  cita: string | null;
  citaAutor: string | null;
  biografiaMd: string;
  aportes: string[];
  obras: string[];
}

export interface CasoPeruDto {
  id: string;
  slug: string;
  icono: string;
  eyebrow: string;
  titulo: string;
  cuerpoMd: string;
  conceptoAplicado: string;
  pregunta: string;
}

export interface PensamientoEventoDto {
  id: string;
  escuela: string;
  periodo: string;
  titulo: string;
  cuerpoMd: string;
  cita: string | null;
  figuras: { nombre: string; economistaSlug: string | null }[];
}

export interface IndicadorDto {
  simbolo: string;
  etiqueta: string;
  valor: string;
  cambio: string;
  direccion: 'up' | 'down' | 'neutral';
  orden: number;
}

export interface EscuelaDto {
  id: string;
  slug: string;
  nombre: string;
  figuras: string;
  color: string;
  orden: number;
}

export interface EscenarioConRespuestasDto {
  escenario: { id: string; slug: string; titulo: string; descripcion: string; orden: number };
  respuestas: {
    id: string;
    escenarioId: string;
    escuelaId: string;
    diagnosticoMd: string;
    recetaMd: string;
    riesgoMd: string;
    frase: string;
  }[];
}

export interface CategoriaConRecursosDto {
  slug: string;
  nombre: string;
  icono: string;
  recursos: {
    id: string;
    titulo: string;
    tag: string;
    descripcion: string;
    highlightLabel: string | null;
    highlightValue: string | null;
    urlExterna: string;
    icono: string;
  }[];
}

// ── Lecturas cacheadas ────────────────────────────────────────────────────

export async function getMaterias(): Promise<MateriaDto[]> {
  'use cache';
  cacheTag(CacheTags.materias);
  cacheLife('days');

  const result = await new GetMateriasHandler(GetServiceProvider().materiaRepository).Handle();
  if (result.isFailure) {
    reportarFallo('getMaterias', result.error);
    return [];
  }

  return result.value!.map((m) => ({
    id: m.id,
    slug: m.slug,
    nombre: m.nombre,
    descripcion: m.descripcion,
    icono: m.icono,
    color: m.color,
    orden: m.orden,
    updatedAt: (m.updatedAt ?? new Date()).toISOString(),
  }));
}

export async function getMateriaBySlug(slug: string): Promise<MateriaDto | null> {
  'use cache';
  cacheTag(CacheTags.materias);
  cacheLife('days');

  const result = await new GetMateriaBySlugHandler(GetServiceProvider().materiaRepository).Handle({ slug });
  if (result.isFailure || !result.value) return null;

  const m = result.value;
  return {
    id: m.id,
    slug: m.slug,
    nombre: m.nombre,
    descripcion: m.descripcion,
    icono: m.icono,
    color: m.color,
    orden: m.orden,
    updatedAt: (m.updatedAt ?? new Date()).toISOString(),
  };
}

export async function getTemasByMateria(materiaId: string): Promise<TemaDto[]> {
  'use cache';
  cacheTag(CacheTags.temas);
  cacheLife('days');

  const result = await new GetTemasByMateriaHandler(GetServiceProvider().temaRepository).Handle({ materiaId });
  if (result.isFailure) {
    reportarFallo('getTemasByMateria', result.error);
    return [];
  }

  return result.value!.map((t) => ({
    id: t.id,
    slug: t.slug,
    titulo: t.titulo,
    bodyMd: t.bodyMd,
    tieneHerramienta: t.tieneHerramienta,
    herramientaRef: t.herramientaRef,
    orden: t.orden,
  }));
}

export async function getEconomistas(): Promise<EconomistaDto[]> {
  'use cache';
  cacheTag(CacheTags.economistas);
  cacheLife('days');

  const result = await new GetEconomistasHandler(GetServiceProvider().economistaRepository).Handle();
  if (result.isFailure) {
    reportarFallo('getEconomistas', result.error);
    return [];
  }

  return result.value!.map((e) => ({
    id: e.id,
    slug: e.slug,
    nombre: e.nombre,
    escuela: e.escuela,
    anioNacimiento: e.anioNacimiento ?? null,
    anioFallecimiento: e.anioFallecimiento ?? null,
    pais: e.pais ?? null,
    fotoUrl: e.fotoUrl ?? null,
    cita: e.cita ?? null,
    citaAutor: e.citaAutor ?? null,
    biografiaMd: e.biografiaMd,
    aportes: e.aportes,
    obras: e.obras,
  }));
}

/**
 * Un solo economista por slug. Se resuelve sobre la lista ya cacheada en vez
 * de consultar Supabase de nuevo: el catálogo es pequeño y así `/economistas`
 * y `/economistas/[slug]` comparten la misma entrada de caché.
 */
export async function getEconomistaBySlug(slug: string): Promise<EconomistaDto | null> {
  const economistas = await getEconomistas();
  return economistas.find((e) => e.slug === slug) ?? null;
}

export async function getCasosPeru(): Promise<CasoPeruDto[]> {
  'use cache';
  cacheTag(CacheTags.casosPeru);
  cacheLife('days');

  const result = await new GetCasosPeruHandler(GetServiceProvider().casoPeruRepository).Handle();
  if (result.isFailure) {
    reportarFallo('getCasosPeru', result.error);
    return [];
  }

  return result.value!.map((c) => ({
    id: c.id,
    slug: c.slug,
    icono: c.icono,
    eyebrow: c.eyebrow,
    titulo: c.titulo,
    cuerpoMd: c.cuerpoMd,
    conceptoAplicado: c.conceptoAplicado,
    pregunta: c.pregunta,
  }));
}

export async function getPensamientoEventos(): Promise<PensamientoEventoDto[]> {
  'use cache';
  cacheTag(CacheTags.pensamiento);
  cacheLife('days');

  const result = await new GetPensamientoEventosHandler(
    GetServiceProvider().pensamientoEventoRepository,
  ).Handle({});
  if (result.isFailure) return [];

  return result.value!.map((e) => ({
    id: e.id,
    escuela: e.escuela,
    periodo: e.periodo,
    titulo: e.titulo,
    cuerpoMd: e.cuerpoMd,
    cita: e.cita ?? null,
    figuras: e.figuras.map((f) => ({ nombre: f.nombre, economistaSlug: f.economista_slug ?? null })),
  }));
}

/** `ambito` forma parte de la clave de caché, así que ticker y dashboard no se pisan. */
export async function getIndicadores(ambito: 'ticker' | 'dashboard'): Promise<IndicadorDto[]> {
  'use cache';
  cacheTag(CacheTags.indicadores);
  cacheLife('hours');

  const result = await new GetIndicadoresHandler(GetServiceProvider().indicadorRepository).Handle(
    ambito === 'ticker' ? { soloTicker: true } : { soloDashboard: true },
  );
  if (result.isFailure) return [];

  return result
    .value!.map((i) => ({
      simbolo: i.simbolo,
      etiqueta: i.etiqueta,
      valor: i.valor,
      cambio: i.cambio,
      direccion: i.direccion,
      orden: i.orden,
    }))
    .sort((a, b) => a.orden - b.orden);
}

export async function getEscuelas(): Promise<EscuelaDto[]> {
  'use cache';
  cacheTag(CacheTags.escuelas);
  cacheLife('days');

  const result = await new GetEscuelasHandler(GetServiceProvider().escuelaRepository).Handle();
  if (result.isFailure) return [];

  return result.value!.map((e) => ({
    id: e.id,
    slug: e.slug,
    nombre: e.nombre,
    figuras: e.figuras,
    color: e.color,
    orden: e.orden,
  }));
}

export async function getEscenariosConRespuestas(): Promise<EscenarioConRespuestasDto[]> {
  'use cache';
  cacheTag(CacheTags.escenarios);
  cacheLife('days');

  const sp = GetServiceProvider();
  const result = await new GetEscenariosConRespuestasHandler(
    sp.escenarioRepository,
    sp.escuelaRepository,
    sp.escenarioRespuestaRepository,
  ).Handle();
  if (result.isFailure) return [];

  return result.value!.map(({ escenario, respuestas }) => ({
    escenario: {
      id: escenario.id,
      slug: escenario.slug,
      titulo: escenario.titulo,
      descripcion: escenario.descripcion,
      orden: escenario.orden,
    },
    respuestas: respuestas.map((r) => ({
      id: r.id,
      escenarioId: r.escenarioId,
      escuelaId: r.escuelaId,
      diagnosticoMd: r.diagnosticoMd,
      recetaMd: r.recetaMd,
      riesgoMd: r.riesgoMd,
      frase: r.frase,
    })),
  }));
}

export async function getRecursosPorCategoria(): Promise<CategoriaConRecursosDto[]> {
  'use cache';
  cacheTag(CacheTags.recursos, CacheTags.categoriasRecursos);
  cacheLife('days');

  const sp = GetServiceProvider();
  const result = await new GetRecursosHandler(sp.categoriaRecursoRepository, sp.recursoRepository).Handle();
  if (result.isFailure) return [];

  return result.value!.map(({ categoria, recursos }) => ({
    slug: categoria.slug,
    nombre: categoria.nombre,
    icono: categoria.icono,
    recursos: recursos.map((r) => ({
      id: r.id,
      titulo: r.titulo,
      tag: r.tag,
      descripcion: r.descripcion,
      highlightLabel: r.highlightLabel ?? null,
      highlightValue: r.highlightValue ?? null,
      urlExterna: r.urlExterna,
      icono: r.icono,
    })),
  }));
}

/**
 * Slugs para `generateStaticParams`. Si la base no respondió durante el build
 * cae a los slugs del seed: con Cache Components una lista vacía aborta la
 * compilación entera.
 */
export async function getMateriaSlugsParaPrerender(): Promise<string[]> {
  const materias = await getMaterias();
  return materias.length > 0 ? materias.map((m) => m.slug) : MATERIA_SLUGS_SEMILLA;
}

export async function getEconomistaSlugsParaPrerender(): Promise<string[]> {
  const economistas = await getEconomistas();
  return economistas.length > 0 ? economistas.map((e) => e.slug) : ECONOMISTA_SLUGS_SEMILLA;
}

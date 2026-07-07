import { writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { randomUUID } from 'node:crypto';
import { extractAllMaterias } from './extract-materias.mjs';
import { extractEconomistas } from './extract-economistas.mjs';
import { extractCasosPeru } from './extract-casos-peru.mjs';
import { extractPensamiento } from './extract-pensamiento.mjs';
import { extractComparador } from './extract-comparador.mjs';
import { extractRecursos } from './extract-recursos.mjs';
import { INDICADORES, CONFIG_ENTRIES } from './data/indicadores.mjs';
import { sqlString, sqlNumber, sqlBool, sqlTextArray, sqlJson, insertStatement } from './lib/sql.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUTPUT_FILE = path.resolve(__dirname, '../../supabase/seed.sql');

// Los links que en el sitio legado apuntaban a otra página estática del mismo
// sitio (p.ej. "calculadoras.html") ahora son rutas internas de Next.js.
function normalizeUrl(url) {
  if (/^https?:\/\//.test(url)) return url;
  return `/${url.replace(/\.html$/, '')}`;
}

async function build() {
  const materias = await extractAllMaterias();
  const economistas = await extractEconomistas();
  const casosPeru = await extractCasosPeru();
  const pensamiento = await extractPensamiento();
  const { escuelas, escenarios, respuestas } = await extractComparador();
  const { categorias, recursos } = await extractRecursos();

  const sections = [];
  sections.push(
    '-- Datos de referencia para `supabase db reset` en desarrollo local.\n' +
      '-- Generado por scripts/migrate/generate-seed.mjs a partir del contenido\n' +
      '-- del sitio estático legado (../economia-academica). No editar a mano:\n' +
      '-- volver a correr `node scripts/migrate/generate-seed.mjs` tras cambiar\n' +
      '-- los extractores.\n',
  );

  // ---- materias + temas -------------------------------------------------
  const materiaIds = new Map();
  const materiaRows = materias.map((m) => {
    const id = randomUUID();
    materiaIds.set(m.slug, id);
    return {
      id: sqlString(id),
      slug: sqlString(m.slug),
      nombre: sqlString(m.nombre),
      descripcion: sqlString(m.descripcion),
      icono: sqlString(m.icono),
      color: sqlString(m.color),
      orden: sqlNumber(m.orden),
    };
  });
  sections.push(
    insertStatement('materias', ['id', 'slug', 'nombre', 'descripcion', 'icono', 'color', 'orden'], materiaRows),
  );

  const temaRows = [];
  for (const m of materias) {
    const materiaId = materiaIds.get(m.slug);
    for (const t of m.temas) {
      temaRows.push({
        id: sqlString(randomUUID()),
        materia_id: sqlString(materiaId),
        slug: sqlString(t.slug),
        titulo: sqlString(t.titulo),
        body_md: sqlString(t.bodyMd),
        tiene_herramienta: sqlBool(t.tieneHerramienta),
        herramienta_ref: sqlString(t.herramientaRef),
        orden: sqlNumber(t.orden),
      });
    }
  }
  sections.push(
    insertStatement(
      'temas',
      ['id', 'materia_id', 'slug', 'titulo', 'body_md', 'tiene_herramienta', 'herramienta_ref', 'orden'],
      temaRows,
    ),
  );

  // ---- economistas --------------------------------------------------------
  const economistaRows = economistas.map((e) => ({
    id: sqlString(randomUUID()),
    slug: sqlString(e.slug),
    nombre: sqlString(e.nombre),
    anio_nacimiento: sqlNumber(e.anioNacimiento),
    anio_fallecimiento: sqlNumber(e.anioFallecimiento),
    pais: sqlString(e.pais),
    escuela: sqlString(e.escuela),
    foto_url: sqlString(e.fotoUrl),
    cita: sqlString(e.cita),
    cita_autor: sqlString(e.citaAutor),
    biografia_md: sqlString(e.biografiaMd),
    aportes: sqlTextArray(e.aportes),
    obras: sqlTextArray(e.obras),
    orden: sqlNumber(e.orden),
  }));
  sections.push(
    insertStatement(
      'economistas',
      [
        'id',
        'slug',
        'nombre',
        'anio_nacimiento',
        'anio_fallecimiento',
        'pais',
        'escuela',
        'foto_url',
        'cita',
        'cita_autor',
        'biografia_md',
        'aportes',
        'obras',
        'orden',
      ],
      economistaRows,
    ),
  );

  // ---- casos_peru -----------------------------------------------------
  const casosRows = casosPeru.map((c) => ({
    id: sqlString(randomUUID()),
    slug: sqlString(c.slug),
    icono: sqlString(c.icono),
    eyebrow: sqlString(c.eyebrow),
    titulo: sqlString(c.titulo),
    cuerpo_md: sqlString(c.cuerpoMd),
    concepto_aplicado: sqlString(c.conceptoAplicado),
    pregunta: sqlString(c.pregunta),
    orden: sqlNumber(c.orden),
  }));
  sections.push(
    insertStatement(
      'casos_peru',
      ['id', 'slug', 'icono', 'eyebrow', 'titulo', 'cuerpo_md', 'concepto_aplicado', 'pregunta', 'orden'],
      casosRows,
    ),
  );

  // ---- pensamiento_eventos --------------------------------------------
  const pensamientoRows = pensamiento.map((e) => ({
    id: sqlString(randomUUID()),
    escuela: sqlString(e.escuela),
    periodo: sqlString(e.periodo),
    titulo: sqlString(e.titulo),
    cuerpo_md: sqlString(e.cuerpoMd),
    cita: sqlString(e.cita),
    figuras: sqlJson(e.figuras),
    orden: sqlNumber(e.orden),
  }));
  sections.push(
    insertStatement(
      'pensamiento_eventos',
      ['id', 'escuela', 'periodo', 'titulo', 'cuerpo_md', 'cita', 'figuras', 'orden'],
      pensamientoRows,
    ),
  );

  // ---- escuelas + escenarios + escenario_respuestas (comparador) ------
  const escuelaIds = new Map();
  const escuelaRows = escuelas.map((e) => {
    const id = randomUUID();
    escuelaIds.set(e.slug, id);
    return {
      id: sqlString(id),
      slug: sqlString(e.slug),
      nombre: sqlString(e.nombre),
      figuras: sqlString(e.figuras),
      color: sqlString(e.color),
      orden: sqlNumber(e.orden),
    };
  });
  sections.push(insertStatement('escuelas', ['id', 'slug', 'nombre', 'figuras', 'color', 'orden'], escuelaRows));

  const escenarioIds = new Map();
  const escenarioRows = escenarios.map((e) => {
    const id = randomUUID();
    escenarioIds.set(e.slug, id);
    return {
      id: sqlString(id),
      slug: sqlString(e.slug),
      titulo: sqlString(e.titulo),
      descripcion: sqlString(e.descripcion),
      orden: sqlNumber(e.orden),
    };
  });
  sections.push(insertStatement('escenarios', ['id', 'slug', 'titulo', 'descripcion', 'orden'], escenarioRows));

  const respuestaRows = respuestas.map((r) => ({
    id: sqlString(randomUUID()),
    escenario_id: sqlString(escenarioIds.get(r.escenarioSlug)),
    escuela_id: sqlString(escuelaIds.get(r.escuelaSlug)),
    diagnostico_md: sqlString(r.diagnosticoMd),
    receta_md: sqlString(r.recetaMd),
    riesgo_md: sqlString(r.riesgoMd),
    frase: sqlString(r.frase),
  }));
  sections.push(
    insertStatement(
      'escenario_respuestas',
      ['id', 'escenario_id', 'escuela_id', 'diagnostico_md', 'receta_md', 'riesgo_md', 'frase'],
      respuestaRows,
    ),
  );

  // ---- categorias_recursos + recursos ----------------------------------
  const categoriaIds = new Map();
  const categoriaRows = categorias.map((c) => {
    const id = randomUUID();
    categoriaIds.set(c.slug, id);
    return {
      id: sqlString(id),
      slug: sqlString(c.slug),
      nombre: sqlString(c.nombre),
      icono: sqlString(c.icono),
      orden: sqlNumber(c.orden),
    };
  });
  sections.push(
    insertStatement('categorias_recursos', ['id', 'slug', 'nombre', 'icono', 'orden'], categoriaRows),
  );

  const recursoRows = recursos.map((r) => ({
    id: sqlString(randomUUID()),
    categoria_id: sqlString(categoriaIds.get(r.categoriaSlug)),
    titulo: sqlString(r.titulo),
    tag: sqlString(r.tag),
    descripcion: sqlString(r.descripcion),
    highlight_label: sqlString(r.highlightLabel),
    highlight_value: sqlString(r.highlightValue),
    url_externa: sqlString(normalizeUrl(r.urlExterna)),
    icono: sqlString(r.icono),
    orden: sqlNumber(r.orden),
  }));
  sections.push(
    insertStatement(
      'recursos',
      [
        'id',
        'categoria_id',
        'titulo',
        'tag',
        'descripcion',
        'highlight_label',
        'highlight_value',
        'url_externa',
        'icono',
        'orden',
      ],
      recursoRows,
    ),
  );

  // ---- indicadores + config ---------------------------------------------
  const indicadorRows = INDICADORES.map((i) => ({
    id: sqlString(randomUUID()),
    simbolo: sqlString(i.simbolo),
    etiqueta: sqlString(i.etiqueta),
    valor: sqlString(i.valor),
    cambio: sqlString(i.cambio),
    direccion: sqlString(i.direccion),
    fuente: sqlString(i.fuente),
    visible_en_ticker: sqlBool(i.visibleEnTicker),
    visible_en_dashboard: sqlBool(i.visibleEnDashboard),
    orden: sqlNumber(i.orden),
  }));
  sections.push(
    insertStatement(
      'indicadores',
      [
        'id',
        'simbolo',
        'etiqueta',
        'valor',
        'cambio',
        'direccion',
        'fuente',
        'visible_en_ticker',
        'visible_en_dashboard',
        'orden',
      ],
      indicadorRows,
    ),
  );

  const configRows = CONFIG_ENTRIES.map((c) => ({
    id: sqlString(randomUUID()),
    key: sqlString(c.key),
    value: sqlJson(c.value),
    scope: sqlString(c.scope),
    description: sqlString(c.description),
  }));
  sections.push(insertStatement('config', ['id', 'key', 'value', 'scope', 'description'], configRows));

  const sql = sections.filter(Boolean).join('\n');
  await writeFile(OUTPUT_FILE, sql, 'utf-8');

  console.log(`seed.sql generado: ${OUTPUT_FILE}`);
  console.log(
    `materias=${materiaRows.length} temas=${temaRows.length} economistas=${economistaRows.length} ` +
      `casos_peru=${casosRows.length} pensamiento=${pensamientoRows.length} escuelas=${escuelaRows.length} ` +
      `escenarios=${escenarioRows.length} respuestas=${respuestaRows.length} categorias=${categoriaRows.length} ` +
      `recursos=${recursoRows.length} indicadores=${indicadorRows.length} config=${configRows.length}`,
  );
}

build();

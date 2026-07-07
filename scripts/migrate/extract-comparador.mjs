import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as cheerio from 'cheerio';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const LEGACY_FILE = path.resolve(__dirname, '../../../economia-academica/comparador-escuelas.html');

const START_MARKER = 'const ESCUELAS';
const END_MARKER = "const grid = document.getElementById('esc-grid')";

/**
 * ESCUELAS/ESCENARIOS viven como un literal de objeto JS embebido en un
 * <script> del sitio legado, no como HTML — se evalúan directamente en vez
 * de scrapear markup.
 */
export async function extractComparador() {
  const html = await readFile(LEGACY_FILE, 'utf-8');
  const $ = cheerio.load(html);

  const scriptText = $('script')
    .toArray()
    .map((el) => $(el).html() ?? '')
    .find((text) => text.includes(START_MARKER));

  if (!scriptText) throw new Error('No se encontró el bloque ESCUELAS/ESCENARIOS');

  const startIdx = scriptText.indexOf(START_MARKER);
  const endIdx = scriptText.indexOf(END_MARKER);
  const dataSource = scriptText.slice(startIdx, endIdx);

  const { ESCUELAS, ESCENARIOS } = new Function(`${dataSource}\nreturn { ESCUELAS, ESCENARIOS };`)();

  const escuelas = ESCUELAS.map((e, index) => ({
    slug: e.id,
    nombre: e.nombre,
    figuras: e.figuras,
    color: e.color,
    orden: index,
  }));

  const escenarios = [];
  const respuestas = [];
  Object.entries(ESCENARIOS).forEach(([escenarioSlug, escenario], escenarioIndex) => {
    escenarios.push({
      slug: escenarioSlug,
      titulo: slugToTitulo(escenarioSlug),
      descripcion: escenario.desc,
      orden: escenarioIndex,
    });

    Object.entries(escenario.data).forEach(([escuelaSlug, respuesta]) => {
      respuestas.push({
        escenarioSlug,
        escuelaSlug,
        diagnosticoMd: respuesta.diag,
        recetaMd: respuesta.receta,
        riesgoMd: respuesta.riesgo,
        frase: respuesta.frase,
      });
    });
  });

  return { escuelas, escenarios, respuestas };
}

const TITULOS_ESCENARIO = {
  recesion: 'Recesión y desempleo',
  inflacion: 'Inflación alta',
  crisis: 'Crisis financiera',
  desigualdad: 'Desigualdad creciente',
};

function slugToTitulo(slug) {
  return TITULOS_ESCENARIO[slug] ?? slug;
}

async function main() {
  const { escuelas, escenarios, respuestas } = await extractComparador();
  console.log('Escuelas:', escuelas.map((e) => e.slug));
  console.log('Escenarios:', escenarios.map((e) => e.slug));
  console.log(`Respuestas: ${respuestas.length}`);
}

if (process.argv[1] && process.argv[1].endsWith('extract-comparador.mjs')) {
  main();
}

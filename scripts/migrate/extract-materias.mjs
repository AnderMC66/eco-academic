import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as cheerio from 'cheerio';
import { htmlToMarkdown } from './lib/html-to-md.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const LEGACY_DIR = path.resolve(__dirname, '../../../economia-academica/materias');

function slugifyTitle(rawTitle) {
  const withoutNumber = rawTitle.trim().replace(/^\d+\.\s*/, '');
  return withoutNumber
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

// Metadata que no vive en el HTML legado (icono/color de materia, y los
// puntos donde una herramienta interactiva ya portada en Fase 7 se embebe
// dentro de un tema, vía `HERRAMIENTAS_REGISTRY` en src/components/tools/registry.ts).
const MATERIAS_META = {
  macroeconomia: { icono: 'trending-up', color: '#00C8E8', orden: 0 },
  microeconomia: { icono: 'scale', color: '#00C47A', orden: 1 },
  estadistica: { icono: 'chart-bar', color: '#A78BFA', orden: 2 },
  matematicas: { icono: 'sigma', color: '#F0A500', orden: 3 },
  'economia-politica': { icono: 'landmark', color: '#34D399', orden: 4 },
};

// tema.titulo (ya sin el número) -> { tieneHerramienta, herramientaRef }
const HERRAMIENTA_POR_TEMA = {
  macroeconomia: {
    'Producto Interno Bruto (PIB)': 'calculadora-pib',
  },
  estadistica: {
    'Inferencia Estadística': 'simulador-hipotesis',
  },
};

// Materias con un quiz final ("Ponte a prueba") que ya tiene componente
// registrado (`quiz-macro`); solo macro lo tiene portado a React por ahora.
const QUIZ_SINTETICO = {
  macroeconomia: { herramientaRef: 'quiz-macro' },
};

async function extractMateria(slug) {
  const filePath = path.join(LEGACY_DIR, `${slug}.html`);
  const html = await readFile(filePath, 'utf-8');
  const $ = cheerio.load(html);

  const nombre = $('main h1').first().text().trim();

  let descripcion = $('.materia-header > p')
    .filter((_, el) => !$(el).hasClass('materia-header-bg'))
    .first()
    .text()
    .trim();
  if (!descripcion) descripcion = $('.lead').first().text().trim();

  const meta = MATERIAS_META[slug];
  const herramientas = HERRAMIENTA_POR_TEMA[slug] ?? {};

  const temas = [];
  $('h3.article-h3').each((index, h3) => {
    const $h3 = $(h3);
    const card = $h3.closest('.card');
    const rawTitle = $h3.text();
    const titulo = rawTitle.replace(/^\s*\d+\.\s*/, '').trim();
    const slugTema = slugifyTitle(rawTitle);
    const articleP = card.find('> .article-p').first();
    const bodyMd = htmlToMarkdown($, articleP.get(0));
    const herramientaRef = herramientas[titulo];

    temas.push({
      slug: slugTema,
      titulo,
      bodyMd,
      tieneHerramienta: Boolean(herramientaRef),
      herramientaRef: herramientaRef ?? null,
      orden: index,
    });
  });

  const quiz = QUIZ_SINTETICO[slug];
  if (quiz) {
    temas.push({
      slug: 'autoevaluacion',
      titulo: 'Autoevaluación',
      bodyMd: 'Pon a prueba lo que aprendiste en este curso con un quiz rápido.',
      tieneHerramienta: true,
      herramientaRef: quiz.herramientaRef,
      orden: temas.length,
    });
  }

  return {
    slug,
    nombre,
    descripcion,
    icono: meta.icono,
    color: meta.color,
    orden: meta.orden,
    temas,
  };
}

export async function extractAllMaterias() {
  const slugs = Object.keys(MATERIAS_META);
  const materias = [];
  for (const slug of slugs) {
    materias.push(await extractMateria(slug));
  }
  return materias;
}

async function main() {
  const materias = await extractAllMaterias();
  for (const m of materias) {
    console.log(`${m.slug}: "${m.nombre}" — "${m.descripcion}" (${m.temas.length} temas)`);
    for (const t of m.temas) {
      console.log(`  [${t.orden}] ${t.slug} — ${t.titulo} (${t.bodyMd.length} chars)${t.herramientaRef ? ` -> ${t.herramientaRef}` : ''}`);
    }
  }
}

if (process.argv[1] && process.argv[1].endsWith('extract-materias.mjs')) {
  main();
}

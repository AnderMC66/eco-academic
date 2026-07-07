import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as cheerio from 'cheerio';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const LEGACY_FILE = path.resolve(__dirname, '../../../economia-academica/recursos.html');

// El sitio legado dibuja un SVG inline distinto por recurso sin nombre
// asociado; en vez de mapear ~30 paths a mano, se usa un ícono representativo
// por categoría (campo puramente decorativo, editable luego desde el admin).
const ICONO_POR_CATEGORIA = {
  'Datos Oficiales del Perú': 'database',
  'Encuestas para Investigación': 'clipboard-list',
  'Libros y Textos Recomendados': 'book-open',
  'Cursos y Plataformas': 'graduation-cap',
  'Herramientas de Investigación': 'wrench',
  'Investigación y Trabajos Académicos': 'file-text',
};

function slugify(text) {
  return text
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export async function extractRecursos() {
  const html = await readFile(LEGACY_FILE, 'utf-8');
  const $ = cheerio.load(html);

  const categorias = [];
  const recursos = [];

  $('.category-section').each((catIndex, section) => {
    const nombre = $(section).find('.category-title').first().text().trim();
    const categoriaSlug = slugify(nombre);
    const icono = ICONO_POR_CATEGORIA[nombre] ?? 'folder';

    categorias.push({ slug: categoriaSlug, nombre, icono, orden: catIndex });

    $(section)
      .find('.resource-card')
      .each((resIndex, card) => {
        const el = $(card);
        const titulo = el.find('.resource-title').first().text().trim();
        const tag = el.find('.resource-tag').first().text().trim();
        const descripcion = el.find('.resource-description').first().text().trim();
        const highlightLabel = el.find('.data-highlight-label').first().text().trim() || null;
        const highlightValue = el.find('.data-highlight-value').first().text().trim() || null;
        const urlExterna = el.find('.resource-link').first().attr('href');

        recursos.push({
          categoriaSlug,
          titulo,
          tag,
          descripcion,
          highlightLabel,
          highlightValue,
          urlExterna,
          icono,
          orden: resIndex,
        });
      });
  });

  return { categorias, recursos };
}

async function main() {
  const { categorias, recursos } = await extractRecursos();
  for (const c of categorias) {
    console.log(`${c.slug} [${c.icono}]: ${c.nombre}`);
  }
  console.log(`Total recursos: ${recursos.length}`);
  for (const r of recursos) {
    console.log(`  (${r.categoriaSlug}) ${r.titulo} — ${r.tag} -> ${r.urlExterna}`);
  }
}

if (process.argv[1] && process.argv[1].endsWith('extract-recursos.mjs')) {
  main();
}

import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as cheerio from 'cheerio';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const LEGACY_FILE = path.resolve(__dirname, '../../../economia-academica/economia-peruana.html');

// El SVG inline de cada `.caso-icon` no trae un nombre; se mapea a mano al
// ícono lucide-react más cercano, en el mismo orden en que aparecen las cartas.
const ICONOS_POR_ORDEN = ['mountain', 'landmark', 'banknote', 'users', 'sprout'];

function slugify(text) {
  return text
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export async function extractCasosPeru() {
  const html = await readFile(LEGACY_FILE, 'utf-8');
  const $ = cheerio.load(html);

  const casos = [];
  $('.caso-card').each((index, el) => {
    const card = $(el);
    const eyebrow = card.find('.eyebrow').first().text().trim();
    const titulo = card.find('h2').first().text().trim();
    const cuerpoMd = card.find('> p').first().text().trim();
    const conceptoAplicado = card
      .find('.caso-concepto')
      .first()
      .text()
      .replace(/^\s*Concepto aplicado:\s*/, '')
      .trim();
    const pregunta = card.find('.caso-pregunta').first().text().trim();

    casos.push({
      slug: slugify(titulo),
      icono: ICONOS_POR_ORDEN[index] ?? 'circle',
      eyebrow,
      titulo,
      cuerpoMd,
      conceptoAplicado,
      pregunta,
      orden: index,
    });
  });

  return casos;
}

async function main() {
  const casos = await extractCasosPeru();
  for (const c of casos) {
    console.log(`${c.slug} [${c.icono}]: ${c.eyebrow} — ${c.titulo}`);
    console.log(`  concepto: ${c.conceptoAplicado}`);
    console.log(`  pregunta: ${c.pregunta}`);
  }
}

if (process.argv[1] && process.argv[1].endsWith('extract-casos-peru.mjs')) {
  main();
}

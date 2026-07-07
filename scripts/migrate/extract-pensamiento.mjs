import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as cheerio from 'cheerio';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const LEGACY_FILE = path.resolve(__dirname, '../../../economia-academica/pensamiento-economico.html');

// El sitio legado enlaza cada <a> a "economistas.html" (sin ancla); acá se
// resuelve al slug real solo para las figuras que sí tienen perfil propio en
// la tabla economistas (ver extract-economistas.mjs), para poder linkear a
// /economistas#slug en vez de repetir el enlace genérico del original.
const NOMBRE_A_SLUG = {
  'Adam Smith': 'adam-smith',
  'David Ricardo': 'ricardo',
  'Karl Marx': 'karl-marx',
  'Alfred Marshall': 'marshall',
  'J. M. Keynes': 'keynes',
  'Milton Friedman': 'friedman',
};

export async function extractPensamiento() {
  const html = await readFile(LEGACY_FILE, 'utf-8');
  const $ = cheerio.load(html);

  const eventos = [];
  $('.tl-item').each((index, el) => {
    const item = $(el);
    const escuela = item.attr('data-escuela');
    const card = item.find('.tl-card').first();

    const periodo = card.find('.tl-years').first().text().trim();
    const titulo = card.find('h3').first().text().trim();
    const cuerpoMd = card.find('> p').first().text().trim();
    const cita = card.find('.tl-idea').first().text().trim().replace(/^["“]|["”]$/g, '');

    const figuras = [];
    card
      .find('.tl-figuras')
      .first()
      .children()
      .each((_, fig) => {
        const nombre = $(fig).text().trim();
        const economistaSlug = NOMBRE_A_SLUG[nombre];
        figuras.push(economistaSlug ? { nombre, economista_slug: economistaSlug } : { nombre });
      });

    eventos.push({ escuela, periodo, titulo, cuerpoMd, cita, figuras, orden: index });
  });

  return eventos;
}

async function main() {
  const eventos = await extractPensamiento();
  for (const e of eventos) {
    console.log(`[${e.orden}] ${e.periodo} — ${e.titulo} [${e.escuela}]`);
    console.log(`  figuras: ${JSON.stringify(e.figuras)}`);
  }
}

if (process.argv[1] && process.argv[1].endsWith('extract-pensamiento.mjs')) {
  main();
}

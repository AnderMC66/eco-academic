import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as cheerio from 'cheerio';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const LEGACY_FILE = path.resolve(__dirname, '../../../economia-academica/economistas.html');

function findSection($, card, headingText) {
  return card
    .find('.profile-section')
    .filter((_, el) => $(el).find('h4').text().trim().startsWith(headingText))
    .first();
}

export async function extractEconomistas() {
  const html = await readFile(LEGACY_FILE, 'utf-8');
  const $ = cheerio.load(html);

  const economistas = [];
  $('.profile-card').each((index, el) => {
    const card = $(el);
    const slug = card.attr('id');
    const escuela = card.attr('data-school');
    const nombre = card.find('.profile-name').first().text().trim();

    const years = card.find('.profile-years').first().text().trim();
    const yearsMatch = years.match(/(\d{3,4})\s*-\s*(\d{3,4})\s*•\s*(.+)/);
    const anioNacimiento = yearsMatch ? Number(yearsMatch[1]) : null;
    const anioFallecimiento = yearsMatch ? Number(yearsMatch[2]) : null;
    const pais = yearsMatch ? yearsMatch[3].trim() : null;

    const quoteEl = card.find('.profile-quote').first();
    const cita = quoteEl
      .clone()
      .children('cite')
      .remove()
      .end()
      .text()
      .trim()
      .replace(/^["“]|["”]$/g, '');
    const citaAutor = quoteEl.find('cite').text().trim().replace(/^—\s*/, '');

    const fotoUrl = card.find('.foto-economista').first().attr('src') ?? null;

    const biografiaMd = findSection($, card, 'Biografía').find('p').first().text().trim();

    const aportes = [];
    findSection($, card, 'Aportes')
      .find('li')
      .each((_, li) => aportes.push($(li).text().trim()));

    const obrasText = findSection($, card, 'Obras').find('p').first().text().trim();
    const obras = [...obrasText.matchAll(/"[^"]+"\s*\([^)]+\)/g)].map((m) => m[0]);

    economistas.push({
      slug,
      nombre,
      anioNacimiento,
      anioFallecimiento,
      pais,
      escuela,
      fotoUrl,
      cita,
      citaAutor,
      biografiaMd,
      aportes,
      obras,
      orden: index,
    });
  });

  return economistas;
}

async function main() {
  const economistas = await extractEconomistas();
  for (const e of economistas) {
    console.log(`${e.slug}: ${e.nombre} (${e.anioNacimiento}-${e.anioFallecimiento ?? 'presente'}, ${e.pais}) [${e.escuela}]`);
    console.log(`  cita: ${e.cita} — ${e.citaAutor}`);
    console.log(`  aportes: ${e.aportes.length}, obras: ${JSON.stringify(e.obras)}`);
  }
}

if (process.argv[1] && process.argv[1].endsWith('extract-economistas.mjs')) {
  main();
}

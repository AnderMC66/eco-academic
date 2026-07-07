// Convierte el HTML interno de una `div.article-p` (o similar) del sitio
// legado a un markdown razonable para los campos `*_md` de Supabase.
// No es un conversor genérico: solo entiende las etiquetas que el
// design system del sitio estático realmente usa (ver design-system/SKILL.md
// en ../economia-academica).

function collapseSpace(text) {
  return text.replace(/\s+/g, ' ').trim();
}

function inlineText($, node) {
  const $node = $(node);
  let out = '';
  $node.contents().each((_, child) => {
    if (child.type === 'text') {
      out += child.data;
      return;
    }
    if (child.type !== 'tag') return;
    const tag = child.tagName?.toLowerCase();
    if (tag === 'i' || tag === 'svg') return; // iconos, sin texto útil
    if (tag === 'br') {
      out += '\n';
      return;
    }
    if (tag === 'strong' || tag === 'b') {
      out += `**${collapseSpace(inlineText($, child))}**`;
      return;
    }
    if (tag === 'em' || tag === 'i') {
      out += `_${collapseSpace(inlineText($, child))}_`;
      return;
    }
    if (tag === 'cite') {
      out += ` — ${collapseSpace(inlineText($, child))}`;
      return;
    }
    if (tag === 'a') {
      out += collapseSpace(inlineText($, child));
      return;
    }
    out += inlineText($, child);
  });
  return out;
}

function blockToMarkdown($, node, parts) {
  const $node = $(node);
  const tag = node.tagName?.toLowerCase();

  if (tag === 'p') {
    const text = collapseSpace(inlineText($, node));
    if (text) parts.push(text);
    return;
  }

  if (tag === 'ul' || tag === 'ol') {
    const items = [];
    $node.children('li').each((_, li) => {
      const text = collapseSpace(inlineText($, li));
      if (text) items.push(`- ${text}`);
    });
    if (items.length) parts.push(items.join('\n'));
    return;
  }

  if (tag === 'div' && $node.hasClass('formula-box')) {
    const text = collapseSpace($node.text());
    if (text) parts.push(`\`\`\`\n${text}\n\`\`\``);
    return;
  }

  // Callout: <div class="card" role="alert"> con un h5 (título) y un p (cuerpo)
  if (tag === 'div' && $node.hasClass('card') && $node.attr('role') === 'alert') {
    const heading = collapseSpace(inlineText($, $node.find('h5').get(0)));
    const body = collapseSpace(inlineText($, $node.find('p').get(0)));
    const lines = [];
    if (heading) lines.push(`**${heading}**`);
    if (body) lines.push(body);
    if (lines.length) parts.push(lines.map((l) => `> ${l}`).join('\n>\n'));
    return;
  }

  // Wrapper genérico (div sin semántica propia): baja un nivel
  if (tag === 'div' || tag === 'section' || tag === 'article') {
    $node.contents().each((_, child) => {
      if (child.type === 'tag') blockToMarkdown($, child, parts);
    });
    return;
  }

  if (tag === 'h4' || tag === 'h5' || tag === 'h6') {
    const text = collapseSpace(inlineText($, node));
    if (text) parts.push(`**${text}**`);
    return;
  }
}

/**
 * @param {import('cheerio').CheerioAPI} $
 * @param {import('cheerio').Element} el
 * @returns {string}
 */
export function htmlToMarkdown($, el) {
  const parts = [];
  $(el)
    .contents()
    .each((_, child) => {
      if (child.type === 'tag') blockToMarkdown($, child, parts);
    });
  return parts.join('\n\n').trim();
}

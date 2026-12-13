/* Leitor mínimo de RSS, sem dependências. Cada item vira { titulo, fonte, data, link }. */
function decodeEntities(s) {
  return String(s)
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(parseInt(d, 10)))
    .replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
}

function tag(block, name) {
  const m = new RegExp('<' + name + '(?:\\s[^>]*)?>([\\s\\S]*?)</' + name + '>', 'i').exec(block);
  if (!m) return '';
  let v = m[1].trim();
  const c = /^<!\[CDATA\[([\s\S]*?)\]\]>$/.exec(v);
  v = c ? c[1] : decodeEntities(v);
  return v.replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim();
}

function parseRss(xml) {
  const out = [];
  const re = /<item(?:\s[^>]*)?>([\s\S]*?)<\/item>/gi;
  let m;
  while ((m = re.exec(xml))) {
    const b = m[1];
    let titulo = tag(b, 'title');
    let fonte = tag(b, 'source');
    const link = tag(b, 'link');
    const d = new Date(tag(b, 'pubDate'));
    if (!titulo || !/^https:\/\//i.test(link) || isNaN(d)) continue;
    // O Google Notícias escreve "Título - Veículo". Tiramos o veículo do título.
    const i = titulo.lastIndexOf(' - ');
    if (i > 0) {
      const suf = titulo.slice(i + 3).trim();
      if (!fonte) fonte = suf;
      if (suf === fonte) titulo = titulo.slice(0, i).trim();
    }
    out.push({ titulo, fonte: fonte || 'Fonte não informada', data: d.toISOString(), link });
  }
  return out;
}

function normTitle(t) {
  return t.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
}

function mergeItems(lists, limit) {
  const seen = new Set();
  return [].concat(...lists)
    .sort((a, b) => b.data.localeCompare(a.data))
    .filter((it) => { const k = normTitle(it.titulo); if (seen.has(k)) return false; seen.add(k); return true; })
    .slice(0, limit);
}

module.exports = { parseRss, mergeItems, decodeEntities };

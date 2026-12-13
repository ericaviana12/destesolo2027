/* GET /api/noticias?tema=copa|brasil|estadios
   Busca manchetes em feeds RSS e devolve só título, veículo, data e link da matéria original.
   O texto das matérias não é copiado. Para somar um feed direto de um veículo, acrescente a URL em FEEDS_EXTRAS. */
const { parseRss, mergeItems } = require('./_rss');

const TEMAS = {
  copa: 'Copa do Mundo Feminina 2027',
  brasil: 'seleção brasileira feminina',
  estadios: 'Copa do Mundo Feminina 2027 estádios'
};

/* Feeds diretos de veículos esportivos (opcional). Exemplo: 'https://exemplo.com.br/futebol-feminino/feed/' */
const FEEDS_EXTRAS = [];

function googleNews(q) {
  return 'https://news.google.com/rss/search?q=' + encodeURIComponent(q + ' when:30d') + '&hl=pt-BR&gl=BR&ceid=BR:pt-419';
}

async function baixar(url) {
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), 8000);
  try {
    const r = await fetch(url, { signal: ctrl.signal, headers: { 'user-agent': 'DesteSolo2027/1.0 (portal independente)' } });
    if (!r.ok) throw new Error('HTTP ' + r.status);
    return parseRss(await r.text());
  } finally { clearTimeout(t); }
}

module.exports = async function handler(req, res) {
  const tema = TEMAS[req.query && req.query.tema] ? req.query.tema : 'copa';
  const limite = Math.min(parseInt(req.query && req.query.limite, 10) || 24, 40);
  const urls = [googleNews(TEMAS[tema])].concat(tema === 'copa' ? FEEDS_EXTRAS : []);
  const resultados = await Promise.allSettled(urls.map(baixar));
  const listas = resultados.filter((r) => r.status === 'fulfilled').map((r) => r.value);
  const falhas = resultados.length - listas.length;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  if (!listas.length) {
    res.setHeader('Cache-Control', 'no-store');
    res.status(502).json({ tema, itens: [], erro: 'Não foi possível consultar os feeds agora.' });
    return;
  }
  res.setHeader('Cache-Control', 's-maxage=900, stale-while-revalidate=3600');
  res.status(200).json({ tema, atualizado: new Date().toISOString(), falhas, itens: mergeItems(listas, limite) });
};

# Deste Solo 2027

Portal independente dedicado à Copa do Mundo Feminina FIFA 2027 no Brasil.

## Estrutura
- `public/`: as 12 páginas, `css/style.css`, `js/` e `materiais/` (cards, wallpaper, PDF e calendários .ics).
- `api/noticias.js`: função da Vercel que busca manchetes em RSS (Google Notícias) e devolve título, veículo, data e link. Sem dependências.
- `public/dados/resultados.json`: placares oficiais. É o único arquivo que você edita durante a Copa.

## Como lançar resultados
Edite `public/dados/resultados.json` no GitHub e salve (commit). A Vercel publica sozinha em cerca de 1 minuto.
Formato, com o número do jogo (1 a 64) e os gols do tempo normal. Nos jogos de mata-mata decididos nos pênaltis, acrescente os pênaltis:

    {"atualizado": "01/07/2027", "jogos": {"1": [2, 0], "18": [1, 1], "49": [1, 1, 4, 3]}}

Calendário, grupos, seleções, Brasil e estatísticas leem esse arquivo.

## Como atualizar as vagas ainda indefinidas (AUT/SLV, HAI/GHA, VEN/RSA)
Em `public/js/dados.js`: acrescente o nome em `NAME`, troque o código no grupo em `G` e nos jogos em `RAW`.
Depois acrescente a ficha da seleção em `TEAMS`, em `public/js/info.js`.

## Fichas, estádios e história
Ficam em `public/js/info.js`. Para mostrar foto de um estádio, salve em `public/img/estadios/<id>.jpg` e acrescente `foto: true` na ficha.

## Notícias
`api/noticias.js` tem os temas (copa, brasil, estadios). Para somar um feed direto de um veículo, acrescente a URL em `FEEDS_EXTRAS`.
A função só funciona na Vercel (ou com `npm run dev`).

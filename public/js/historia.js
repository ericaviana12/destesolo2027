(function () {
  var C = COPA, P = PT, el = P.el;
  var tl = P.$("#linha");
  C.EDICOES.slice().reverse().forEach(function (e) {
    var c = el("article", "x-ed" + (e.br ? " br" : ""));
    var y = el("div", "x-year", String(e.ano)); y.append(el("small", null, e.sede));
    var b = el("div");
    b.append(el("h3", null, e.campea + " campeã"));
    b.append(el("p", null, "Final: " + e.campea + " " + e.placar + " " + e.vice + (e.final ? ", em " + e.final : "") + (e.pub ? " (público de " + e.pub + ")" : "") + "."));
    b.append(el("p", null, "Artilharia: " + e.art + "."));
    b.append(el("p", null, e.times + " seleções · " + e.gols + " gols no torneio."));
    if (e.br) b.append(el("p", null, "O Brasil de Marta foi à final e ficou com o vice."));
    if (e.nota) b.append(el("p", null, e.nota));
    c.append(y, b); tl.append(c);
  });
  /* títulos */
  var cont = {}; C.EDICOES.forEach(function (e) { cont[e.campea] = (cont[e.campea] || []); cont[e.campea].push(e.ano); });
  var tb = P.$("#titulos"); 
  Object.keys(cont).sort(function (a, b) { return cont[b].length - cont[a].length || a.localeCompare(b, "pt-BR"); }).forEach(function (k) {
    var tr = el("tr"); tr.append(el("td", null, k), el("td", "pts", String(cont[k].length)), el("td", null, cont[k].join(", "))); tb.append(tr);
  });
  var vc = {}; C.EDICOES.forEach(function (e) { vc[e.vice] = vc[e.vice] || []; vc[e.vice].push(e.ano); });
  var vb = P.$("#vices");
  Object.keys(vc).sort(function (a, b) { return vc[b].length - vc[a].length || a.localeCompare(b, "pt-BR"); }).forEach(function (k) {
    var tr = el("tr"); tr.append(el("td", null, k), el("td", "pts", String(vc[k].length)), el("td", null, vc[k].join(", "))); vb.append(tr);
  });
  /* seleções por edição */
  var sb = P.$("#crescimento");
  C.EDICOES.forEach(function (e) {
    var r = el("div", "x-bar"), i = el("i"); i.style.width = (e.times / 32 * 100) + "%";
    r.append(el("span", null, String(e.ano)), i, el("b", null, e.times + " seleções")); sb.append(r);
  });
})();

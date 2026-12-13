(function () {
  var C = COPA, P = PT, $ = P.$, el = P.el, R = C.resolver({}), res = {};
  var jogos = C.M.filter(function (m) { return m.n <= 48 && (m.a === "BRA" || m.b === "BRA"); });
  function slotIn(s) { for (var n = 49; n <= 64; n++) if (C.SLOT[n][0] === s || C.SLOT[n][1] === s) return n; return null; }
  function when(m) { return P.dataCurta(m) + " · " + C.hora(m) + " · " + C.VENUES[m.v].popular + ", " + C.CITY[m.v]; }
  function caminho(slot, titulo) {
    var d = el("div", "x-box x-pad"); d.append(el("h3", "x-h3", titulo));
    var ul = el("ul", "x-games"); ul.style.borderTop = "0"; ul.style.paddingTop = "0";
    var n = slotIn(slot), seq = [];
    while (n && n <= 62) { seq.push(n); n = slotIn("W" + n); }
    if (n === 64) seq.push(64);
    seq.forEach(function (k) {
      var m = C.BYN[k], li = el("li"), nome = k === 64 ? "Final" : C.fase(k);
      li.append(el("b", null, nome), el("span", null, "Jogo " + k + " · " + when(m)));
      li.lastChild.style.display = "block"; ul.append(li);
    });
    var semi = seq.filter(function (k) { return k === 61 || k === 62; })[0];
    if (semi) { var b = C.BYN[63], li = el("li"); li.append(el("b", null, "3º lugar"), el("span", null, "Se perder a semifinal · Jogo 63 · " + when(b))); ul.append(li); }
    d.append(ul); return d;
  }
  function render() {
    var box = $("#jogos-br"); box.textContent = "";
    var l = el("div", "x-list");
    jogos.sort(function (a, b) { return a.key - b.key; }).forEach(function (m) {
      var row = el("div", "x-row"), vs = el("div", "x-vs x-br"), t = [P.nomeTime(m, 0, R), P.nomeTime(m, 1, R)];
      vs.append(document.createTextNode(t[0]), el("span", null, "×"), document.createTextNode(t[1]), el("span", "x-sub", "Grupo A · Jogo " + m.n));
      var loc = el("div", "x-loc"); loc.append(el("b", null, C.VENUES[m.v].popular), document.createElement("br"), document.createTextNode(C.CITY[m.v] + " · " + P.dataCurta(m)));
      var r = res[m.n];
      row.append(el("div", "x-hora", C.hora(m)), vs, loc, el("div", "x-res", C.hasScore(r) ? r[0] + " × " + r[1] : ""));
      l.append(row);
    });
    box.append(l);
    var rows = C.resolver(res).standings("A"), tb = $("#grupoA"); tb.textContent = "";
    rows.forEach(function (r, i) {
      var tr = el("tr", (i < 2 ? "q" : "") + (r.t === "BRA" ? " mine" : "")), sg = r.gp - r.gc;
      [i + 1, C.label(r.t), r.p, r.j, r.v, r.e, r.d, r.gp, r.gc, (sg > 0 ? "+" : "") + sg].forEach(function (x, k) { tr.append(el("td", k === 2 ? "pts" : "", x)); });
      tb.append(tr);
    });
  }
  var cm = $("#caminhos"); cm.append(caminho("1A", "Se o Brasil for 1º do Grupo A"), caminho("2A", "Se o Brasil for 2º do Grupo A"));
  render();
  P.resultados().then(function (r) { res = r.jogos; R = C.resolver(res); render(); });
  P.carregarNoticias($("#noticias-br"), "brasil", 6, function () {
    var b = $("#noticias-br"); b.textContent = ""; var e = el("div", "x-box x-empty"); e.style.gridColumn = "1 / -1";
    e.append(el("strong", null, "Notícias indisponíveis agora"), document.createTextNode("Veja as manchetes completas na página de "));
    var a = el("a", "x-link", "Notícias"); a.href = "/noticias.html"; e.append(a, document.createTextNode(".")); b.append(e);
  });
})();

(function () {
  var C = COPA, P = PT, $ = P.$, el = P.el, G = C.G, res = {};
  var TEAMS = [];
  Object.keys(G).forEach(function (g) { G[g].forEach(function (t) { TEAMS.push({ code: t, g: g, tbd: C.isTbd(t), games: C.M.filter(function (m) { return m.n <= 48 && (m.a === t || m.b === t); }) }); }); });
  var sel = { g: "all", conf: "all", q: "" }, grid = $("#grid");

  function campanha(T) {
    var rows = C.resolver(res).standings(T.g), r = rows.filter(function (x) { return x.t === T.code; })[0];
    if (!r || !r.j) return null;
    return rows.indexOf(r) + 1 + "º no grupo · " + r.p + " pts · " + r.j + " " + (r.j === 1 ? "jogo" : "jogos") + " · SG " + (r.gp - r.gc > 0 ? "+" : "") + (r.gp - r.gc);
  }
  function card(T) {
    var info = C.TEAMS[T.code], c = el("article", "x-team" + (T.code === "BRA" ? " br" : ""));
    c.style.setProperty("--gcol", C.GCOL[T.g]);
    var h = el("div", "x-team-head"), titulo = el("h3", null, T.tbd ? "Vaga a definir" : C.nm(T.code));
    h.append(titulo, el("span", "x-tag" + (T.code === "BRA" ? " y" : ""), "Grupo " + T.g));
    c.append(h);
    if (T.tbd) {
      c.append(el("p", "x-note", "Disputam esta vaga as seleções indicadas pelos códigos " + T.code + ". A ficha completa aparece quando a vaga for confirmada."));
    } else if (info) {
      var dl = el("dl", "x-dl");
      function row(k, v) { dl.append(el("dt", null, k), el("dd", null, v)); }
      row("Confederação", C.CONF[info.conf]);
      row("Participações", info.est ? "Estreia em 2027" : info.ap + (info.ap === 1 ? " Copa" : " Copas") + " (até 2023)");
      row("Melhor campanha", info.best);
      row("Títulos", String(info.t));
      c.append(dl);
      if (info.nota) c.append(el("p", "x-note", info.nota));
    }
    var camp = !T.tbd && campanha(T); if (camp) c.append(el("div", "x-camp", camp));
    var ul = el("ul", "x-games");
    T.games.forEach(function (m) {
      var li = el("li"), opp = m.a === T.code ? m.b : m.a, b = el("b", null, C.pad(m.da) + "/" + C.pad(m.mo));
      var d = el("span"); d.append(document.createTextNode(C.wday(m) + " " + C.hora(m) + " · x " + C.label(opp)), el("span", "x-sub", C.VENUES[m.v].popular + ", " + C.CITY[m.v] + (C.hasScore(res[m.n]) ? " · " + res[m.n][0] + " × " + res[m.n][1] : "")));
      li.append(b, d); ul.append(li);
    });
    c.append(ul);
    if (T.code === "BRA") { var a = el("a", "x-link", "Ver a página da Seleção Brasileira →"); a.href = "/brasil.html"; c.append(a); }
    return c;
  }
  function render() {
    var q = P.norm(sel.q.trim());
    var list = TEAMS.filter(function (T) {
      if (sel.g !== "all" && T.g !== sel.g) return false;
      var info = C.TEAMS[T.code];
      if (sel.conf !== "all" && !(info && info.conf === sel.conf)) return false;
      if (sel.conf === "estreantes" && !(info && info.est)) return false;
      if (q) {
        var hay = P.norm(C.label(T.code) + " " + T.code + " " + (info ? C.CONF[info.conf] + " " + info.best : "") + " " + T.games.map(function (m) { return C.CITY[m.v] + " " + C.VENUES[m.v].popular; }).join(" "));
        if (hay.indexOf(q) < 0) return false;
      }
      return true;
    });
    grid.textContent = "";
    list.forEach(function (T) { grid.append(card(T)); });
    if (!list.length) { var e = el("div", "x-box x-empty"); e.style.gridColumn = "1 / -1"; e.append(el("strong", null, "Nenhuma seleção encontrada"), document.createTextNode("Tente outro nome ou limpe os filtros.")); grid.append(e); }
    $("#total").textContent = P.plural(list.length, "seleção", "seleções");
  }
  var cs = $("#f-conf");
  [["all", "Todas as confederações"], ["UEFA", "UEFA (Europa)"], ["CAF", "CAF (África)"], ["AFC", "AFC (Ásia)"], ["CONCACAF", "Concacaf"], ["CONMEBOL", "Conmebol"], ["OFC", "OFC (Oceania)"], ["estreantes", "Estreantes em 2027"]].forEach(function (o) { var x = el("option", null, o[1]); x.value = o[0]; cs.append(x); });
  var gs = $("#f-g"); [["all", "Todos os grupos"]].concat(Object.keys(G).map(function (g) { return [g, "Grupo " + g]; })).forEach(function (o) { var x = el("option", null, o[1]); x.value = o[0]; gs.append(x); });
  cs.addEventListener("change", function (e) { sel.conf = e.target.value; render(); });
  gs.addEventListener("change", function (e) { sel.g = e.target.value; render(); });
  $("#f-q").addEventListener("input", function (e) { sel.q = e.target.value; render(); });
  render();
  P.resultados().then(function (r) { res = r.jogos; render(); });
})();

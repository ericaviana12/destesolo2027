(function () {
  var C = COPA, P = PT, $ = P.$, el = P.el;
  function tile(n, t) { var d = el("div", "x-stat"); d.append(el("b", null, String(n)), el("span", null, t)); return d; }
  function viva(R) {
    var jogos = Object.keys(R.jogos).map(Number).filter(function (n) { return C.BYN[n] && C.hasScore(R.jogos[n]); });
    var box = $("#ao-vivo"); box.textContent = "";
    if (!jogos.length) {
      var e = el("div", "x-box x-empty"); e.append(el("strong", null, "A bola ainda não rolou"), document.createTextNode("Os números desta Copa aparecem aqui a partir de 24 de junho de 2027, conforme os resultados forem lançados."));
      box.append(e); return;
    }
    var gols = 0, emp = 0, maior = null, rows = {};
    function row(t) { return rows[t] || (rows[t] = { t: t, j: 0, v: 0, e: 0, d: 0, gp: 0, gc: 0 }); }
    var RR = C.resolver(R.jogos);
    jogos.forEach(function (n) {
      var r = R.jogos[n], t = RR.teamsOf(n), a = r[0], b = r[1];
      gols += a + b; if (a === b) emp++;
      var dif = Math.abs(a - b); if (!maior || dif > maior.dif || (dif === maior.dif && a + b > maior.tot)) maior = { n: n, dif: dif, tot: a + b };
      if (!t[0] || !t[1]) return;
      var x = row(t[0]), y = row(t[1]);
      x.j++; y.j++; x.gp += a; x.gc += b; y.gp += b; y.gc += a;
      if (a > b) { x.v++; y.d++; } else if (b > a) { y.v++; x.d++; } else { x.e++; y.e++; }
    });
    var tiles = el("div", "x-grid four");
    tiles.append(tile(jogos.length + "/64", "jogos com resultado"), tile(gols, "gols marcados"), tile((gols / jogos.length).toFixed(2).replace(".", ","), "gols por jogo"), tile(emp, "empates no tempo normal"));
    box.append(tiles);
    if (maior && maior.dif > 0) {
      var m = C.BYN[maior.n], t = RR.teamsOf(maior.n), r = R.jogos[maior.n];
      box.append(el("p", "x-note", "Maior diferença: " + C.label(t[0]) + " " + r[0] + " × " + r[1] + " " + C.label(t[1]) + " (jogo " + maior.n + ")."));
    }
    var list = Object.keys(rows).map(function (k) { return rows[k]; }).sort(function (a, b) { return (b.v * 3 + b.e) - (a.v * 3 + a.e) || (b.gp - b.gc) - (a.gp - a.gc) || b.gp - a.gp || C.nm(a.t).localeCompare(C.nm(b.t), "pt-BR"); });
    box.append(el("h3", "x-h3", "Desempenho por seleção")); box.lastChild.style.margin = "28px 0 10px";
    var w = el("div", "x-box x-table"), tb = el("table");
    tb.innerHTML = "<thead><tr><th>#</th><th>Seleção</th><th>Pts</th><th>J</th><th>V</th><th>E</th><th>D</th><th>GP</th><th>GC</th><th>SG</th></tr></thead>";
    var body = el("tbody");
    list.forEach(function (r, i) {
      var tr = el("tr", r.t === "BRA" ? "mine" : ""), sg = r.gp - r.gc;
      [i + 1, C.label(r.t), r.v * 3 + r.e, r.j, r.v, r.e, r.d, r.gp, r.gc, (sg > 0 ? "+" : "") + sg].forEach(function (x, k) { tr.append(el("td", k === 2 ? "pts" : "", x)); });
      body.append(tr);
    });
    tb.append(body); w.append(tb); box.append(w);
    box.append(el("p", "x-note", "Pontos contam vitória (3) e empate (1) no tempo normal. Decisões por pênaltis entram como empate. Atualizado em " + (R.atualizado || "—") + "."));
  }
  P.resultados().then(viva);

  /* históricos */
  var gb = $("#gols-ed"), pb = $("#publico");
  var maxG = Math.max.apply(null, C.EDICOES.map(function (e) { return e.gols; }));
  C.EDICOES.forEach(function (e) {
    var r = el("div", "x-bar" + (e.ano === 2023 ? " hl" : "")), i = el("i"); i.style.width = (e.gols / maxG * 100) + "%";
    r.append(el("span", null, String(e.ano)), i, el("b", null, e.gols + " gols")); gb.append(r);
  });
  var maxP = Math.max.apply(null, C.PUBLICO_FINAL);
  C.EDICOES.forEach(function (e, k) {
    var v = C.PUBLICO_FINAL[k], r = el("div", "x-bar" + (v === maxP ? " hl" : "")), i = el("i"); i.style.width = (v / maxP * 100) + "%";
    r.append(el("span", null, String(e.ano)), i, el("b", null, v.toLocaleString("pt-BR"))); pb.append(r);
  });
  P.$$(".x-tab").forEach(function (b) {
    b.addEventListener("click", function () {
      P.$$(".x-tab").forEach(function (x) { x.setAttribute("aria-selected", String(x === b)); });
      $("#v-agora").hidden = b.dataset.t !== "agora"; $("#v-historico").hidden = b.dataset.t !== "historico";
      try { history.replaceState(null, "", "#" + b.dataset.t); } catch (e) {}
    });
  });
  if (location.hash === "#historico") P.$(".x-tab[data-t=historico]").click();
})();

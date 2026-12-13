(function () {
  var C = COPA, P = PT, $ = P.$, el = P.el;
  var R = C.resolver({}), res = {};
  var MES = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho"];
  var st = { q: "", fase: "all", cid: "all", br: false };
  var FASES = [["all", "Todas as fases"]].concat(Object.keys(C.G).map(function (g) { return ["G" + g, "Grupo " + g]; }), [["oitavas", "Oitavas de final"], ["quartas", "Quartas de final"], ["semi", "Semifinais"], ["bronze", "Disputa do 3º lugar"], ["final", "Final"]]);
  function faseKey(m) { if (m.n <= 48) return "G" + C.GRP[m.a]; return m.n <= 56 ? "oitavas" : m.n <= 60 ? "quartas" : m.n <= 62 ? "semi" : m.n === 63 ? "bronze" : "final"; }
  function opt(sel, list) { list.forEach(function (o) { var x = el("option", null, o[1]); x.value = o[0]; sel.append(x); }); }
  opt($("#f-fase"), FASES);
  opt($("#f-cid"), [["all", "Todas as cidades"]].concat(Object.keys(C.CITY).sort(function (a, b) { return C.CITY[a].localeCompare(C.CITY[b], "pt-BR"); }).map(function (k) { return [k, C.CITY[k]]; })));

  function times(m) { return [P.nomeTime(m, 0, R), P.nomeTime(m, 1, R)]; }
  function isBR(m) { var t = R.teamsOf(m.n); return t[0] === "BRA" || t[1] === "BRA"; }
  function render() {
    var box = $("#lista"), hoje = C.hojeSP(), q = P.norm(st.q.trim()), shown = 0, last = "", list = null;
    box.textContent = "";
    C.M.slice().sort(function (x, y) { return x.key - y.key || x.n - y.n; }).forEach(function (m) {
      if (st.fase !== "all" && faseKey(m) !== st.fase) return;
      if (st.cid !== "all" && m.v !== st.cid) return;
      if (st.br && !isBR(m)) return;
      var t = times(m);
      if (q) {
        var hay = P.norm(t.join(" ") + " " + C.CITY[m.v] + " " + C.ESTADIO[m.v] + " " + C.VENUES[m.v].popular + " " + C.fase(m.n));
        if (hay.indexOf(q) < 0) return;
      }
      var d = C.wday(m, true) + ", " + m.da + " de " + MES[m.mo - 1];
      if (d !== last) {
        var h = el("h2", "x-day", d.charAt(0).toUpperCase() + d.slice(1));
        if (m.iso === hoje) h.append(el("small", null, "HOJE"));
        box.append(h); list = el("div", "x-list"); box.append(list); last = d;
      }
      var row = el("div", "x-row"), vs = el("div", "x-vs" + (isBR(m) ? " x-br" : ""));
      vs.append(document.createTextNode(t[0]), el("span", null, "×"), document.createTextNode(t[1]));
      vs.append(el("span", "x-sub", C.fase(m.n) + " · Jogo " + m.n));
      var loc = el("div", "x-loc"); loc.append(el("b", null, C.VENUES[m.v].popular), document.createElement("br"), document.createTextNode(C.CITY[m.v]));
      var r = res[m.n], rs = el("div", "x-res", C.hasScore(r) ? r[0] + " × " + r[1] : "");
      if (C.hasScore(r) && r[0] === r[1] && r[2] != null && r[3] != null) rs.title = "Pênaltis: " + r[2] + " × " + r[3];
      row.append(el("div", "x-hora", C.hora(m)), vs, loc, rs);
      list.append(row); shown++;
    });
    if (!shown) {
      var e = el("div", "x-box x-empty"); e.append(el("strong", null, "Nenhum jogo encontrado"), document.createTextNode("Tente outro nome ou limpe os filtros."));
      box.append(e);
    }
    $("#total").textContent = P.plural(shown, "jogo", "jogos") + (shown === 64 ? "" : " de 64");
  }
  $("#f-q").addEventListener("input", function (e) { st.q = e.target.value; render(); });
  $("#f-fase").addEventListener("change", function (e) { st.fase = e.target.value; render(); });
  $("#f-cid").addEventListener("change", function (e) { st.cid = e.target.value; render(); });
  $("#f-br").addEventListener("click", function (e) { st.br = !st.br; e.currentTarget.setAttribute("aria-pressed", String(st.br)); render(); });
  $("#f-clear").addEventListener("click", function () {
    st = { q: "", fase: "all", cid: "all", br: false };
    $("#f-q").value = ""; $("#f-fase").value = "all"; $("#f-cid").value = "all"; $("#f-br").setAttribute("aria-pressed", "false"); render();
  });
  render();
  P.resultados().then(function (r) { res = r.jogos; R = C.resolver(res); render(); });
})();

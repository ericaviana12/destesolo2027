(function () {
  var C = COPA, P = PT, el = P.el, box = P.$("#lista");
  function fases(v) {
    var ms = C.M.filter(function (m) { return m.v === v; }), o = {};
    ms.forEach(function (m) { var f = m.n <= 48 ? "Fase de grupos" : C.fase(m.n); o[f] = (o[f] || 0) + 1; });
    return { ms: ms, o: o };
  }
  Object.keys(C.CITY).sort(function (a, b) { return C.CITY[a].localeCompare(C.CITY[b], "pt-BR"); }).forEach(function (v) {
    var V = C.VENUES[v], f = fases(v), c = el("article", "x-box x-venue");
    var ph = el("div", "x-photo");
    /* Para usar uma foto, salve em public/img/estadios/<id>.jpg e acrescente foto: true na ficha do estádio em info.js */
    if (V.foto) { var img = el("img"); img.src = "/img/estadios/" + V.id + ".jpg"; img.alt = V.popular + ", em " + C.CITY[v]; img.loading = "lazy"; ph.append(img); }
    ph.append(el("b", null, V.popular), el("span", null, C.CITY[v] + " · " + V.uf));
    var body = el("div", "body");
    var chips = el("div", "x-chipline");
    chips.append(el("span", "x-tag", P.plural(f.ms.length, "jogo", "jogos")), el("span", "x-tag y", V.cap));
    Object.keys(f.o).forEach(function (k) { chips.append(el("span", "x-tag", k + (f.o[k] > 1 && k !== "Fase de grupos" ? " (" + f.o[k] + ")" : ""))); });
    var nomeOf = el("p", "x-note", "Nome na FIFA: " + V.oficial + "."); nomeOf.style.margin = "0";
    var det = el("details"), sm = el("summary", null, "Jogos previstos"), ul = el("ul");
    f.ms.sort(function (a, b) { return a.key - b.key; }).forEach(function (m) {
      var li = el("li"), t = m.n <= 48 ? C.label(m.a) + " × " + C.label(m.b) : C.fase(m.n);
      li.textContent = P.dataCurta(m) + " · " + C.hora(m) + " · " + t;
      if (m.a === "BRA" || m.b === "BRA") li.style.fontWeight = "800";
      ul.append(li);
    });
    det.append(sm, ul);
    body.append(chips, el("p", null, V.txt), nomeOf, det);
    c.append(ph, body); box.append(c);
  });
  P.$("#n-jogos").textContent = C.M.length;
})();

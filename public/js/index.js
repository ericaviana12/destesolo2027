(function () {
  var C = COPA, P = PT, $ = P.$, el = P.el;
  /* faixa amarela com a contagem */
  var d = P.diasPara(C.ABERTURA), t = $("#ticker-txt");
  if (t) {
    if (d > 1) t.textContent = "Faltam " + d + " dias para a abertura: Brasil × Nova Zelândia, 24 de junho, no Maracanã.";
    else if (d === 1) t.textContent = "A Copa começa amanhã: Brasil × Nova Zelândia, no Maracanã.";
    else if (Date.now() < C.FINAL + 4 * 3600000) t.textContent = "A Copa do Mundo Feminina está acontecendo no Brasil. Veja os jogos de hoje no calendário.";
    else t.textContent = "A Copa do Mundo Feminina 2027 terminou. Reveja os resultados no calendário.";
  }
  /* próximos jogos */
  var box = $("#proximos");
  function pintar(res) {
    var R = C.resolver(res), agora = Date.now(), lista = C.M.slice().sort(function (a, b) { return a.ko - b.ko; }).filter(function (m) { return m.ko + 2 * 3600000 > agora; }).slice(0, 3);
    box.textContent = "";
    if (!lista.length) { box.append(el("p", "x-note", "Todos os jogos já foram disputados. Veja os resultados no calendário.")); return; }
    lista.forEach(function (m) {
      var a = el("a", "match"); a.href = "/calendario.html";
      var t0 = P.nomeTime(m, 0, R), t1 = P.nomeTime(m, 1, R);
      a.append(el("small", null, P.dataCurta(m) + " · " + C.hora(m) + " · " + C.fase(m.n)), el("strong", null, t0 + " × " + t1), el("span", null, C.VENUES[m.v].popular + ", " + C.CITY[m.v] + " →"));
      box.append(a);
    });
  }
  pintar({}); P.resultados().then(function (r) { pintar(r.jogos); });
  /* notícias reais no lugar dos cartões de apresentação */
  var nb = $("#home-news"), fallback = nb.innerHTML;
  P.carregarNoticias(nb, "copa", 3, function () { nb.innerHTML = fallback; });
})();

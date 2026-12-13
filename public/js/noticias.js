(function () {
  var P = PT, $ = P.$, el = P.el;
  var TEMAS = [["copa", "Copa 2027"], ["brasil", "Seleção Brasileira"], ["estadios", "Estádios"]];
  var cur = "copa", box = $("#lista"), meta = $("#meta"), chips = $("#temas");
  function skeleton() { box.textContent = ""; for (var i = 0; i < 6; i++) box.append(el("div", "x-skel")); }
  function falha() {
    box.textContent = "";
    var e = el("div", "x-box x-empty");
    e.style.gridColumn = "1 / -1";
    e.append(el("strong", null, "Não foi possível carregar as notícias agora"), document.createTextNode("O serviço de manchetes não respondeu. Tente de novo em alguns instantes."));
    var b = el("button", "btn btn-green", "Tentar de novo"); b.type = "button"; b.style.marginTop = "16px"; b.style.border = "0"; b.style.cursor = "pointer";
    b.addEventListener("click", carregar);
    e.append(document.createElement("br"), b);
    box.append(e); meta.textContent = "";
  }
  function carregar() {
    skeleton(); meta.textContent = "";
    P.carregarNoticias(box, cur, 24, falha).then(function (j) {
      if (j) meta.textContent = "Atualizado em " + P.fmtData(j.atualizado) + ". Mostramos título, veículo, data e link. O conteúdo completo está no site de cada veículo.";
    });
  }
  TEMAS.forEach(function (t) {
    var b = el("button", "x-chip", t[1]); b.type = "button"; b.setAttribute("aria-pressed", t[0] === cur ? "true" : "false");
    b.addEventListener("click", function () {
      cur = t[0];
      P.$$("button", chips).forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
      carregar();
    });
    chips.append(b);
  });
  carregar();
})();

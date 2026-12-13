/* Funções comuns às páginas do portal. Depende de dados.js e info.js. */
(function () {
  var C = window.COPA;

  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function el(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }
  function norm(s) { return String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, ""); }
  function plural(n, um, varios) { return n + " " + (n === 1 ? um : varios); }

  var MESES = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];
  function fmtData(iso) {
    var d = new Date(iso);
    if (isNaN(d)) return "";
    try {
      var p = new Intl.DateTimeFormat("pt-BR", { timeZone: "America/Sao_Paulo", day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" }).formatToParts(d), o = {};
      p.forEach(function (x) { o[x.type] = x.value; });
      return o.day + " " + o.month.replace(".", "") + " " + o.year + ", " + o.hour + "h" + o.minute;
    } catch (e) { return d.toLocaleDateString("pt-BR"); }
  }
  function tempoRelativo(iso) {
    var s = (Date.now() - new Date(iso).getTime()) / 1000;
    if (s < 3600) return "há " + Math.max(1, Math.round(s / 60)) + " min";
    if (s < 86400) return "há " + Math.round(s / 3600) + " h";
    if (s < 86400 * 7) return "há " + Math.round(s / 86400) + (Math.round(s / 86400) === 1 ? " dia" : " dias");
    return fmtData(iso).split(",")[0];
  }

  /* Placar oficial lançado em /dados/resultados.json */
  var cachePromise = null;
  function resultados() {
    if (!cachePromise) cachePromise = fetch("/dados/resultados.json", { cache: "no-store" })
      .then(function (r) { return r.ok ? r.json() : {}; })
      .then(function (j) { return { jogos: (j && j.jogos) || {}, atualizado: (j && j.atualizado) || "" }; })
      .catch(function () { return { jogos: {}, atualizado: "" }; });
    return cachePromise;
  }

  /* Notícias. tema: copa | brasil | estadios */
  function cartaoNoticia(it) {
    var a = el("a", "x-news");
    a.href = it.link; a.target = "_blank"; a.rel = "noopener noreferrer";
    var top = el("div", "x-news-top");
    top.append(el("span", "x-news-src", it.fonte), el("time", "x-news-time", tempoRelativo(it.data)));
    top.lastChild.dateTime = it.data; top.lastChild.title = fmtData(it.data);
    a.append(top, el("h3", null, it.titulo), el("span", "x-news-go", "Ler na fonte ↗"));
    return a;
  }
  function carregarNoticias(box, tema, limite, aoFalhar) {
    box.setAttribute("aria-busy", "true");
    return fetch("/api/noticias?tema=" + encodeURIComponent(tema) + "&limite=" + (limite || 12))
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(function (j) {
        box.textContent = "";
        if (!j.itens || !j.itens.length) { throw new Error("vazio"); }
        j.itens.slice(0, limite || 12).forEach(function (it) { box.append(cartaoNoticia(it)); });
        box.removeAttribute("aria-busy");
        return j;
      })
      .catch(function (e) { box.removeAttribute("aria-busy"); if (aoFalhar) aoFalhar(e); return null; });
  }

  /* Linha de jogo reutilizada em calendário, brasil e home */
  function nomeTime(m, i, R) {
    var t = R.teamsOf(m.n)[i];
    return t ? C.label(t) : R.teamLabel(m.n, i);
  }
  function localJogo(m) { return C.ESTADIO[m.v] + ", " + C.CITY[m.v]; }
  function dataCurta(m) { return C.wday(m) + ", " + C.pad(m.da) + "/" + C.pad(m.mo); }

  function diasPara(ms) { return Math.ceil((ms - Date.now()) / 86400000); }

  window.PT = { $: $, $$: $$, el: el, norm: norm, plural: plural, fmtData: fmtData, tempoRelativo: tempoRelativo, resultados: resultados, cartaoNoticia: cartaoNoticia, carregarNoticias: carregarNoticias, nomeTime: nomeTime, localJogo: localJogo, dataCurta: dataCurta, diasPara: diasPara, MESES: MESES };
})();

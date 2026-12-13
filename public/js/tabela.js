(function () {
  var C = COPA, P = PT, $ = P.$, el = P.el, G = C.G, GRP = C.GRP, SLOT = C.SLOT, ROUNDS = C.ROUNDS, M = C.M, BYN = C.BYN, pad = C.pad, nm = C.nm;
  function metaLine(m) { return "Jogo " + m.n + " · " + P.dataCurta(m) + " · " + C.hora(m) + " · " + C.VENUES[m.v].popular + ", " + C.CITY[m.v]; }

  var KEY = "desteSolo2027-simulador-v1", st = { sc: {}, pen: {} };
  try { var o = JSON.parse(localStorage.getItem("copa2027-tabela-v1") || "null"); if (o && o.sc) st = { sc: o.sc, pen: o.pen || {} }; } catch (e) {}
  try { var s = JSON.parse(localStorage.getItem(KEY) || "null"); if (s && s.sc) st = { sc: s.sc, pen: s.pen || {} }; } catch (e) {}
  function save() { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} }
  function val(store, n, i) { var a = st[store][n]; return a && a[i] != null ? a[i] : null; }
  function played(n) { return val("sc", n, 0) != null && val("sc", n, 1) != null; }
  function standings(g) {
    var rows = {};
    G[g].forEach(function (t) { rows[t] = { t: t, p: 0, j: 0, v: 0, e: 0, d: 0, gp: 0, gc: 0 }; });
    M.forEach(function (m) {
      if (m.n > 48 || GRP[m.a] !== g || !played(m.n)) return;
      var a = val("sc", m.n, 0), b = val("sc", m.n, 1), ra = rows[m.a], rb = rows[m.b];
      ra.j++; rb.j++; ra.gp += a; ra.gc += b; rb.gp += b; rb.gc += a;
      if (a > b) { ra.v++; ra.p += 3; rb.d++; } else if (b > a) { rb.v++; rb.p += 3; ra.d++; } else { ra.e++; rb.e++; ra.p++; rb.p++; }
    });
    return Object.keys(rows).map(function (k) { return rows[k]; }).sort(function (x, y) {
      return (y.p - x.p) || ((y.gp - y.gc) - (x.gp - x.gc)) || (y.gp - x.gp) || nm(x.t).localeCompare(nm(y.t), "pt-BR");
    });
  }
  function complete(g) { return M.every(function (m) { return m.n > 48 || GRP[m.a] !== g || played(m.n); }); }
  function teamsOf(n) { return n <= 48 ? [BYN[n].a, BYN[n].b] : [resolve(SLOT[n][0]), resolve(SLOT[n][1])]; }
  function winIdx(n) {
    var t = teamsOf(n);
    if (!t[0] || !t[1] || !played(n)) return null;
    var a = val("sc", n, 0), b = val("sc", n, 1);
    if (a > b) return 0; if (b > a) return 1;
    var pa = val("pen", n, 0), pb = val("pen", n, 1);
    if (pa == null || pb == null || pa === pb) return null;
    return pa > pb ? 0 : 1;
  }
  function resolve(s) {
    var m = /^([12])([A-H])$/.exec(s);
    if (m) return complete(m[2]) ? standings(m[2])[+m[1] - 1].t : null;
    m = /^([WL])(\d+)$/.exec(s);
    if (m) { var n = +m[2], w = winIdx(n); if (w == null) return null; var t = teamsOf(n); return m[1] === "W" ? t[w] : t[1 - w]; }
    return null;
  }

  var curG = "A";
  function onScore(store, n, i, e) {
    var v = e.target.value.trim(), x = v === "" ? null : Math.max(0, Math.min(99, parseInt(v, 10)));
    if (x !== null && isNaN(x)) x = null;
    if (!st[store][n]) st[store][n] = [null, null];
    st[store][n][i] = x; save();
    if (n <= 48) { updateStand(); updateChips(); }
    refreshKO();
  }
  function inp(store, n, i, cls, label) {
    var e = el("input", cls);
    e.type = "number"; e.inputMode = "numeric"; e.min = "0"; e.max = "99"; e.step = "1"; e.id = store + n + "-" + i;
    e.setAttribute("aria-label", label);
    var v = val(store, n, i); if (v != null) e.value = v;
    e.addEventListener("input", function (ev) { onScore(store, n, i, ev); });
    return e;
  }
  function buildChips() {
    var box = $("#gchips");
    Object.keys(G).forEach(function (g) {
      var b = el("button", "x-gchip", g); b.type = "button"; b.dataset.g = g; b.setAttribute("aria-label", "Grupo " + g);
      b.addEventListener("click", function () { curG = g; showGroup(); }); box.append(b);
    });
  }
  function updateChips() {
    P.$$(".x-gchip").forEach(function (b) {
      var g = b.dataset.g; b.classList.toggle("on", g === curG); b.classList.toggle("done", complete(g)); b.setAttribute("aria-pressed", String(g === curG));
    });
  }
  function showGroup() {
    $("#gtitle").textContent = "Grupo " + curG;
    var box = $("#mlist"); box.textContent = "";
    M.filter(function (m) { return m.n <= 48 && GRP[m.a] === curG; }).sort(function (x, y) { return x.key - y.key; }).forEach(function (m) {
      var c = el("div", "x-match"), row = el("div", "x-mrow");
      row.append(el("span", "x-tn a" + (m.a === "BRA" ? " br" : ""), C.label(m.a)), inp("sc", m.n, 0, "x-sc", "Gols de " + C.label(m.a)), el("span", "x-x", "×"), inp("sc", m.n, 1, "x-sc", "Gols de " + C.label(m.b)), el("span", "x-tn b" + (m.b === "BRA" ? " br" : ""), C.label(m.b)));
      c.append(el("div", "x-meta", metaLine(m)), row); box.append(c);
    });
    updateStand(); updateChips();
  }
  function updateStand() {
    var tb = $("#stand"); tb.textContent = "";
    standings(curG).forEach(function (r, i) {
      var tr = el("tr", (i < 2 ? "q" : "") + (r.t === "BRA" ? " mine" : "")), sg = r.gp - r.gc;
      [i + 1, C.label(r.t), r.p, r.j, r.v, r.e, r.d, r.gp, r.gc, (sg > 0 ? "+" : "") + sg].forEach(function (c, k) { tr.append(el("td", k === 2 ? "pts" : "", c)); });
      tb.append(tr);
    });
  }
  function buildKO() {
    var box = $("#ko");
    ROUNDS.forEach(function (r) {
      var sec = el("div", "x-round"); sec.append(el("h3", "x-h3", r[0]), el("p", "x-note", r[1]));
      sec.lastChild.style.margin = "0 0 10px";
      var grid = el("div", "x-kgrid");
      for (var n = r[2]; n <= r[3]; n++) (function (n) {
        var m = BYN[n], c = el("div", "x-box x-ko"); c.append(el("div", "x-meta", metaLine(m)));
        [0, 1].forEach(function (i) {
          var row = el("div", "x-kt"); row.id = "kt" + n + "-" + i;
          var name = el("span", "x-kname ph"); name.id = "kn" + n + "-" + i;
          var pen = inp("pen", n, i, "x-sc x-pen", "Pênaltis"); pen.placeholder = "pên";
          var sc = inp("sc", n, i, "x-sc", "Gols"); sc.disabled = true;
          row.append(name, pen, sc); c.append(row);
        });
        grid.append(c);
      })(n);
      sec.append(grid); box.append(sec);
    });
  }
  function refreshKO() {
    for (var n = 49; n <= 64; n++) {
      var t = teamsOf(n), ready = !!(t[0] && t[1]), tie = ready && played(n) && val("sc", n, 0) === val("sc", n, 1), w = winIdx(n);
      for (var i = 0; i < 2; i++) {
        var ne = $("#kn" + n + "-" + i);
        ne.textContent = t[i] ? C.label(t[i]) : C.slotLabel(SLOT[n][i]);
        ne.classList.toggle("ph", !t[i]); ne.classList.toggle("br", t[i] === "BRA");
        $("#sc" + n + "-" + i).disabled = !ready;
        $("#pen" + n + "-" + i).classList.toggle("show", tie);
        $("#kt" + n + "-" + i).classList.toggle("win", w === i);
      }
    }
    var f = winIdx(64), ch = $("#champ");
    if (f != null) { ch.hidden = false; ch.textContent = "Campeã da Copa 2027: " + C.label(teamsOf(64)[f]); } else ch.hidden = true;
  }

  var filt = "all";
  function buildJogos() {
    var box = $("#jlist"); box.textContent = "";
    var last = "", card = null;
    M.slice().sort(function (x, y) { return x.key - y.key || x.n - y.n; }).forEach(function (m) {
      var t = m.n <= 48 ? [m.a, m.b] : teamsOf(m.n);
      if (filt === "br" && t[0] !== "BRA" && t[1] !== "BRA") return;
      var d = C.wday(m, true) + ", " + m.da + " de " + C.MON[m.mo - 1];
      if (d !== last) { box.append(el("h3", "x-day", d)); card = el("div", "x-list"); box.append(card); last = d; }
      var row = el("div", "x-row"), l0 = t[0] ? C.label(t[0]) : C.slotLabel(SLOT[m.n][0]), l1 = t[1] ? C.label(t[1]) : C.slotLabel(SLOT[m.n][1]);
      var vs = el("div", "x-vs" + (t[0] === "BRA" || t[1] === "BRA" ? " x-br" : "")); vs.append(document.createTextNode(l0), el("span", null, "×"), document.createTextNode(l1), el("span", "x-sub", "Jogo " + m.n + " · " + C.fase(m.n)));
      var loc = el("div", "x-loc"); loc.append(el("b", null, C.VENUES[m.v].popular), document.createElement("br"), document.createTextNode(C.CITY[m.v]));
      row.append(el("div", "x-hora", C.hora(m)), vs, loc, el("div", "x-res", played(m.n) ? val("sc", m.n, 0) + " × " + val("sc", m.n, 1) : ""));
      card.append(row);
    });
    if (!box.children.length) box.append(el("p", "x-note", "Nenhum jogo do Brasil definido ainda. Preencha os grupos para ver os próximos."));
  }

  var TABS = ["grupos", "mata-mata", "jogos"];
  function setTab(t) {
    TABS.forEach(function (k) { $("#v-" + k).hidden = k !== t; $("#tab-" + k).setAttribute("aria-selected", String(k === t)); });
    if (t === "jogos") buildJogos();
  }
  function route() { var h = (location.hash || "").slice(1); setTab(TABS.indexOf(h) >= 0 ? h : "grupos"); }
  P.$$(".x-tab").forEach(function (b) { b.addEventListener("click", function () { setTab(b.dataset.t); try { history.replaceState(null, "", "#" + b.dataset.t); } catch (e) {} }); });
  P.$$("#fil button").forEach(function (b) {
    b.addEventListener("click", function () { filt = b.dataset.f; P.$$("#fil button").forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); }); buildJogos(); });
  });
  var rb = $("#reset"), armT = null;
  rb.addEventListener("click", function () {
    if (!rb.classList.contains("arm")) {
      rb.classList.add("arm"); rb.textContent = "Toque de novo para apagar tudo";
      armT = setTimeout(function () { rb.classList.remove("arm"); rb.textContent = "Limpar todos os placares"; }, 4000); return;
    }
    clearTimeout(armT); rb.classList.remove("arm"); rb.textContent = "Limpar todos os placares";
    st = { sc: {}, pen: {} }; save();
    P.$$("input.x-sc").forEach(function (i) { i.value = ""; });
    showGroup(); refreshKO(); if (!$("#v-jogos").hidden) buildJogos();
  });
  buildChips(); buildKO(); showGroup(); refreshKO(); route();
  window.addEventListener("hashchange", route);
})();

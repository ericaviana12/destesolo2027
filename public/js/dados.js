/* Dados da Copa do Mundo Feminina 2027, usados por todas as páginas do site.
   Quando as vagas AUT/SLV, HAI/GHA e VEN/RSA forem definidas, é só trocar aqui:
   1) em NAME, acrescente o código novo (ex.: HAI: "Haiti");
   2) em G, troque o código no grupo (ex.: "HAI/GHA" por "HAI");
   3) em RAW, troque o código nos jogos (ex.: "HAI/GHA" por "HAI").
   Todas as páginas se atualizam juntas. */
(function () {
  var RAW = [
    "1 RIO 6-24 16:00 BRA NZL", "2 SAL 6-25 20:00 PRK AUT/SLV", "3 BSB 6-25 13:00 COL DEN", "4 SPA 6-25 16:00 ENG MAR",
    "5 BH 6-26 15:00 ESP AUS", "6 POA 6-26 18:00 MWI ARG", "7 FOR 6-26 12:30 ITA VEN/RSA", "8 RIO 6-26 21:00 CAN CHN",
    "9 REC 6-27 12:30 GER HAI/GHA", "10 BSB 6-27 21:00 KOR NOR", "11 SAL 6-27 15:30 FRA ISL", "12 SPA 6-27 18:00 CMR JAM",
    "13 FOR 6-28 15:00 NED ALG", "14 BH 6-28 18:00 JPN MEX", "15 POA 6-28 21:00 USA PHI", "16 SAL 6-29 16:00 IRL SWE",
    "17 REC 6-29 13:00 AUT/SLV NZL", "18 SPA 6-29 20:00 BRA PRK", "19 BH 6-30 18:00 ENG COL", "20 POA 6-30 15:00 DEN MAR",
    "21 RIO 6-30 21:00 ARG AUS", "22 BSB 7-1 14:00 ESP MWI", "23 REC 7-1 20:00 VEN/RSA CHN", "24 SPA 7-1 17:00 CAN ITA",
    "25 FOR 7-2 16:00 GER KOR", "26 SAL 7-2 19:00 NOR HAI/GHA", "27 BH 7-2 13:00 JAM ISL", "28 POA 7-3 16:00 FRA CMR",
    "29 REC 7-3 13:00 ALG MEX", "30 RIO 7-3 20:00 JPN NED", "31 FOR 7-4 13:00 SWE PHI", "32 SPA 7-4 16:00 USA IRL",
    "33 SAL 7-4 19:00 NZL PRK", "34 BSB 7-4 19:00 AUT/SLV BRA", "35 REC 7-5 16:00 MAR COL", "36 RIO 7-5 16:00 DEN ENG",
    "37 BH 7-5 19:00 ARG ESP", "38 POA 7-5 19:00 AUS MWI", "39 FOR 7-6 20:00 VEN/RSA CAN", "40 BSB 7-6 20:00 CHN ITA",
    "41 REC 7-7 14:00 HAI/GHA KOR", "42 BH 7-7 14:00 NOR GER", "43 SAL 7-7 17:00 ISL CMR", "44 RIO 7-7 17:00 JAM FRA",
    "45 FOR 7-8 16:00 MEX NED", "46 SPA 7-8 16:00 ALG JPN", "47 BSB 7-8 21:00 SWE USA", "48 POA 7-8 21:00 PHI IRL",
    "49 FOR 7-10 20:00", "50 REC 7-10 16:00", "51 BH 7-11 13:00", "52 SPA 7-11 17:00", "53 POA 7-12 16:00", "54 SAL 7-12 20:00",
    "55 FOR 7-13 14:00", "56 BSB 7-13 18:00", "57 BH 7-16 20:00", "58 RIO 7-16 16:00", "59 FOR 7-17 17:00", "60 SPA 7-17 13:00",
    "61 SPA 7-20 16:00", "62 RIO 7-21 16:00", "63 SPA 7-24 16:00", "64 RIO 7-25 16:00"
  ];
  var CITY = { RIO: "Rio de Janeiro", SPA: "São Paulo", BH: "Belo Horizonte", BSB: "Brasília", FOR: "Fortaleza", POA: "Porto Alegre", REC: "Recife", SAL: "Salvador" };
  var ESTADIO = { RIO: "Estádio do Maracanã", SPA: "Arena Itaquera", BH: "Estádio Mineirão", BSB: "Estádio Nacional", FOR: "Arena Castelão", POA: "Estádio Beira-Rio", REC: "Arena de Pernambuco", SAL: "Arena Fonte Nova" };
  var NAME = { BRA: "Brasil", NZL: "Nova Zelândia", PRK: "RPD da Coreia", ENG: "Inglaterra", MAR: "Marrocos", COL: "Colômbia", DEN: "Dinamarca", ESP: "Espanha", AUS: "Austrália", MWI: "Malaui", ARG: "Argentina", CAN: "Canadá", CHN: "China", ITA: "Itália", GER: "Alemanha", KOR: "Coreia do Sul", NOR: "Noruega", FRA: "França", ISL: "Islândia", CMR: "Camarões", JAM: "Jamaica", JPN: "Japão", MEX: "México", NED: "Países Baixos", ALG: "Argélia", USA: "Estados Unidos", PHI: "Filipinas", IRL: "Irlanda", SWE: "Suécia" };
  var G = { A: ["BRA", "NZL", "PRK", "AUT/SLV"], B: ["ENG", "MAR", "COL", "DEN"], C: ["ESP", "AUS", "MWI", "ARG"], D: ["CAN", "CHN", "ITA", "VEN/RSA"], E: ["GER", "HAI/GHA", "KOR", "NOR"], F: ["FRA", "ISL", "CMR", "JAM"], G: ["JPN", "MEX", "NED", "ALG"], H: ["USA", "PHI", "IRL", "SWE"] };
  var SLOT = { 49: ["1A", "2B"], 50: ["1C", "2D"], 51: ["1B", "2A"], 52: ["1D", "2C"], 53: ["1E", "2F"], 54: ["1G", "2H"], 55: ["1F", "2E"], 56: ["1H", "2G"], 57: ["W49", "W50"], 58: ["W53", "W54"], 59: ["W51", "W52"], 60: ["W55", "W56"], 61: ["W57", "W58"], 62: ["W59", "W60"], 63: ["L61", "L62"], 64: ["W61", "W62"] };
  var ROUNDS = [["Oitavas de final", "10 a 13 de julho", 49, 56], ["Quartas de final", "16 e 17 de julho", 57, 60], ["Semifinais", "20 e 21 de julho", 61, 62], ["Disputa do bronze", "24 de julho", 63, 63], ["Final", "25 de julho", 64, 64]];
  var GCOL = { A: "#F2C75C", B: "#A8CF6B", C: "#5FB187", D: "#6DB6E6", E: "#EE8C65", F: "#EE8DB0", G: "#7C97DB", H: "#A68CD0" };
  var WD = ["dom", "seg", "ter", "qua", "qui", "sex", "sáb"];
  var WDL = ["domingo", "segunda", "terça", "quarta", "quinta", "sexta", "sábado"];
  var MON = ["jan", "fev", "mar", "abr", "mai", "jun", "jul"];

  var GRP = {};
  Object.keys(G).forEach(function (g) { G[g].forEach(function (t) { GRP[t] = g; }); });

  var M = RAW.map(function (l) {
    var p = l.split(" "), md = p[2].split("-"), hm = p[3].split(":");
    var m = { n: +p[0], v: p[1], mo: +md[0], da: +md[1], hh: +hm[0], mm: +hm[1], a: p[4] || null, b: p[5] || null };
    m.ko = Date.UTC(2027, m.mo - 1, m.da, m.hh + 3, m.mm);   /* horário de Brasília = UTC-3 */
    m.key = m.mo * 10000 + m.da * 100 + m.hh + m.mm / 100;
    m.iso = "2027-" + String(m.mo).padStart(2, "0") + "-" + String(m.da).padStart(2, "0");
    return m;
  });
  var BYN = {}; M.forEach(function (m) { BYN[m.n] = m; });

  function pad(n) { return String(n).padStart(2, "0"); }
  function nm(c) { return NAME[c] || c; }
  function label(c) { return NAME[c] || (c + " (a definir)"); }
  function isTbd(c) { return !NAME[c]; }
  function hora(m) { return m.hh + "h" + (m.mm === 0 ? "" : pad(m.mm)); }
  function wday(m, long) { return (long ? WDL : WD)[new Date(Date.UTC(2027, m.mo - 1, m.da)).getUTCDay()]; }
  function hasScore(a) { return !!a && a[0] != null && a[1] != null; }
  function fase(n) {
    if (n <= 48) return "Grupo " + GRP[BYN[n].a];
    if (n <= 56) return "Oitavas de final";
    if (n <= 60) return "Quartas de final";
    if (n <= 62) return "Semifinal";
    return n === 63 ? "Disputa do bronze" : "Final";
  }
  function slotLabel(s) {
    var m = /^([12])([A-H])$/.exec(s);
    if (m) return m[1] + "º do Grupo " + m[2];
    m = /^([WL])(\d+)$/.exec(s);
    return (m[1] === "W" ? "Vencedor do jogo " : "Perdedor do jogo ") + m[2];
  }

  /* scores[n] = [golsA, golsB, pênaltisA, pênaltisB] */
  function resolver(scores) {
    scores = scores || {};
    function standings(g) {
      var rows = {};
      G[g].forEach(function (t) { rows[t] = { t: t, p: 0, j: 0, v: 0, e: 0, d: 0, gp: 0, gc: 0 }; });
      M.forEach(function (m) {
        if (m.n > 48 || GRP[m.a] !== g || !hasScore(scores[m.n])) return;
        var a = scores[m.n][0], b = scores[m.n][1], ra = rows[m.a], rb = rows[m.b];
        ra.j++; rb.j++; ra.gp += a; ra.gc += b; rb.gp += b; rb.gc += a;
        if (a > b) { ra.v++; ra.p += 3; rb.d++; } else if (b > a) { rb.v++; rb.p += 3; ra.d++; } else { ra.e++; rb.e++; ra.p++; rb.p++; }
      });
      return Object.keys(rows).map(function (k) { return rows[k]; }).sort(function (x, y) {
        return (y.p - x.p) || ((y.gp - y.gc) - (x.gp - x.gc)) || (y.gp - x.gp) || nm(x.t).localeCompare(nm(y.t), "pt-BR");
      });
    }
    function groupDone(g) { return M.every(function (m) { return m.n > 48 || GRP[m.a] !== g || hasScore(scores[m.n]); }); }
    function resolve(s) {
      var m = /^([12])([A-H])$/.exec(s);
      if (m) return groupDone(m[2]) ? standings(m[2])[+m[1] - 1].t : null;
      m = /^([WL])(\d+)$/.exec(s);
      if (m) {
        var n = +m[2], w = winIdx(n);
        if (w == null) return null;
        var t = teamsOf(n);
        return m[1] === "W" ? t[w] : t[1 - w];
      }
      return null;
    }
    function teamsOf(n) { return n <= 48 ? [BYN[n].a, BYN[n].b] : [resolve(SLOT[n][0]), resolve(SLOT[n][1])]; }
    function winIdx(n) {
      var t = teamsOf(n), r = scores[n];
      if (!t[0] || !t[1] || !hasScore(r)) return null;
      if (r[0] > r[1]) return 0;
      if (r[1] > r[0]) return 1;
      if (r[2] == null || r[3] == null || r[2] === r[3]) return null;
      return r[2] > r[3] ? 0 : 1;
    }
    function champion() { var w = winIdx(64); return w == null ? null : teamsOf(64)[w]; }
    function teamLabel(n, i) { var t = teamsOf(n)[i]; return t ? label(t) : slotLabel(SLOT[n][i]); }
    return { standings: standings, groupDone: groupDone, teamsOf: teamsOf, winIdx: winIdx, champion: champion, teamLabel: teamLabel };
  }

  /* data de hoje em Brasília, no formato AAAA-MM-DD */
  function hojeSP() {
    try { return new Intl.DateTimeFormat("en-CA", { timeZone: "America/Sao_Paulo", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date()); }
    catch (e) { var d = new Date(Date.now() - 3 * 3600 * 1000); return d.getUTCFullYear() + "-" + pad(d.getUTCMonth() + 1) + "-" + pad(d.getUTCDate()); }
  }

  /* resultados oficiais lançados pela organizadora (dados/resultados.json); vazio se não existir */
  function carregarResultados() {
    return fetch("/dados/resultados.json", { cache: "no-store" }).then(function (r) { return r.ok ? r.json() : {}; })
      .then(function (j) { return (j && j.jogos) || {}; }).catch(function () { return {}; });
  }

  window.COPA = {
    SITE: "Deste Solo 2027",
    LINKS: {
      agenda: "https://calendar.google.com/calendar/u/0?cid=NDNkOGU4NDRiODI4MDUwMzJlMjg4MmUzYWNhNDI1ZDE5YjM0MzhlZDFhODY5OGE2Mzc5ZTBlYzdhYTE2NDYxOUBncm91cC5jYWxlbmRhci5nb29nbGUuY29t"
    },
    RAW: RAW, CITY: CITY, ESTADIO: ESTADIO, NAME: NAME, G: G, GRP: GRP, GCOL: GCOL, SLOT: SLOT, ROUNDS: ROUNDS, WD: WD, WDL: WDL, MON: MON,
    M: M, BYN: BYN,
    pad: pad, nm: nm, label: label, isTbd: isTbd, hora: hora, wday: wday, hasScore: hasScore, fase: fase, slotLabel: slotLabel,
    resolver: resolver, hojeSP: hojeSP, carregarResultados: carregarResultados,
    ABERTURA: M[0].ko, FINAL: BYN[64].ko
  };
})();

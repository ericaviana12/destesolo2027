/* Conteúdo editorial do portal: fichas das seleções, estádios e história das Copas.
   Participações e campanhas valem até a Copa de 2023. Fontes e data de consulta em /fontes.html.
   Para atualizar uma ficha, edite o objeto da seleção ou do estádio abaixo. */
(function () {
  var CONF = { UEFA: "UEFA (Europa)", CAF: "CAF (África)", AFC: "AFC (Ásia)", CONCACAF: "Concacaf (América do Norte, Central e Caribe)", CONMEBOL: "Conmebol (América do Sul)", OFC: "OFC (Oceania)" };

  /* ap = participações em Copas até 2023 · best = melhor campanha · t = títulos · est = estreia em 2027 */
  var TEAMS = {
    BRA: { conf: "CONMEBOL", ap: 9, best: "Vice-campeã (2007)", t: 0, nota: "Anfitriã. Esteve em todas as 9 edições." },
    NZL: { conf: "OFC", ap: 6, best: "Fase de grupos", t: 0 },
    PRK: { conf: "AFC", ap: 4, best: "Quartas de final", t: 0 },
    ENG: { conf: "UEFA", ap: 6, best: "Vice-campeã (2023)", t: 0 },
    MAR: { conf: "CAF", ap: 1, best: "Oitavas de final (2023)", t: 0 },
    COL: { conf: "CONMEBOL", ap: 3, best: "Quartas de final (2023)", t: 0 },
    DEN: { conf: "UEFA", ap: 5, best: "Quartas de final", t: 0 },
    ESP: { conf: "UEFA", ap: 3, best: "Campeã (2023)", t: 1 },
    AUS: { conf: "AFC", ap: 8, best: "4º lugar (2023)", t: 0 },
    MWI: { conf: "CAF", ap: 0, best: "Estreante em 2027", t: 0, est: true },
    ARG: { conf: "CONMEBOL", ap: 4, best: "Fase de grupos", t: 0 },
    CAN: { conf: "CONCACAF", ap: 8, best: "4º lugar (2003)", t: 0 },
    CHN: { conf: "AFC", ap: 8, best: "Vice-campeã (1999)", t: 0 },
    ITA: { conf: "UEFA", ap: 4, best: "Quartas de final", t: 0 },
    GER: { conf: "UEFA", ap: 9, best: "Bicampeã (2003 e 2007)", t: 2 },
    KOR: { conf: "AFC", ap: 4, best: "Oitavas de final", t: 0 },
    NOR: { conf: "UEFA", ap: 9, best: "Campeã (1995)", t: 1 },
    FRA: { conf: "UEFA", ap: 5, best: "4º lugar (2011)", t: 0 },
    ISL: { conf: "UEFA", ap: 0, best: "Estreante em 2027", t: 0, est: true },
    CMR: { conf: "CAF", ap: 2, best: "Oitavas de final", t: 0 },
    JAM: { conf: "CONCACAF", ap: 2, best: "Oitavas de final (2023)", t: 0 },
    JPN: { conf: "AFC", ap: 9, best: "Campeã (2011)", t: 1 },
    MEX: { conf: "CONCACAF", ap: 3, best: "Fase de grupos", t: 0 },
    NED: { conf: "UEFA", ap: 3, best: "Vice-campeã (2019)", t: 0 },
    ALG: { conf: "CAF", ap: 0, best: "Estreante em 2027", t: 0, est: true },
    USA: { conf: "CONCACAF", ap: 9, best: "Tetracampeã (1991, 1999, 2015 e 2019)", t: 4 },
    PHI: { conf: "AFC", ap: 1, best: "Fase de grupos (2023)", t: 0 },
    IRL: { conf: "UEFA", ap: 1, best: "Fase de grupos (2023)", t: 0 },
    SWE: { conf: "UEFA", ap: 9, best: "Vice-campeã (2003)", t: 0 }
  };

  /* Fichas dos oito estádios. Capacidades são referências de reportagens e podem mudar para o torneio. */
  var VENUES = {
    RIO: { id: "maracana", popular: "Maracanã", oficial: "Estádio do Maracanã", cap: "Até 79 mil lugares", uf: "RJ",
      txt: "Sedia a final da Copa Feminina e a estreia do Brasil. O Maracanã também recebeu a final da Copa do Mundo masculina de 2014.", ref: "Reportagem do Lance" },
    SPA: { id: "neo-quimica-arena", popular: "Neo Química Arena", oficial: "Arena Itaquera (nome usado pela FIFA)", cap: "Cerca de 42 mil lugares", uf: "SP",
      txt: "Estádio de gramado natural, acostumado a grandes eventos. Recebeu amistosos da seleção feminina contra o Japão.", ref: "Reportagem do Lance" },
    BH: { id: "mineirao", popular: "Mineirão", oficial: "Estádio Mineirão", cap: "Cerca de 62 mil lugares hoje; pode diminuir para o torneio", uf: "MG",
      txt: "Recebe Cruzeiro, América e Atlético. As adaptações para a Copa usam a estrutura existente, sem mudanças estruturais, e parte delas fica como legado.", ref: "Reportagem do Lance" },
    BSB: { id: "mane-garrincha", popular: "Mané Garrincha", oficial: "Estádio Nacional", cap: "Capacidade a confirmar", uf: "DF",
      txt: "Teve o gramado trocado por completo em setembro de 2024 e é o estádio menos usado entre as oito sedes. Teve uma das melhores notas na vistoria da FIFA.", ref: "Reportagem do Lance" },
    FOR: { id: "castelao", popular: "Castelão", oficial: "Arena Castelão", cap: "Capacidade a confirmar", uf: "CE",
      txt: "Casa de Ceará e Fortaleza, com shows e eventos o ano todo. A FIFA elogiou a estrutura e o entorno. O gramado passou por revitalização entre o fim de 2024 e o início de 2025.", ref: "Reportagem do Lance" },
    POA: { id: "beira-rio", popular: "Beira-Rio", oficial: "Estádio Beira-Rio", cap: "Capacidade a confirmar", uf: "RS",
      txt: "Teve o gramado trocado em 2024, depois das enchentes no Rio Grande do Sul, e foi bem avaliado nas vistorias.", ref: "Reportagem do Lance" },
    REC: { id: "arena-pernambuco", popular: "Arena Pernambuco", oficial: "Arena de Pernambuco", cap: "Cerca de 46 mil lugares", uf: "PE",
      txt: "A FIFA destacou o aproveitamento da estrutura existente. Passou por limpeza da fachada e melhorias na iluminação.", ref: "Reportagem do Lance" },
    SAL: { id: "fonte-nova", popular: "Fonte Nova", oficial: "Arena Fonte Nova", cap: "Cerca de 64 mil lugares hoje; será reduzida", uf: "BA",
      txt: "Maior estádio da Bahia. A capacidade diminui com a recolocação de cadeiras do setor norte. Iluminação e gramado passam por ajustes.", ref: "Reportagem do Lance" }
  };

  /* Copas anteriores. Fonte dos placares e das artilheiras: listas da FIFA reproduzidas pela Wikipédia. */
  var EDICOES = [
    { ano: 1991, sede: "China", campea: "Estados Unidos", vice: "Noruega", placar: "2 × 1", times: 12, gols: 99, art: "Michelle Akers (EUA), 10 gols", final: "Cantão" },
    { ano: 1995, sede: "Suécia", campea: "Noruega", vice: "Alemanha", placar: "2 × 0", times: 12, gols: 99, art: "Ann-Kristin Aarønes (NOR), 6 gols", final: "Estocolmo" },
    { ano: 1999, sede: "Estados Unidos", campea: "Estados Unidos", vice: "China", placar: "0 × 0 (5 × 4 nos pênaltis)", times: 16, gols: 123, art: "Sissi (BRA) e Sun Wen (CHN), 7 gols cada", final: "Pasadena", pub: "90.185" },
    { ano: 2003, sede: "Estados Unidos", campea: "Alemanha", vice: "Suécia", placar: "2 × 1 (gol de ouro)", times: 16, gols: 107, art: "Birgit Prinz (ALE), 7 gols", final: "Carson", nota: "A China era a sede prevista, mas o torneio foi levado para os Estados Unidos." },
    { ano: 2007, sede: "China", campea: "Alemanha", vice: "Brasil", placar: "2 × 0", times: 16, gols: 111, art: "Marta (BRA), 7 gols", final: "Xangai", br: true },
    { ano: 2011, sede: "Alemanha", campea: "Japão", vice: "Estados Unidos", placar: "2 × 2 (3 × 1 nos pênaltis)", times: 16, gols: 86, art: "Homare Sawa (JPN), 5 gols", final: "Frankfurt" },
    { ano: 2015, sede: "Canadá", campea: "Estados Unidos", vice: "Japão", placar: "5 × 2", times: 24, gols: 146, art: "Célia Šašić (ALE) e Carli Lloyd (EUA), 6 gols cada", final: "Vancouver", pub: "53.341" },
    { ano: 2019, sede: "França", campea: "Estados Unidos", vice: "Países Baixos", placar: "2 × 0", times: 24, gols: 146, art: "Megan Rapinoe, Alex Morgan (EUA) e Ellen White (ING), 6 gols cada", final: "Lyon", pub: "57.900" },
    { ano: 2023, sede: "Austrália e Nova Zelândia", campea: "Espanha", vice: "Inglaterra", placar: "1 × 0", times: 32, gols: 164, art: "Hinata Miyazawa (JPN), 5 gols", final: "Sydney", pub: "75.784", nota: "Primeira Copa com duas sedes e a primeira com 32 seleções." }
  ];
  /* públicos das finais: 1991 63.000 · 1995 17.158 · 1999 90.185 · 2003 26.137 · 2007 31.000 · 2011 48.817 · 2015 53.341 · 2019 57.900 · 2023 75.784 */
  var PUBLICO_FINAL = [63000, 17158, 90185, 26137, 31000, 48817, 53341, 57900, 75784];

  window.COPA.CONF = CONF;
  window.COPA.TEAMS = TEAMS;
  window.COPA.VENUES = VENUES;
  window.COPA.EDICOES = EDICOES;
  window.COPA.PUBLICO_FINAL = PUBLICO_FINAL;
})();

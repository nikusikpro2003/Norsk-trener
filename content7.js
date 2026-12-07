/* Norsk Trener — задания «Собери предложение» (Ordstilling, раздел Setninger; SPEC-5 §4.3).
 * tokens — слова и неделимые группы в нижнем регистре (кроме имён собственных), без знаков препинания.
 * accepted — ВСЕ грамматически верные порядки из этих токенов. Bokmål и Nynorsk написаны вручную,
 * Strilamål выводится из нюнорска (aInf: инфинитив на -a после модальных, me вместо vi), verified:false. */
(function (root) {
  var C3 = root.NT_CONTENT3, D = root.NT_STRIL;
  var out = [];
  /* WO(уровень, номер, перевод, пояснение, [токены nb], [ответы nb], [токены nn], [ответы nn]) */
  function WO(level, n, ru, expl, tb, ab, tn, an) {
    var id = "wo-" + level.toLowerCase() + "-" + n;
    out.push({ id: id, level: level, variant: "bokmal", tokens: tb, accepted: ab, translationRu: ru, explanationRu: expl });
    out.push({ id: id, level: level, variant: "nynorsk", tokens: tn, accepted: an, translationRu: ru, explanationRu: expl });
  }
  var V2 = "V2: глагол всегда на втором месте. Если предложение начинается не с подлежащего, подлежащее встаёт после глагола.";
  var SUB = "В придаточном предложении порядок прямой: подлежащее — глагол. Если придаточное стоит первым, в главном предложении глагол идёт сразу после него.";

  /* ===== A1 ===== */
  WO("A1", 1, "Я живу в Осло.", "Обычный порядок: подлежащее — глагол — остальное. Можно начать с места, тогда работает V2.",
    ["jeg", "bor", "i Oslo"], ["Jeg bor i Oslo.", "I Oslo bor jeg."],
    ["eg", "bur", "i Oslo"], ["Eg bur i Oslo.", "I Oslo bur eg."]);
  WO("A1", 2, "Сегодня я работаю дома.", V2 + " I dag jobber jeg …",
    ["i dag", "jobber", "jeg", "hjemme"], ["I dag jobber jeg hjemme.", "Jeg jobber hjemme i dag.", "Hjemme jobber jeg i dag."],
    ["i dag", "jobbar", "eg", "heime"], ["I dag jobbar eg heime.", "Eg jobbar heime i dag.", "Heime jobbar eg i dag."]);
  WO("A1", 3, "Как тебя зовут?", "Вопрос с вопросительным словом: вопросительное слово — глагол — подлежащее.",
    ["hva", "heter", "du"], ["Hva heter du?"],
    ["kva", "heiter", "du"], ["Kva heiter du?"]);
  WO("A1", 4, "Ты говоришь по-норвежски? (вопрос)", "Вопрос без вопросительного слова: глагол на первом месте, потом подлежащее.",
    ["snakker", "du", "norsk"], ["Snakker du norsk?"],
    ["snakkar", "du", "norsk"], ["Snakkar du norsk?"]);
  WO("A1", 5, "Я не пью кофе.", "ikke стоит сразу после глагола в главном предложении.",
    ["jeg", "drikker", "ikke", "kaffe"], ["Jeg drikker ikke kaffe.", "Kaffe drikker jeg ikke."],
    ["eg", "drikk", "ikkje", "kaffi"], ["Eg drikk ikkje kaffi.", "Kaffi drikk eg ikkje."]);
  WO("A1", 6, "По утрам мы завтракаем.", V2,
    ["om morgenen", "spiser", "vi", "frokost"], ["Om morgenen spiser vi frokost.", "Vi spiser frokost om morgenen."],
    ["om morgonen", "et", "vi", "frukost"], ["Om morgonen et vi frukost.", "Vi et frukost om morgonen."]);

  /* ===== A2 ===== */
  WO("A2", 1, "Вчера мы ходили в кино.", V2,
    ["i går", "gikk", "vi", "på kino"], ["I går gikk vi på kino.", "Vi gikk på kino i går."],
    ["i går", "gjekk", "vi", "på kino"], ["I går gjekk vi på kino.", "Vi gjekk på kino i går."]);
  WO("A2", 2, "Он говорит, что устал.", "После at — придаточное: подлежащее — глагол.",
    ["han", "sier", "at", "han", "er", "trøtt"], ["Han sier at han er trøtt."],
    ["han", "seier", "at", "han", "er", "trøytt"], ["Han seier at han er trøytt."]);
  WO("A2", 3, "Я не знаю, где она живёт.", "Косвенный вопрос — это придаточное: после hvor подлежащее идёт перед глаголом (hvor hun bor, не hvor bor hun).",
    ["jeg", "vet", "ikke", "hvor", "hun", "bor"], ["Jeg vet ikke hvor hun bor."],
    ["eg", "veit", "ikkje", "kvar", "ho", "bur"], ["Eg veit ikkje kvar ho bur."]);
  WO("A2", 4, "Мы останемся дома, потому что идёт дождь.", SUB,
    ["vi", "blir", "hjemme", "fordi", "det", "regner"], ["Vi blir hjemme fordi det regner.", "Fordi det regner, blir vi hjemme."],
    ["vi", "blir", "heime", "fordi", "det", "regnar"], ["Vi blir heime fordi det regnar.", "Fordi det regnar, blir vi heime."]);
  WO("A2", 5, "Можешь мне помочь?", "Вопрос без вопросительного слова: модальный глагол первым, инфинитив после подлежащего.",
    ["kan", "du", "hjelpe", "meg"], ["Kan du hjelpe meg?"],
    ["kan", "du", "hjelpe", "meg"], ["Kan du hjelpe meg?"]);
  WO("A2", 6, "Когда я прихожу домой, я готовлю ужин.", SUB,
    ["når", "jeg", "kommer", "hjem", "lager", "jeg", "middag"], ["Når jeg kommer hjem, lager jeg middag.", "Jeg lager middag når jeg kommer hjem."],
    ["når", "eg", "kjem", "heim", "lagar", "eg", "middag"], ["Når eg kjem heim, lagar eg middag.", "Eg lagar middag når eg kjem heim."]);

  /* ===== B1 ===== */
  WO("B1", 1, "Он сказал, что у него нет времени.", "В придаточном ikke стоит перед глаголом: at han ikke hadde.",
    ["han", "sa", "at", "han", "ikke", "hadde", "tid"], ["Han sa at han ikke hadde tid."],
    ["han", "sa", "at", "han", "ikkje", "hadde", "tid"], ["Han sa at han ikkje hadde tid."]);
  WO("B1", 2, "Хотя было холодно, мы пошли гулять.", SUB,
    ["selv om", "det", "var", "kaldt", "gikk", "vi", "en tur"], ["Selv om det var kaldt, gikk vi en tur.", "Vi gikk en tur selv om det var kaldt."],
    ["sjølv om", "det", "var", "kaldt", "gjekk", "vi", "ein tur"], ["Sjølv om det var kaldt, gjekk vi ein tur.", "Vi gjekk ein tur sjølv om det var kaldt."]);
  WO("B1", 3, "Мне интересно, всегда ли она приходит так поздно.", "В придаточном alltid, ikke, aldri стоят перед глаголом: om hun alltid kommer.",
    ["jeg", "lurer på", "om", "hun", "alltid", "kommer", "så sent"], ["Jeg lurer på om hun alltid kommer så sent."],
    ["eg", "lurer på", "om", "ho", "alltid", "kjem", "så seint"], ["Eg lurer på om ho alltid kjem så seint."]);
  WO("B1", 4, "Книга, которую я читал, была интересной.", "Придаточное с som стоит сразу после слова, к которому относится.",
    ["boka", "som", "jeg", "leste", "var", "spennende"], ["Boka som jeg leste, var spennende."],
    ["boka", "som", "eg", "las", "var", "spennande"], ["Boka som eg las, var spennande."]);
  WO("B1", 5, "Поэтому нам нужно начать раньше.", "derfor в начале → V2 (Derfor må vi …). Внутри предложения derfor стоит после модального глагола.",
    ["derfor", "må", "vi", "begynne", "tidligere"], ["Derfor må vi begynne tidligere.", "Vi må derfor begynne tidligere."],
    ["difor", "må", "vi", "byrje", "tidlegare"], ["Difor må vi byrje tidlegare.", "Vi må difor byrje tidlegare."]);
  WO("B1", 6, "Если у тебя есть время, мы можем встретиться завтра.", SUB,
    ["hvis", "du", "har", "tid", "kan", "vi", "møtes", "i morgen"], ["Hvis du har tid, kan vi møtes i morgen.", "Vi kan møtes i morgen hvis du har tid.", "I morgen kan vi møtes hvis du har tid."],
    ["viss", "du", "har", "tid", "kan", "vi", "møtast", "i morgon"], ["Viss du har tid, kan vi møtast i morgon.", "Vi kan møtast i morgon viss du har tid.", "I morgon kan vi møtast viss du har tid."]);

  /* ===== B2 ===== */
  WO("B2", 1, "Важно, чтобы каждый мог высказать своё мнение.", "Формальное det как подлежащее + придаточное с at.",
    ["det", "er", "viktig", "at", "alle", "får", "si", "sin mening"], ["Det er viktig at alle får si sin mening."],
    ["det", "er", "viktig", "at", "alle", "får", "seie", "meininga si"], ["Det er viktig at alle får seie meininga si."]);
  WO("B2", 2, "Несмотря на дождь, мы провели мероприятие.", V2,
    ["til tross for", "regnet", "gjennomførte", "vi", "arrangementet"], ["Til tross for regnet gjennomførte vi arrangementet.", "Vi gjennomførte arrangementet til tross for regnet."],
    ["trass i", "regnet", "gjennomførte", "vi", "arrangementet"], ["Trass i regnet gjennomførte vi arrangementet.", "Vi gjennomførte arrangementet trass i regnet."]);
  WO("B2", 3, "Она спросила, почему я так и не ответил.", "Косвенный вопрос: aldri перед вспомогательным глаголом (hvorfor jeg aldri hadde svart).",
    ["hun", "spurte", "hvorfor", "jeg", "aldri", "hadde", "svart"], ["Hun spurte hvorfor jeg aldri hadde svart."],
    ["ho", "spurde", "kvifor", "eg", "aldri", "hadde", "svart"], ["Ho spurde kvifor eg aldri hadde svart."]);
  WO("B2", 4, "В перспективе изменение приведёт к снижению цен.", V2 + " Наречие внутри предложения стоит после модального глагола.",
    ["på sikt", "vil", "endringen", "gi", "lavere priser"], ["På sikt vil endringen gi lavere priser.", "Endringen vil gi lavere priser på sikt.", "Endringen vil på sikt gi lavere priser."],
    ["på sikt", "vil", "endringa", "gi", "lågare prisar"], ["På sikt vil endringa gi lågare prisar.", "Endringa vil gi lågare prisar på sikt.", "Endringa vil på sikt gi lågare prisar."]);
  WO("B2", 5, "Многие считают, что нам следовало подумать об этом раньше.", "Цепочка глаголов в придаточном: burde ha tenkt — модальный, ha, причастие.",
    ["mange", "mener", "at", "vi", "burde", "ha", "tenkt", "på dette", "tidligere"], ["Mange mener at vi burde ha tenkt på dette tidligere."],
    ["mange", "meiner", "at", "vi", "burde", "ha", "tenkt", "på dette", "tidlegare"], ["Mange meiner at vi burde ha tenkt på dette tidlegare."]);
  WO("B2", 6, "Что касается зарплаты, мы довольны.", "Выражение når det gjelder в начале → глагол сразу после него (V2).",
    ["når det gjelder", "lønn", "er", "vi", "fornøyde"], ["Når det gjelder lønn, er vi fornøyde.", "Vi er fornøyde når det gjelder lønn."],
    ["når det gjeld", "løn", "er", "vi", "nøgde"], ["Når det gjeld løn, er vi nøgde.", "Vi er nøgde når det gjeld løn."]);

  /* ===== Strilamål из нюнорска ===== */
  function words(s) { return String(s).replace(/[,.?!]/g, " ").trim().split(/\s+/); }
  /* aInf меняет инфинитив только сразу после модального глагола; здесь подлежащее или наречие стоит между ними,
     поэтому инфинитивы из заданий перечислены явно */
  var INF = { hjelpe: "hjelpa", byrje: "byrja", seie: "seia" };
  function strilInf(s) { return String(s).replace(/\p{L}+/gu, function (w) { return INF[w.toLowerCase()] ? INF[w.toLowerCase()] : w; }); }
  function strilWO(t) {
    var map = {}, acc = t.accepted.map(function (a) {
      var b = strilInf(D.aInf(a)), wa = words(a), wb = words(b);
      if (wa.length === wb.length) wa.forEach(function (w, i) { map[w.toLowerCase()] = wb[i].toLowerCase(); });
      return b;
    });
    var tok = t.tokens.map(function (tk) { return tk.split(" ").map(function (w) { var m = map[w.toLowerCase()]; return m && w === w.toLowerCase() ? m : w; }).join(" "); });
    return { id: t.id, level: t.level, variant: "stril", tokens: tok, accepted: acc, translationRu: t.translationRu, explanationRu: t.explanationRu, verified: false };
  }
  out.filter(function (t) { return t.variant === "nynorsk"; }).forEach(function (t) { out.push(strilWO(t)); });
  C3.wordOrder = (C3.wordOrder || []).concat(out);
})(typeof window !== "undefined" ? window : globalThis);

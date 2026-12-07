/* Тестовая глава для проверки движка книги (SPEC-5 шаг 4). Только для tests.html и ручной проверки — на сайт не публикуется.
 * Собирается из уже существующего букмольного контента A1, задания условные. */
(function (root) {
  root.NT_TEST_FIXTURE = function (C, srcRaw) {
    var raw = JSON.parse(JSON.stringify(srcRaw));
    function bm(list, lvl) { return list.filter(function (x) { return x.variant === "bokmal" && (!lvl || x.level === lvl); }); }
    var words = bm(C.words, "A1").filter(function (w) { return w.pos !== "verb"; }).slice(0, 6), ting = bm(C.ting, "A1").slice(0, 4);
    var verbs = bm(C.verbs, "A1").filter(function (v) { return ["spise", "snakke"].indexOf(v.forms.infinitiv[0]) >= 0; });
    var exprs = bm(C.expressions, "A1").filter(function (e) { return e.gaps.length >= 3; }).slice(0, 3);
    var choice = [], wo = [], input = [];
    function card(id, g) {
      choice.push({ id: id, prompt: "Jeg ___ norsk hver dag.", promptRu: "Я говорю по-норвежски каждый день.", grammar: [g],
        options: [{ text: "snakker", correct: true }, { text: "snakke", correct: false, whyWrongRu: "инфинитив" }, { text: "snakket", correct: false, whyWrongRu: "прошедшее время" }],
        explanationRu: "Presens: -r на конце." });
      return id;
    }
    function order(id) { wo.push({ id: id, tokens: ["jeg", "bor", "i Oslo"], accepted: ["Jeg bor i Oslo.", "I Oslo bor jeg."], translationRu: "Я живу в Осло.", explanationRu: "V2", grammar: ["setning"] }); return id; }
    var G = ["Pronomen", "Verb i presens", "Setning", "Spørsmål og svar"].map(root.NTLogic.slug);
    var grammar = G.map(function (g, gi) {
      var cIds = [], wIds = [];
      for (var i = 0; i < 6; i++) cIds.push(card("fx-c" + gi + "-" + i, g));
      for (var j = 0; j < 5; j++) wIds.push(order("fx-w" + gi + "-" + j));
      return { id: g, titleRu: "Тема " + (gi + 1), explanationRu: "Правило своими словами.\nТипичная ошибка и сравнение с русским.",
        examples: [{ no: "Jeg heter Ola.", ru: "Меня зовут Ола." }, { no: "Hun bor i Bergen.", ru: "Она живёт в Бергене." }, { no: "Vi snakker norsk.", ru: "Мы говорим по-норвежски." }],
        exercises: [{ type: "choice", cardIds: cIds }, { type: "word-order", ids: wIds }] };
    });
    var pool = [];
    for (var t = 0; t < 20; t++) pool.push({ type: "choice", cardIds: [card("fx-t" + t, "verb-i-presens")], part: "grammar" });
    for (var u = 0; u < 10; u++) pool.push({ type: "word-order", ids: [order("fx-tw" + u)], part: "grammar" });
    for (var k = 0; k < 3; k++) { input.push({ id: "fx-i" + k, prompt: "Напиши числом: tjueen", accepted: ["21"] }); pool.push({ type: "input", ids: ["fx-i" + k], part: "grammar" }); }
    verbs.forEach(function (v) { pool.push({ type: "verb-sentences", verbIds: [v.id], tenses: ["presens"], part: "grammar" }); });
    exprs.forEach(function (e) { for (var g = 0; g < 3; g++) pool.push({ type: "uttrykk", expressionIds: [e.id], gap: g, part: "phrase" }); });
    words.concat(verbs).forEach(function (w) { pool.push({ type: "quiz", itemIds: [w.id], part: "word" }); });
    ting.forEach(function (x) { pool.push({ type: "quiz", itemIds: [x.id], part: "word" }); pool.push({ type: "ting-name", itemIds: [x.id], part: "word" }); });
    raw.chapters = raw.chapters || {};
    raw.chapters[1] = { ready: true, themesRu: ["Здороваться", "Представляться", "Страны и языки", "Части света"],
      summary: { aboutRu: "Глава о знакомстве.", canDoRu: ["поздороваться", "назвать себя", "сказать, откуда ты"],
        phrases: [{ no: "Hei!", ru: "Привет!" }, { no: "Jeg heter Ola.", ru: "Меня зовут Ола." }, { no: "Hvor kommer du fra?", ru: "Откуда ты?" }, { no: "Takk!", ru: "Спасибо!" }, { no: "Ha det!", ru: "Пока!" }] },
      words: words.map(function (w) { return { itemId: w.id, kind: "word", whyHardRu: "тест", source: w.lemma }; })
        .concat(ting.map(function (x) { return { itemId: x.id, kind: "ting", whyHardRu: "тест", source: x.word }; }))
        .concat(verbs.map(function (v) { return { itemId: v.id, kind: "verb", whyHardRu: "тест", source: "å " + v.forms.infinitiv[0] }; })),
      phrases: exprs.map(function (e) { return e.id; }),
      grammar: grammar,
      pronunciation: [{ id: "a-lyd", explanationRu: "Долгое и краткое a.", examples: ["tak", "takk"], pairs: [{ a: "tak", b: "takk", ttsOk: true }, { a: "mat", b: "matt", ttsOk: true }] }],
      testPool: pool };
    raw.exercises = { 1: { choice: choice, wordOrder: wo, input: input } };
    return raw;
  };
})(typeof window !== "undefined" ? window : globalThis);

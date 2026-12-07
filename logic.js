/* Norsk Trener — чистая логика (без DOM): схемы контента, сессии, проверка ответов, слияние прогресса.
 * Всё здесь покрыто тестами в tests.html. */
(function (root) {
  "use strict";

  var VARIANTS = ["bokmal", "nynorsk", "stril"];
  var LEVELS = ["A1", "A2", "B1", "B2"];
  var POS = ["substantiv", "verb", "adjektiv", "adverb", "pronomen", "determinativ", "preposisjon", "konjunksjon", "tallord", "interjeksjon", "infinitivsmerke"];
  var ERROR_TYPES = ["form", "word_order", "meaning", "agreement", "preposition", "word_choice", "spelling", "style"];

  /* ---------- случайность с зерном ---------- */
  function rng(seed) {
    var a = (seed >>> 0) || 1;
    return function () {
      a = (a + 0x6D2B79F5) >>> 0;
      var t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function shuffle(arr, rand) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(rand() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }

  /* ---------- id ---------- */
  function slug(s) {
    return String(s).toLowerCase().replace(/å/g, "aa").replace(/æ/g, "ae").replace(/ø/g, "oe")
      .replace(/[éèê]/g, "e").replace(/ò/g, "o").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
  }

  /* ---------- разворачивание компактного контента в схему §7 ---------- */
  function expandWord(w) {
    var id = (w.id) || (w.pos + "-" + slug(w.lemma));
    var cards = (w.choiceCards) || (w.cards || []).map(function (card, ci) {
      return { id: id + "-c" + (ci + 1), options: card.map(function (o) {
        return o[1] === null ? { text: o[0], correct: true } : { text: o[0], correct: false, whyWrongRu: o[1], errorType: o[2] };
      }) };
    });
    return {
      id: id, pos: w.pos, subtype: w.subtype, level: w.level, variant: w.variant, lemma: w.lemma,
      forms: w.forms, gender: w.gender, translationRu: w.translationRu, explanationRu: w.explanationRu,
      commonMistakeRu: w.commonMistakeRu, examples: w.examples || [], choiceCards: cards,
      verified: w.verified === undefined ? w.variant !== "stril" : !!w.verified,
      source: w.source || (w.variant === "stril" ? "norsk-variants (диалект, не проверено)" : "ordbokene.no"),
      standardForm: w.standardForm, generated: !!w.generated
    };
  }
  function expandExpression(e) {
    var id = e.id || ("expr-" + slug(e.expression));
    return {
      id: id, level: e.level, variant: e.variant, expression: e.expression, literalRu: e.literalRu,
      meaningRu: e.meaningRu, usageRu: e.usageRu, register: e.register, tags: e.tags || [],
      examples: e.examples || [], commonMistakeRu: e.commonMistakeRu,
      gaps: (e.gaps || []).map(function (g, gi) { return { id: g.id || (id + "-g" + (gi + 1)), sentence: g.sentence, accepted: g.accepted, hintRu: g.hintRu }; }),
      verified: e.verified === undefined ? e.variant !== "stril" : !!e.verified
    };
  }
  function expandContent(raw, raw2, raw3) {
    raw2 = raw2 || {}; raw3 = raw3 || {};
    return {
      words: raw.words.map(expandWord),
      expressions: raw.expressions.map(expandExpression),
      topics: raw.topics,
      synonyms: (raw2.synonyms || []).map(expandSynGroup),
      ctxTopics: raw2.ctxTopics || [],
      texts: (raw2.texts || []).map(expandText),
      luke: (raw3.luke || []).map(expandLuke),
      lukeTopics: (raw3.lukeTopics || []).slice().sort(function (a, b) { return a.order - b.order; }),
      verbs: (raw3.verbs || []).map(expandVerb),
      tingTopics: raw3.tingTopics || [],
      ting: (raw3.ting || []).map(expandTing),
      wordOrder: (raw3.wordOrder || []).map(expandWordOrder)
    };
  }

  /* ---------- валидация (аналог zod-схем + scripts/validate-content) ---------- */
  function isStr(x) { return typeof x === "string" && x.trim().length > 0; }
  function validateWord(w, errs) {
    var p = "word " + (w && w.id) + ": ";
    if (!w || !isStr(w.id)) { errs.push("word без id"); return; }
    if (VARIANTS.indexOf(w.variant) < 0) errs.push(p + "неверный variant");
    if (LEVELS.indexOf(w.level) < 0) errs.push(p + "неверный level");
    if (POS.indexOf(w.pos) < 0) errs.push(p + "неверная часть речи " + w.pos);
    ["lemma", "translationRu", "explanationRu"].forEach(function (k) { if (!isStr(w[k])) errs.push(p + "пустое поле " + k); });
    if (!w.forms || typeof w.forms !== "object" || !Object.keys(w.forms).length) errs.push(p + "нет forms");
    if (!Array.isArray(w.examples) || w.examples.length < 1 || w.examples.length > 2) errs.push(p + "examples: нужно 1–2");
    (w.examples || []).forEach(function (ex) { if (!ex || !isStr(ex.no) || !isStr(ex.ru)) errs.push(p + "пример без no/ru"); });
    if (!Array.isArray(w.choiceCards) || w.choiceCards.length < 3) errs.push(p + "choiceCards: минимум 3");
    (w.choiceCards || []).forEach(function (c) {
      if (!c || !Array.isArray(c.options) || c.options.length !== 4) { errs.push(p + "карточка " + (c && c.id) + ": нужно ровно 4 варианта"); return; }
      var n = c.options.filter(function (o) { return o.correct; }).length;
      if (n !== 1) errs.push(p + "карточка " + c.id + ": верных вариантов " + n + ", нужно 1");
      c.options.forEach(function (o) {
        if (!isStr(o.text)) errs.push(p + "карточка " + c.id + ": пустой вариант");
        if (!o.correct && !isStr(o.whyWrongRu)) errs.push(p + "карточка " + c.id + ": нет whyWrongRu у «" + o.text + "»");
        if (!o.correct && ERROR_TYPES.indexOf(o.errorType) < 0) errs.push(p + "карточка " + c.id + ": неверный errorType у «" + o.text + "»");
      });
    });
    if (typeof w.verified !== "boolean") errs.push(p + "verified должен быть boolean");
  }
  function validateExpression(e, errs) {
    var p = "expr " + (e && e.id) + ": ";
    if (!e || !isStr(e.id)) { errs.push("выражение без id"); return; }
    if (VARIANTS.indexOf(e.variant) < 0) errs.push(p + "неверный variant");
    if (LEVELS.indexOf(e.level) < 0) errs.push(p + "неверный level");
    ["expression", "literalRu", "meaningRu", "usageRu"].forEach(function (k) { if (!isStr(e[k])) errs.push(p + "пустое поле " + k); });
    if (["neutral", "colloquial", "formal"].indexOf(e.register) < 0) errs.push(p + "неверный register");
    if (!Array.isArray(e.gaps) || e.gaps.length < 3) errs.push(p + "gaps: минимум 3");
    (e.gaps || []).forEach(function (g) {
      var cnt = (String(g.sentence).match(/____/g) || []).length;
      if (cnt !== 1) errs.push(p + "gap " + g.id + ": «____» встречается " + cnt + " раз, нужно ровно 1");
      if (!Array.isArray(g.accepted) || !g.accepted.length) errs.push(p + "gap " + g.id + ": пустой accepted");
    });
  }
  function validateContent(c) {
    var errors = [], warnings = [], ids = {};
    function seen(id, kind) { var k = kind + ":" + id; if (ids[k]) errors.push("дубль id " + id); ids[k] = 1; }
    c.words.forEach(function (w) { seen(w.variant + "/" + w.id, "w"); validateWord(w, errors);
      if (w.variant === "stril" && w.verified) errors.push("word " + w.id + ": stril должен быть verified:false"); });
    c.expressions.forEach(function (e) { seen(e.variant + "/" + e.id, "e"); validateExpression(e, errors);
      if (e.variant === "stril" && e.verified) errors.push("expr " + e.id + ": stril должен быть verified:false"); });
    var tids = {};
    (c.topics || []).forEach(function (t) { if (tids[t.id]) errors.push("дубль темы " + t.id); tids[t.id] = 1;
      ["titleRu", "scenarioRu", "aiRoleRu", "goalRu"].forEach(function (k) { if (!isStr(t[k])) errors.push("тема " + t.id + ": пустое " + k); }); });
    if ((c.topics || []).length !== 30) warnings.push("тем " + (c.topics || []).length + ", по ТЗ нужно 30");
    (c.synonyms || []).forEach(function (g) { seen(g.variant + "/" + g.id, "s"); validateSynGroup(g, errors);
      if (g.variant === "stril" && g.verified) errors.push("syn " + g.id + ": stril должен быть verified:false"); });
    var wordIds = {}; c.words.forEach(function (w) { wordIds[w.variant + ":" + w.id] = 1; });
    var ctxIds = {}; (c.ctxTopics || []).forEach(function (t) { ctxIds[t.id] = 1; });
    if (c.ctxTopics && c.ctxTopics.length && c.ctxTopics.length !== 10) warnings.push("тем Kontekst " + c.ctxTopics.length + ", по ТЗ 10");
    (c.texts || []).forEach(function (t) { seen(t.id, "t"); if (!ctxIds[t.topicId]) errors.push("text " + t.id + ": неизвестная тема"); validateText(t, errors, warnings, wordIds); });
    (c.luke || []).forEach(function (t) { seen(t.variant + "/" + t.id, "l"); validateLuke(t, errors); });
    (c.verbs || []).forEach(function (v) { seen(v.variant + "/" + v.id, "v"); validateVerb(v, errors); });
    (c.wordOrder || []).forEach(function (t) { seen(t.variant + "/" + t.id, "o"); validateWordOrder(t, errors);
      if (t.variant === "stril" && t.verified) errors.push("word-order " + t.id + ": stril должен быть verified:false"); });
    var tt = {}; (c.tingTopics || []).forEach(function (t) { tt[t.id] = 1; });
    if (c.tingTopics && c.tingTopics.length && c.tingTopics.length !== 20) warnings.push("тем Ting " + c.tingTopics.length + ", по ТЗ 20");
    (c.ting || []).forEach(function (t) { seen(t.variant + "/" + t.id, "g"); if (!tt[t.topicId]) errors.push("ting " + t.id + ": неизвестная тема"); validateTing(t, errors, c.ting); });
    // отчёт о покрытии вариантов: слово (pos+лемма по нюнорску/букмолу не совпадает, поэтому сравниваем по переводу)
    var byKey = {};
    c.words.forEach(function (w) { var k = w.level + "|" + w.pos + "|" + w.translationRu; (byKey[k] = byKey[k] || {})[w.variant] = w.lemma; });
    var missing = [];
    Object.keys(byKey).forEach(function (k) {
      var miss = VARIANTS.filter(function (v) { return !byKey[k][v]; });
      if (miss.length) missing.push({ key: k, has: byKey[k], missing: miss });
    });
    return { ok: errors.length === 0, errors: errors, warnings: warnings, missing: missing };
  }

  /* ---------- «Собери предложение» / word-order (SPEC-5 §4.3) ---------- */
  /* Сравнение без регистра, конечной точки/вопросительного знака и запятых. */
  function woNorm(s) { return normalize(String(s).replace(/[,?!.]/g, " ")).replace(/\s+/g, " "); }
  function expandWordOrder(t) {
    return { id: t.id, level: t.level || "A1", variant: t.variant || "bokmal", tokens: t.tokens, accepted: t.accepted,
      translationRu: t.translationRu, explanationRu: t.explanationRu, grammar: t.grammar || [],
      verified: t.verified === undefined ? t.variant !== "stril" : !!t.verified };
  }
  function checkWordOrder(answer, task) {
    var a = woNorm(Array.isArray(answer) ? answer.join(" ") : answer);
    for (var i = 0; i < task.accepted.length; i++) if (a && woNorm(task.accepted[i]) === a) return { correct: true, match: task.accepted[i] };
    return { correct: false, match: task.accepted[0] };
  }
  function woMultiset(s) { return woNorm(s).split(" ").sort().join(" "); }
  function validateWordOrder(t, errs) {
    var p = "word-order " + (t && t.id) + ": ";
    if (!t || !isStr(t.id)) { errs.push("word-order без id"); return; }
    if (LEVELS.indexOf(t.level) < 0) errs.push(p + "неверный level");
    if (VARIANTS.indexOf(t.variant) < 0) errs.push(p + "неверный variant");
    if (!Array.isArray(t.tokens) || t.tokens.length < 2) { errs.push(p + "tokens: минимум 2"); return; }
    t.tokens.forEach(function (w) {
      if (!isStr(w)) { errs.push(p + "пустой токен"); return; }
      if (/[.!?,]$/.test(w)) errs.push(p + "токен со знаком препинания в конце: «" + w + "»");
    });
    if (!Array.isArray(t.accepted) || !t.accepted.length) { errs.push(p + "пустой accepted"); return; }
    var tok = woMultiset(t.tokens.join(" "));
    t.accepted.forEach(function (a) { if (woMultiset(a) !== tok) errs.push(p + "accepted «" + a + "» не состоит ровно из tokens"); });
    if (!isStr(t.translationRu)) errs.push(p + "нет translationRu");
    if (typeof t.verified !== "boolean") errs.push(p + "verified должен быть boolean");
  }
  /* Перемешать слова так, чтобы стартовый порядок не оказался готовым ответом. */
  function shuffleWordOrder(task, seed) {
    var idx = task.tokens.map(function (_, i) { return i; }), rand = rng(seed), out = idx;
    for (var k = 0; k < 12; k++) {
      out = shuffle(idx, rand);
      if (!checkWordOrder(out.map(function (i) { return task.tokens[i]; }), task).correct) break;
    }
    return out;
  }
  function woSentence(tokens) {
    var s = tokens.join(" ");
    return s ? s.charAt(0).toUpperCase() + s.slice(1) : s;
  }

  /* ---------- нормализация и сравнение (§5.2) ---------- */
  function normalize(s) {
    return String(s == null ? "" : s)
      .replace(/[«»„“”‟″]/g, '"').replace(/[‘’‚‛′`´]/g, "'")
      .toLowerCase().replace(/\s+/g, " ").trim()
      .replace(/[.!?,;:…\s]+$/g, "").trim();
  }
  /* Строгая проверка пропуска (SPEC-2 §1.1): только пробелы по краям/двойные и регистр; остальное — буква в букву. */
  function strictNorm(s) { return String(s == null ? "" : s).replace(/\s+/g, " ").trim().toLowerCase(); }
  function checkGapStrict(answer, accepted) {
    var a = strictNorm(answer);
    for (var i = 0; i < accepted.length; i++) if (a && strictNorm(accepted[i]) === a) return { correct: true, match: accepted[i] };
    return { correct: false, match: accepted[0] };
  }
  /* Посимвольный diff (для «Показать ответ»): ops {t:"eq"|"del"|"ins", c}. */
  function charDiff(a, b) {
    var x = Array.from(String(a || "")), y = Array.from(String(b || "")), m = x.length, n = y.length, i, j;
    var L = []; for (i = 0; i <= m; i++) L.push(new Array(n + 1).fill(0));
    for (i = m - 1; i >= 0; i--) for (j = n - 1; j >= 0; j--)
      L[i][j] = x[i].toLowerCase() === y[j].toLowerCase() ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
    var ops = []; i = 0; j = 0;
    while (i < m && j < n) {
      if (x[i].toLowerCase() === y[j].toLowerCase()) { ops.push({ t: "eq", c: x[i], d: y[j] }); i++; j++; }
      else if (L[i + 1][j] >= L[i][j + 1]) { ops.push({ t: "del", c: x[i] }); i++; }
      else { ops.push({ t: "ins", c: y[j] }); j++; }
    }
    while (i < m) ops.push({ t: "del", c: x[i++] });
    while (j < n) ops.push({ t: "ins", c: y[j++] });
    return ops;
  }
  /* Без ИИ: есть ли в предложении ключевое слово выражения (самое длинное, с учётом изменения окончания). */
  var PLACEHOLDERS = { seg: 1, meg: 1, deg: 1, oss: 1, dere: 1, dem: 1, dykk: 1, dei: 1 };
  function containsExpression(sentence, expression) {
    var words = normalize(expression).split(" ").filter(function (w) { return !PLACEHOLDERS[w]; });
    var key = words.slice().sort(function (a, b) { return b.length - a.length; })[0] || "";
    var stem = key.slice(0, Math.max(3, key.length - 2));
    return sentenceWords(sentence).some(function (t) { return t.indexOf(stem) === 0; });
  }
  function sentenceWords(s) { return tokenizeText(s).tokens.filter(function (t) { return t.isWord; }).map(function (t) { return t.text.toLowerCase(); }); }
  /* Без ИИ для Synonymer: какой синоним (в любой форме) использован и не написано ли исходное слово. */
  function checkSynonymOffline(sentence, group) {
    var toks = sentenceWords(sentence), used = null;
    group.synonyms.forEach(function (s) {
      var forms = [s.word].concat(Object.keys(s.forms || {}).map(function (k) { return s.forms[k]; }))
        .map(function (f) { return String(f).toLowerCase().replace(/^(har|å)\s+/, ""); });
      if (!used && forms.some(function (f) { return toks.indexOf(f) >= 0; })) used = s.word;
    });
    return { usedSynonym: used, usedOriginalWord: toks.indexOf(group.headword.toLowerCase()) >= 0 };
  }

  /* ---------- токенизация текстов (Kontekst) ---------- */
  function tokenizeText(text) {
    var re = /[\p{L}\p{N}]+(?:['’\-][\p{L}\p{N}]+)*|\S/gu, out = [], m, last = 0;
    text = String(text || "");
    while ((m = re.exec(text))) {
      out.push({ text: m[0], isWord: /[\p{L}\p{N}]/u.test(m[0]), pre: text.slice(last, m.index) });
      last = m.index + m[0].length;
    }
    return { tokens: out, tail: text.slice(last) };
  }
  function joinTokens(tokens) { return tokens.map(function (t) { return (t.pre || "") + t.text; }).join(""); }
  function expandText(raw) {
    var id = raw.id || ("ctx-" + raw.topicId + "-" + raw.level.toLowerCase() + "-" + raw.variant);
    var seen = {}, lex = raw.lex || {};
    var paragraphs = raw.paragraphs.map(function (p, pi) {
      var tk = tokenizeText(p.text);
      return { source: p.text, translationRu: p.translationRu, tokens: tk.tokens.map(function (t, ti) {
        var tok = { id: "p" + pi + "t" + ti, text: t.text, isWord: t.isWord, pre: t.pre };
        if (t.isWord) {
          var low = t.text.toLowerCase(); seen[low] = (seen[low] || 0) + 1;
          var a = lex[low + "@" + seen[low]] || lex[low];
          if (a) { tok.lemma = a[0]; tok.pos = a[1]; tok.formRu = a[2] || ""; tok.translationRu = a[3]; if (a[4]) tok.usageRu = a[4]; if (a[5]) tok.wordId = a[5]; }
        }
        return tok;
      }) };
    });
    var expressions = (raw.expressions || []).map(function (e) {
      var want = normalize(e.phrase).split(" "), ids = null;
      paragraphs.forEach(function (p) {
        if (ids) return;
        var words = p.tokens.filter(function (t) { return t.isWord; });
        for (var i = 0; i + want.length <= words.length; i++) {
          var ok = true;
          for (var k = 0; k < want.length; k++) if (words[i + k].text.toLowerCase() !== want[k]) { ok = false; break; }
          if (ok) { ids = words.slice(i, i + want.length).map(function (t) { return t.id; }); return; }
        }
      });
      return { tokenIds: ids || [], expressionId: e.expressionId, meaningRu: e.meaningRu, phrase: e.phrase };
    });
    return { id: id, topicId: raw.topicId, level: raw.level, variant: raw.variant, title: raw.title, paragraphs: paragraphs, expressions: expressions,
      verified: raw.verified === undefined ? raw.variant !== "stril" : !!raw.verified };
  }
  var TEXT_LEN = { A1: [80, 120], A2: [150, 220], B1: [250, 350], B2: [350, 500] };
  function textWordCount(t) { return t.paragraphs.reduce(function (n, p) { return n + p.tokens.filter(function (x) { return x.isWord; }).length; }, 0); }
  function validateText(t, errs, warns, wordIds) {
    var p = "text " + t.id + ": ";
    if (VARIANTS.indexOf(t.variant) < 0 || LEVELS.indexOf(t.level) < 0) errs.push(p + "неверный variant/level");
    t.paragraphs.forEach(function (par, i) {
      if (joinTokens(par.tokens) !== par.source.replace(/\s+$/, "")) errs.push(p + "абзац " + (i + 1) + ": склейка токенов не совпадает с текстом");
      if (!isStr(par.translationRu)) errs.push(p + "абзац " + (i + 1) + ": нет перевода");
      par.tokens.forEach(function (tok) {
        if (!tok.isWord) return;
        if (!isStr(tok.lemma) || !isStr(tok.pos) || !isStr(tok.translationRu)) errs.push(p + "нет аннотации для «" + tok.text + "»");
        else if (POS.indexOf(tok.pos) < 0) errs.push(p + "неверная часть речи у «" + tok.text + "»: " + tok.pos);
        if (tok.wordId && wordIds && !wordIds[t.variant + ":" + tok.wordId]) warns.push(p + "wordId " + tok.wordId + " не найден в базе слов");
      });
    });
    var n = textWordCount(t), r = TEXT_LEN[t.level];
    if (n < r[0] || n > r[1]) errs.push(p + "длина " + n + " слов, для " + t.level + " нужно " + r[0] + "–" + r[1]);
    t.expressions.forEach(function (e) { if (!e.tokenIds.length) errs.push(p + "выражение «" + e.phrase + "» не найдено в тексте"); });
    if (t.expressions.length < 3 || t.expressions.length > 6) warns.push(p + "выражений " + t.expressions.length + ", по ТЗ 3–6");
  }

  /* ================= этап 3: Luketekst, Verb, Ting ================= */
  /* Luketekst: пропуски {{n}}, answers — массив по порядку пропусков. */
  function expandLuke(raw) {
    var answers = {}; (raw.answers || []).forEach(function (a, i) { answers[String(i + 1)] = a; });
    var expl = {}; (raw.explanationsRu || []).forEach(function (a, i) { if (a) expl[String(i + 1)] = a; });
    return { id: raw.id, level: raw.level, variant: raw.variant, kind: raw.kind, topic: raw.topic, topicId: raw.topicId || null, titleRu: raw.titleRu,
      bank: (raw.answers || []).slice(), distractors: raw.distractors || [], paragraphs: raw.paragraphs, answers: answers,
      explanationsRu: expl, translationRu: raw.translationRu, verified: raw.verified === undefined ? raw.variant !== "stril" : !!raw.verified };
  }
  function lukeGaps(t) {
    var out = []; t.paragraphs.forEach(function (p) { var re = /\{\{(\d+)\}\}/g, m; while ((m = re.exec(p))) out.push(m[1]); }); return out;
  }
  function validateLuke(t, errs) {
    var p = "luke " + t.id + ": ";
    if (!isStr(t.id)) { errs.push("luke без id"); return; }
    if (VARIANTS.indexOf(t.variant) < 0 || LEVELS.indexOf(t.level) < 0) errs.push(p + "неверный variant/level");
    if (["sentences", "story"].indexOf(t.kind) < 0) errs.push(p + "kind должен быть sentences или story");
    var gaps = lukeGaps(t);
    gaps.forEach(function (g, i) { if (g !== String(i + 1)) errs.push(p + "пропуски должны идти подряд: {{" + (i + 1) + "}}"); });
    if (gaps.length < 4 || gaps.length > 8) errs.push(p + "пропусков " + gaps.length + ", нужно 4–8");
    if (t.bank.length !== gaps.length) errs.push(p + "слов в банке " + t.bank.length + ", пропусков " + gaps.length);
    t.distractors.forEach(function (d) { if (t.bank.some(function (b) { return strictNorm(b) === strictNorm(d); })) errs.push(p + "лишнее слово «" + d + "» совпадает с ответом"); });
    if (t.distractors.length > 2) errs.push(p + "лишних слов больше 2");
  }
  /* Verb: формы — массивы допустимых вариантов, первый — основной. */
  var TENSE_FORM = { presens: "presens", preteritum: "preteritum", perfektum: "perfektum", futurum: "infinitiv", infinitiv: "infinitiv" };
  var TENSE_EXPL = {
    presens: "«{m}» — сейчас или регулярно → presens: {a}",
    preteritum: "«{m}» — действие закончилось в прошлом → preteritum: {a}",
    perfektum: "«{m}» — действие длится до сих пор или важен результат → perfektum: {a}",
    futurum: "«{m}» — будущее: skal/vil + инфинитив → {a}",
    infinitiv: "после «{m}» нужен инфинитив → {a}"
  };
  function arr(x) { return Array.isArray(x) ? x : String(x).split("/").map(function (s) { return s.trim(); }).filter(Boolean); }
  function expandVerb(raw) {
    var forms = { infinitiv: arr(raw.forms.infinitiv), presens: arr(raw.forms.presens), preteritum: arr(raw.forms.preteritum), perfektum: arr(raw.forms.perfektum) };
    if (raw.forms.imperativ) forms.imperativ = arr(raw.forms.imperativ);
    var id = raw.id || ("verb-" + slug(forms.infinitiv[0]));
    var sentences = (raw.sentences || []).map(function (s, i) {
      if (!Array.isArray(s)) return s;
      var text = s[0], tense = s[1], marker = s[2];
      var answer = forms[TENSE_FORM[tense]].slice();
      var pool = tense === "futurum" || tense === "infinitiv" ? ["infinitiv", "presens", "preteritum"] : ["presens", "preteritum", "perfektum"];
      var options = pool.map(function (k) { return forms[k][0]; });
      var expl = s[3] || TENSE_EXPL[tense].replace("{m}", marker).replace("{a}", answer[0]);
      return { id: id + "-s" + (i + 1), text: text, answer: answer, options: shuffle(options, rng(i + 3 + text.length)), tense: tense, explanationRu: expl, marker: marker };
    });
    return { id: id, level: raw.level, variant: raw.variant, type: raw.type, weakClass: raw.weakClass, forms: forms, translationRu: raw.translationRu,
      patternRu: raw.patternRu, sentences: sentences, verified: raw.verified === undefined ? raw.variant !== "stril" : !!raw.verified };
  }
  function validateVerb(v, errs) {
    var p = "verb " + v.id + ": ";
    if (VARIANTS.indexOf(v.variant) < 0 || LEVELS.indexOf(v.level) < 0) errs.push(p + "неверный variant/level");
    if (["strong", "weak", "irregular"].indexOf(v.type) < 0) errs.push(p + "неверный type");
    ["infinitiv", "presens", "preteritum", "perfektum"].forEach(function (k) { if (!v.forms[k] || !v.forms[k].length || !isStr(v.forms[k][0])) errs.push(p + "нет формы " + k); });
    v.forms.perfektum.forEach(function (f) { if (!/^har /.test(f)) errs.push(p + "perfektum должен начинаться с har: " + f); });
    if (!isStr(v.translationRu)) errs.push(p + "нет перевода");
    if (v.sentences.length < 4) errs.push(p + "предложений " + v.sentences.length + ", нужно минимум 4");
    var tenses = {};
    v.sentences.forEach(function (s) {
      tenses[s.tense] = 1;
      if ((s.text.match(/___/g) || []).length !== 1) errs.push(p + s.id + ": нужно ровно одно ___");
      if (!s.answer.length) errs.push(p + s.id + ": пустой answer");
      if (s.options.length < 2 || s.options.length > 3 || s.options.indexOf(s.answer[0]) < 0) errs.push(p + s.id + ": options должны включать ответ (2–3 шт.)");
    });
    if (Object.keys(tenses).length < 2) errs.push(p + "предложения должны быть на разные времена");
  }
  function verbCheckCell(v, col, answer) {
    var acc = v.forms[col].slice();
    if (col === "infinitiv") acc = acc.concat(acc.map(function (f) { return "å " + f; }));
    return checkGapStrict(answer, acc);
  }
  /* Verb (SPEC-3 §3.4): для каждого глагола таблица и 2 предложения с разными временами. mode: table | sentences | all. */
  var VCOLS = ["infinitiv", "presens", "preteritum", "perfektum"];
  function buildVerbSession(verbs, mode, seed) {
    var rand = rng(seed), steps = [];
    verbs.forEach(function (v) {
      if (mode !== "sentences") steps.push({ type: "vtable", itemId: v.id, given: VCOLS[Math.floor(rand() * 4)] });
      if (mode !== "table") {
        var idx = shuffle(v.sentences.map(function (_, i) { return i; }), rand), picked = [];
        idx.forEach(function (i) { if (picked.length < 2 && !picked.some(function (j) { return v.sentences[j].tense === v.sentences[i].tense; })) picked.push(i); });
        picked.forEach(function (i) { steps.push({ type: "vsent", itemId: v.id, sent: i }); });
      }
    });
    return steps;
  }
  function buildVerbErrorRound(steps, ids, byId, mode, seed) {
    var rand = rng(seed + 11), out = [];
    shuffle(ids, rand).forEach(function (id) {
      var v = byId[id]; if (!v) return;
      if (mode !== "table") {
        var used = steps.filter(function (s) { return s.itemId === id && s.type === "vsent"; }).map(function (s) { return s.sent; });
        var free = v.sentences.map(function (_, i) { return i; }).filter(function (i) { return used.indexOf(i) < 0; });
        out.push({ type: "vsent", itemId: id, sent: free.length ? free[0] : 0, round: "errors" });
      }
      if (mode !== "sentences") {
        var g = steps.filter(function (s) { return s.itemId === id && s.type === "vtable"; }).map(function (s) { return s.given; });
        var cols = VCOLS.filter(function (c) { return g.indexOf(c) < 0; });
        out.push({ type: "vtable", itemId: id, given: cols[Math.floor(rand() * cols.length)] || VCOLS[0], round: "errors" });
      }
    });
    return out;
  }
  /* Ting: предмет с артиклем, формами и предложениями. */
  function expandTing(raw) {
    return { id: raw.id, topicId: raw.topicId, level: raw.level, variant: raw.variant, pos: raw.pos, word: raw.word, article: raw.article,
      forms: raw.forms, translationRu: raw.translationRu, image: raw.image, emoji: raw.emoji, sentences: raw.sentences,
      verified: raw.verified === undefined ? raw.variant !== "stril" : !!raw.verified };
  }
  function tingAnswers(item, noArticle) {
    if (item.pos === "verb") return noArticle ? [item.word] : ["å " + item.word];
    if (noArticle) return [item.word];
    return item.article.map(function (a) { return a + " " + item.word; });
  }
  function validateTing(t, errs, pool) {
    var p = "ting " + t.id + ": ";
    if (VARIANTS.indexOf(t.variant) < 0 || LEVELS.indexOf(t.level) < 0) errs.push(p + "неверный variant/level");
    if (["substantiv", "verb"].indexOf(t.pos) < 0) errs.push(p + "pos должен быть substantiv или verb");
    if (!isStr(t.word) || !isStr(t.translationRu)) errs.push(p + "нет слова или перевода");
    if (t.pos === "substantiv" && (!t.article || !t.article.length)) errs.push(p + "у существительного нет артикля");
    if (!t.image && !t.emoji) errs.push(p + "нет картинки и заглушки");
    if (t.image && (!isStr(t.image.file) || !isStr(t.image.license))) errs.push(p + "у картинки нет файла или лицензии");
    var all = [t.word]; Object.keys(t.forms || {}).forEach(function (k) { all = all.concat(t.forms[k]); });
    if (!Array.isArray(t.sentences) || t.sentences.length < 2) errs.push(p + "предложений меньше 2");
    (t.sentences || []).forEach(function (s) {
      if ((String(s.text).match(/___/g) || []).length !== 1) errs.push(p + s.id + ": нужно ровно одно ___");
      if (!s.answer.length || s.answer.some(function (a) { return all.map(strictNorm).indexOf(strictNorm(a)) < 0; })) errs.push(p + s.id + ": ответ не из форм слова");
    });
    if (pool && pool.filter(function (x) { return x.topicId === t.topicId && x.variant === t.variant; }).length < 5) errs.push(p + "в теме меньше 5 слов — не хватит лишних для сопоставления");
  }
  /* Ting (SPEC-3 §4.1): знакомство → сопоставление группами по 4–6 (+1–2 лишних) → «что это?» → вставь в предложение. */
  function buildTingSession(items, pool, seed) {
    var rand = rng(seed), steps = [{ type: "tintro", itemId: items[0].id, items: items.map(function (i) { return i.id; }) }];
    var order = shuffle(items, rand), groups = [];
    var size = order.length <= 6 ? order.length : Math.ceil(order.length / Math.ceil(order.length / 6));
    for (var i = 0; i < order.length; i += size) groups.push(order.slice(i, i + size));
    if (groups.length > 1 && groups[groups.length - 1].length < 3) { var last = groups.pop(); groups[groups.length - 1] = groups[groups.length - 1].concat(last); }
    groups.forEach(function (g) {
      var ids = g.map(function (x) { return x.id; });
      var need = g.length >= 6 ? 1 : 2;
      var same = shuffle(pool.filter(function (x) { return ids.indexOf(x.id) < 0 && x.topicId === g[0].topicId; }), rand);
      var other = shuffle(pool.filter(function (x) { return ids.indexOf(x.id) < 0 && x.topicId !== g[0].topicId; }), rand);
      var extra = same.concat(other).slice(0, need).map(function (x) { return x.id; });
      steps.push({ type: "tmatch", itemId: g[0].id, items: ids, extra: extra });
    });
    shuffle(items, rand).forEach(function (x) { steps.push({ type: "tname", itemId: x.id }); });
    shuffle(items, rand).forEach(function (x) { steps.push({ type: "tsent", itemId: x.id, sent: 0 }); });
    return steps;
  }

  /* ---------- синонимы ---------- */
  function expandSynGroup(g) {
    var id = g.id || ("syn-" + slug(g.headword) + "-" + slug(g.synonyms[0].word));
    return { id: id, level: g.level, variant: g.variant, pos: g.pos, headword: g.headword, headwordTranslationRu: g.headwordTranslationRu,
      synonyms: g.synonyms, nuanceRu: g.nuanceRu,
      findTasks: g.findTasks.map(function (f, i) { return { id: id + "-f" + (i + 1), sentence: f.sentence, targetToken: f.targetToken, explanationRu: f.explanationRu }; }),
      verified: g.verified === undefined ? g.variant !== "stril" : !!g.verified };
  }
  function validateSynGroup(g, errs) {
    var p = "syn " + g.id + ": ";
    if (VARIANTS.indexOf(g.variant) < 0 || LEVELS.indexOf(g.level) < 0) errs.push(p + "неверный variant/level");
    if (POS.indexOf(g.pos) < 0) errs.push(p + "неверная часть речи");
    if (!isStr(g.headword) || !isStr(g.headwordTranslationRu) || !isStr(g.nuanceRu)) errs.push(p + "пустые поля");
    if (!Array.isArray(g.synonyms) || g.synonyms.length < 1 || g.synonyms.length > 3) errs.push(p + "синонимов должно быть 1–3");
    (g.synonyms || []).forEach(function (s) { if (!isStr(s.word) || !isStr(s.translationRu)) errs.push(p + "синоним без word/translationRu"); });
    if (!Array.isArray(g.findTasks) || g.findTasks.length < 2) errs.push(p + "findTasks: минимум 2");
    (g.findTasks || []).forEach(function (f) {
      var toks = sentenceWords(f.sentence);
      var n = toks.filter(function (t) { return t === String(f.targetToken).toLowerCase(); }).length;
      if (n !== 1) errs.push(p + f.id + ": targetToken «" + f.targetToken + "» встречается " + n + " раз, нужно 1");
      if (toks.indexOf(g.headword.toLowerCase()) >= 0) errs.push(p + f.id + ": в предложении есть само слово " + g.headword);
      if (!isStr(f.explanationRu)) errs.push(p + f.id + ": нет explanationRu");
    });
  }
  /* Упрощённая проверка «своего предложения» без ИИ: есть ли в предложении любая форма целевого слова. */
  var STRIP = /^(å|har|en|ei|et|ein|eit)\s+/;
  function wordForms(word) {
    var out = {};
    /* «en/ei jente» делится по «/» на «en» и «ei jente» — одиночный артикль формой слова не считаем */
    function add(f) { f = normalize(f).replace(/!$/, ""); if (!f || /^(å|har|en|ei|et|ein|eit)$/.test(f)) return; out[f] = 1; var s = f.replace(STRIP, ""); if (s) out[s] = 1; }
    add(word.lemma);
    Object.keys(word.forms || {}).forEach(function (k) { String(word.forms[k]).split("/").forEach(add); });
    return Object.keys(out);
  }
  function containsTargetWord(sentence, word) {
    var tokens = normalize(sentence).replace(/[.,!?;:"()]/g, " ").split(/\s+/).filter(Boolean);
    var joined = " " + tokens.join(" ") + " ";
    return wordForms(word).some(function (f) { return f.indexOf(" ") >= 0 ? joined.indexOf(" " + f + " ") >= 0 : tokens.indexOf(f) >= 0; });
  }

  /* ---------- сессии (§4.3, §5.1) ---------- */
  /* Шаги: {type:"intro"|"choice"|"produce", itemId, card?}. Порядок задаётся words, выбор produce — seed. */
  function buildOrdSession(words, seed) {
    var rand = rng(seed), steps = [], produced = {};
    words.forEach(function (w, i) {
      steps.push({ type: "intro", itemId: w.id });
      for (var c = 0; c < 3; c++) steps.push({ type: "choice", itemId: w.id, card: c });
      if (i >= 1) {
        var cand = words.slice(0, i).filter(function (p) { return !produced[p.id]; });
        if (cand.length) { var pick = cand[Math.floor(rand() * cand.length)]; produced[pick.id] = 1; steps.push({ type: "produce", itemId: pick.id }); }
      }
    });
    shuffle(words.filter(function (w) { return !produced[w.id]; }), rand).forEach(function (w) {
      produced[w.id] = 1; steps.push({ type: "produce", itemId: w.id });
    });
    return steps;
  }
  /* Uttrykk (SPEC-2 §1.3): intro, gap ×3 (строгая проверка), с i ≥ 2 — compose прошлого выражения; в конце compose для оставшихся.
     Свои выражения (без пропусков) вместо gap получают recall. */
  function buildUttrykkSession(exprs, seed, mode) {
    var rand = rng(seed), steps = [], composed = {};
    exprs.forEach(function (e, i) {
      steps.push({ type: "eintro", itemId: e.id });
      var n = e.gaps ? Math.min(3, e.gaps.length) : 0;
      if (!n) steps.push({ type: "recall", itemId: e.id });
      for (var g = 0; g < n; g++) steps.push({ type: "gap", itemId: e.id, gap: g });
      if (i >= 1) {
        var cand = exprs.slice(0, i).filter(function (p) { return !composed[p.id]; });
        if (cand.length) { var pick = cand[Math.floor(rand() * cand.length)]; composed[pick.id] = 1; steps.push({ type: "compose", itemId: pick.id }); }
      }
    });
    shuffle(exprs.filter(function (e) { return !composed[e.id]; }), rand).forEach(function (e) { composed[e.id] = 1; steps.push({ type: "compose", itemId: e.id }); });
    /* SPEC-4 §1.1: «Uttrykk: пропуски» и «Uttrykk: своё предложение» — отдельные задания. */
    if (mode === "gaps") return steps.filter(function (s) { return s.type !== "compose"; });
    if (mode === "compose") return steps.filter(function (s) { return s.type === "eintro" || s.type === "compose"; });
    return steps;
  }
  /* Synonymer (SPEC-2 §2.1): этап 1 — карточки (один шаг на весь набор), этап 2 — найти синоним, этап 3 — написать предложение. */
  function buildSynSession(groups, seed) {
    var rand = rng(seed);
    var steps = [{ type: "flip", itemId: groups[0].id, items: groups.map(function (g) { return g.id; }) }];
    shuffle(groups, rand).forEach(function (g) { steps.push({ type: "find", itemId: g.id, task: Math.floor(rand() * g.findTasks.length) }); });
    shuffle(groups, rand).forEach(function (g) { steps.push({ type: "write", itemId: g.id }); });
    return steps;
  }
  /* Финальный круг по ошибкам: Ord — produce, Uttrykk — пропуск (или recall), Synonymer — найти синоним ещё раз. */
  function buildErrorRound(module, mistakeItemIds, itemsById, seed) {
    var rand = rng(seed + 7);
    return shuffle(mistakeItemIds, rand).map(function (id) {
      if (module === "ord") return { type: "produce", itemId: id, round: "errors" };
      if (module === "syn") { var g = itemsById[id]; return { type: "find", itemId: id, task: g ? Math.floor(rand() * g.findTasks.length) : 0, round: "errors" }; }
      if (module === "ting") return { type: "tsent", itemId: id, sent: 1, round: "errors" };
      var e = itemsById[id];
      if (e && e.gaps && e.gaps.length) return { type: "gap", itemId: id, gap: Math.floor(rand() * e.gaps.length), round: "errors" };
      return { type: "recall", itemId: id, round: "errors" };
    });
  }

  /* ---------- прогресс ---------- */
  function emptyProgress() { return { seen: 0, firstTryOk: 0, mistakes: 0, strength: 0, lastSeenAt: null }; }
  function applyResult(p, firstTryOk, now) {
    p = Object.assign(emptyProgress(), p || {});
    p.seen += 1;
    if (firstTryOk) { p.firstTryOk += 1; p.strength = Math.min(5, p.strength + 1); }
    else { p.mistakes += 1; p.strength = Math.max(0, p.strength - 1); }
    p.lastSeenAt = now || new Date().toISOString();
    return p;
  }
  /* ---------- прогресс в процентах (SPEC-8 §1.1) ---------- */
  var MILESTONES = [25, 50, 75, 100];
  /* процент вниз до целого: 99,6% → 99; 100 — только когда освоено всё; пустой набор — 0 */
  function percentOf(done, total) {
    if (!total || total < 0) return 0;
    done = Math.max(0, Math.min(done || 0, total));
    return done >= total ? 100 : Math.min(99, Math.floor(100 * done / total));
  }
  /* сумма по частям (раздел = все задания, взвешенно по числу элементов) */
  function sumProgress(list) {
    var d = 0, t = 0; (list || []).forEach(function (p) { if (p) { d += p.done || 0; t += p.total || 0; } });
    return { done: d, total: t, percent: percentOf(d, t) };
  }
  function milestonesReached(pc) { return MILESTONES.filter(function (m) { return pc >= m; }); }
  /* индекс прогресса: id элемента → { main: запись "variant:id", subs: [записи "variant:id#часть"] } */
  function progressIndex(progress, variant) {
    var out = {}, pre = variant + ":";
    Object.keys(progress || {}).forEach(function (k) {
      if (k.indexOf(pre) !== 0) return;
      var rest = k.slice(pre.length), cut = rest.indexOf("#"), id = cut < 0 ? rest : rest.slice(0, cut);
      var e = out[id] || (out[id] = { main: null, subs: [] });
      if (cut < 0) e.main = progress[k]; else e.subs.push(progress[k]);
    });
    return out;
  }
  /* Освоен (§1.1): «сила» ≥ 3 или все задания по элементу отвечены верно с первой попытки (ни одной ошибки).
   * part: "main" — только основная запись, "sub" — только части (id#…), иначе все записи элемента. */
  function isMastered(index, id, part) {
    var e = index[id]; if (!e) return false;
    var recs = part === "main" ? (e.main ? [e.main] : []) : part === "sub" ? e.subs : (e.main ? [e.main] : []).concat(e.subs);
    recs = recs.filter(Boolean);
    if (!recs.length) return false;
    if (recs.every(function (r) { return (r.strength || 0) >= 3; })) return true;
    return recs.every(function (r) { return (r.seen || 0) > 0 && (r.mistakes || 0) === 0 && (r.firstTryOk || 0) > 0; });
  }
  function masteredProgress(index, ids, part) {
    var done = ids.filter(function (id) { return isMastered(index, id, part); }).length;
    return { done: done, total: ids.length, percent: percentOf(done, ids.length) };
  }
  /* ---------- этапы по 10 элементов (SPEC-8 §2.4) ----------
   * updateSteps(prev, ids): prev — уже зафиксированные этапы [[id…]…], ids — элементы категории в нужном порядке.
   * Существующие этапы не перемешиваются: удалённые из базы элементы просто выпадают, новые сначала дополняют
   * последний неполный этап (< size), потом идут новыми этапами в конце. Если новый последний этап получился меньше
   * minLast и перед ним тоже новый этап — объединяем их (101 → 10 этапов по 10 и последний из 11). */
  var STEP_SIZE = 10, STEP_MIN_LAST = 5;
  function updateSteps(prev, ids, size, minLast) {
    size = size || STEP_SIZE; minLast = minLast || STEP_MIN_LAST;
    var present = {}, assigned = {};
    ids.forEach(function (id) { present[id] = 1; });
    var steps = (prev || []).map(function (s) { return s.filter(function (id) { if (!present[id] || assigned[id]) return false; assigned[id] = 1; return true; }); })
      .filter(function (s) { return s.length; });
    var fresh = ids.filter(function (id) { return !assigned[id]; }), oldCount = steps.length;
    var last = steps[steps.length - 1];
    while (last && last.length < size && fresh.length) last.push(fresh.shift());
    while (fresh.length) steps.push(fresh.splice(0, size));
    var n = steps.length;
    if (n >= 2 && n - 2 >= oldCount && steps[n - 1].length < minLast) steps[n - 2] = steps[n - 2].concat(steps.pop());
    return steps;
  }
  /* категории этапов: ключ "module-category" → id в порядке файла (для «alle» в Ord — части речи по очереди) */
  function stepCategories(content, variant, level) {
    function lv(x) { return x.variant === variant && x.level === level; }
    var out = {}, words = (content.words || []).filter(lv);
    var byPos = {};
    POS.forEach(function (p) { var ws = words.filter(function (w) { return w.pos === p; }); if (ws.length) { out["ord-" + p] = ws.map(function (w) { return w.id; }); byPos[p] = ws.slice(); } });
    var alle = [], more = true;
    while (more) { more = false; POS.forEach(function (p) { if (byPos[p] && byPos[p].length) { alle.push(byPos[p].shift().id); more = true; } }); }
    if (alle.length) out["ord-alle"] = alle;
    var verbs = (content.verbs || []).filter(lv);
    if (verbs.length) {
      var strong = verbs.filter(function (v) { return v.type !== "weak"; }), weak = verbs.filter(function (v) { return v.type === "weak"; });
      if (strong.length) out["verb-sterke"] = strong.map(function (v) { return v.id; });
      if (weak.length) out["verb-svake"] = weak.map(function (v) { return v.id; });
      out["verb-blandet"] = verbs.map(function (v) { return v.id; });
    }
    var ex = (content.expressions || []).filter(lv);
    if (ex.length) out["uttrykk-alle"] = ex.map(function (e) { return e.id; });
    var syn = (content.synonyms || []).filter(lv);
    if (syn.length) out["syn-alle"] = syn.map(function (g) { return g.id; });
    return out;
  }
  /* все этапы: { "variant/level/module-category": [[id…]…] }, prevAll — уже зафиксированные (content/steps.js) */
  function buildAllSteps(content, prevAll, decks) {
    var out = {};
    /* личные наборы: "deck/<id>" — порядок набора (SPEC-8 §2.5) */
    (decks || []).forEach(function (raw) {
      var d = expandDeck(raw), key = "deck/" + d.id;
      out[key] = updateSteps((prevAll || {})[key], d.items.map(function (it) { return it.id; }));
    });
    VARIANTS.forEach(function (v) { LEVELS.forEach(function (lv) {
      var cats = stepCategories(content, v, lv);
      Object.keys(cats).forEach(function (c) { var key = v + "/" + lv + "/" + c; out[key] = updateSteps((prevAll || {})[key], cats[c]); });
    }); });
    return out;
  }
  /* ---------- достижения (SPEC-8 §1.3) ----------
   * Хранятся в state.achievements = { "<ключ>": { "25": дата, "50": дата, … } } — это модель
   * Achievement { key, threshold, achievedAt } в компактном виде (пользователь — владелец состояния, у гостя — localStorage).
   * Порог засчитывается один раз; если процент потом упал, значок остаётся. */
  function recordAchievements(ach, key, pc, now) {
    var got = ach[key] || {}, fresh = milestonesReached(pc).filter(function (m) { return !got[m]; });
    if (fresh.length) { fresh.forEach(function (m) { got[m] = now || new Date().toISOString(); }); ach[key] = got; }
    return fresh;
  }
  function achievementList(ach) {
    var out = [];
    Object.keys(ach || {}).forEach(function (key) { Object.keys(ach[key]).forEach(function (t) { out.push({ key: key, threshold: +t, achievedAt: ach[key][t] }); }); });
    return out.sort(function (a, b) { return a.achievedAt < b.achievedAt ? -1 : a.achievedAt > b.achievedAt ? 1 : a.threshold - b.threshold; });
  }
  function mergeAchievements(a, b) {
    var out = JSON.parse(JSON.stringify(a || {}));
    Object.keys(b || {}).forEach(function (key) {
      var o = out[key] || (out[key] = {});
      Object.keys(b[key]).forEach(function (t) { if (!o[t] || b[key][t] < o[t]) o[t] = b[key][t]; });
    });
    return out;
  }
  function later(a, b) { if (!a) return b || null; if (!b) return a; return a > b ? a : b; }
  /* Слияние гостевого прогресса с аккаунтом (§9.2): по каждому элементу — максимум счётчиков и более поздняя дата. */
  function mergeState(account, guest) {
    var out = JSON.parse(JSON.stringify(account || {}));
    out.progress = out.progress || {};
    var gp = (guest && guest.progress) || {};
    Object.keys(gp).forEach(function (k) {
      var a = out.progress[k] || emptyProgress(), g = gp[k];
      out.progress[k] = {
        seen: Math.max(a.seen || 0, g.seen || 0), firstTryOk: Math.max(a.firstTryOk || 0, g.firstTryOk || 0),
        mistakes: Math.max(a.mistakes || 0, g.mistakes || 0), strength: Math.max(a.strength || 0, g.strength || 0),
        lastSeenAt: later(a.lastSeenAt, g.lastSeenAt)
      };
    });
    function union(key, keyFn) {
      var map = {}, list = [];
      (out[key] || []).concat((guest && guest[key]) || []).forEach(function (x) { var k = keyFn(x); if (!map[k]) { map[k] = 1; list.push(x); } });
      out[key] = list;
    }
    union("userExpressions", function (x) { return x.variant + "|" + normalize(x.expression); });
    union("genWords", function (x) { return x.variant + "|" + x.id; });
    union("reports", function (x) { return x.id; });
    union("retellings", function (x) { return x.id; });
    union("genTexts", function (x) { return x.id; });
    union("userWords", function (x) { return x.variant + "|" + String(x.lemma).toLowerCase(); });
    union("testAttempts", function (x) { return x.id; });
    out.lukeStats = out.lukeStats || {};
    var gl = (guest && guest.lukeStats) || {};
    Object.keys(gl).forEach(function (k) { var a = out.lukeStats[k]; if (!a || (gl[k].at || "") > (a.at || "")) out.lukeStats[k] = gl[k]; });
    out.ctxDone = out.ctxDone || {};
    var gd = (guest && guest.ctxDone) || {};
    Object.keys(gd).forEach(function (k) { out.ctxDone[k] = later(out.ctxDone[k], gd[k]); });
    out.verbDone = Object.assign({}, (guest && guest.verbDone) || {}, out.verbDone || {});
    out.achievements = mergeAchievements(out.achievements, guest && guest.achievements);
    /* SPEC-5 §4.4: прогресс книг — ключ book:{id}:ch:{n}:{block}; «сдан» и лучший балл не теряются */
    out.bookProg = out.bookProg || {};
    var gbp = (guest && guest.bookProg) || {};
    Object.keys(gbp).forEach(function (k) {
      var a = out.bookProg[k], g = gbp[k];
      if (!a) { out.bookProg[k] = g; return; }
      var newer = (g.at || "") > (a.at || "") ? g : a;
      out.bookProg[k] = Object.assign({}, a, g, { at: later(a.at, g.at), done: !!(a.done || g.done), passed: !!(a.passed || g.passed),
        best: Math.max(a.best || 0, g.best || 0), last: newer.last != null ? newer.last : (a.last != null ? a.last : g.last) });
    });
    out.ctxViewed = out.ctxViewed || {};
    var gv = (guest && guest.ctxViewed) || {};
    Object.keys(gv).forEach(function (k) {
      var set = {}; (out.ctxViewed[k] || []).concat(gv[k]).forEach(function (x) { set[x] = 1; }); out.ctxViewed[k] = Object.keys(set);
    });
    if (!out.session && guest && guest.session) out.session = guest.session;
    if (!out.settings && guest && guest.settings) out.settings = guest.settings;
    return out;
  }
  function mergeDialogs(a, b) {
    var map = {}, list = [];
    (a || []).concat(b || []).forEach(function (d) { if (!map[d.id]) { map[d.id] = 1; list.push(d); } });
    list.sort(function (x, y) { return (y.createdAt || "").localeCompare(x.createdAt || ""); });
    return list.slice(0, 20);
  }

  /* ---------- diff по словам для экрана разбора ---------- */
  function tokenize(s) { return String(s || "").split(/\s+/).filter(Boolean); }
  function bare(w) { return w.toLowerCase().replace(/[.,!?;:«»"()]/g, ""); }
  function wordDiff(a, b) {
    var x = tokenize(a), y = tokenize(b), m = x.length, n = y.length, i, j;
    var L = []; for (i = 0; i <= m; i++) { L.push(new Array(n + 1).fill(0)); }
    for (i = m - 1; i >= 0; i--) for (j = n - 1; j >= 0; j--)
      L[i][j] = bare(x[i]) === bare(y[j]) ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
    var ops = []; i = 0; j = 0;
    while (i < m && j < n) {
      if (bare(x[i]) === bare(y[j])) { ops.push({ t: "eq", a: x[i], b: y[j] }); i++; j++; }
      else if (L[i + 1][j] >= L[i][j + 1]) { ops.push({ t: "del", a: x[i] }); i++; }
      else { ops.push({ t: "ins", b: y[j] }); j++; }
    }
    while (i < m) ops.push({ t: "del", a: x[i++] });
    while (j < n) ops.push({ t: "ins", b: y[j++] });
    return ops;
  }

  /* ---------- проверка формы ответов ИИ (аналог zod-схем lib/ai/schemas.ts) ---------- */
  function isBool(x) { return typeof x === "boolean"; }
  function isArr(x) { return Array.isArray(x); }
  var AISchemas = {
    checkSentence: function (r) {
      return !!r && isBool(r.correct) && isBool(r.usesTargetWord) && typeof r.corrected === "string" && isArr(r.errors) &&
        r.errors.every(function (e) { return e && typeof e.fragment === "string" && typeof e.fix === "string" && typeof e.explanationRu === "string"; }) &&
        typeof r.commentRu === "string";
    },
    checkExpression: function (r) {
      return !!r && isBool(r.correct) && isBool(r.usesExpression) && isBool(r.usedCorrectly) && typeof r.corrected === "string" && isArr(r.errors) && typeof r.commentRu === "string";
    },
    checkSynonym: function (r) {
      return !!r && isBool(r.correct) && isBool(r.isValidSynonym) && isBool(r.usedOriginalWord) && (r.usedSynonym === null || typeof r.usedSynonym === "string") &&
        typeof r.corrected === "string" && isArr(r.errors) && typeof r.commentRu === "string";
    },
    hint: function (r) { return !!r && isStr(r.hintNo) && typeof r.hintRu === "string"; },
    feedback: function (r) {
      return !!r && r.summary && isArr(r.summary.strengthsRu) && isArr(r.summary.improveRu) && isArr(r.turns) &&
        r.turns.every(function (t) { return t && typeof t.original === "string" && typeof t.corrected === "string" && isArr(t.errors); }) &&
        isArr(r.newExpressions);
    },
    vocab: function (r) { return isArr(r) && r.length > 0 && r.every(function (v) { return v && isStr(v.no) && typeof v.ru === "string"; }); },
    genWords: function (r) { return isArr(r) && r.length > 0; },
    /* пакет (скилл norsk-ai-tutor, check-batch): {items:[{id, correct, corrected, errors, commentRu}]} — форму каждого элемента проверяет batchResults */
    checkBatch: function (r) { return !!r && isArr(r.items); }
  };

  /* ---------- Mix (SPEC-7 §1) ----------
   * buildMixPlan(section, content, level, variant, progress, seed, opts) → {questions, missing}
   * section: ord | verb | setninger; content — развёрнутый контент (expandContent); progress — state.progress ("variant:id[#…]").
   * opts.noAI — без write-sentence (замена из MIX_NOAI). Вопрос: {kind, itemId, el:[id…], lower, …данные для шага}.
   * Всегда MIX_SIZE вопросов, если контента хватает: нехватка одного типа добирается другими (missing — для coverage). */
  var MIX_SIZE = 30;
  var MIX_TABLE = {
    ord: [["ord-choice", 6], ["translate-no-ru", 4], ["translate-ru-no", 3], ["type-word", 3], ["ting-name", 4], ["ting-sentence", 3], ["pairs", 2], ["synonym-find", 4], ["write-sentence", 1]],
    verb: [["verb-sentence", 10], ["verb-choose-form", 6], ["verb-table", 5], ["luke-sentence", 5], ["pairs", 2], ["write-sentence", 2]],
    setninger: [["luke-sentence", 7], ["luketekst", 2], ["uttrykk-gap", 6], ["uttrykk-meaning", 4], ["word-order", 6], ["ord-choice", 3], ["write-sentence", 2]]
  };
  var MIX_NOAI = { ord: "type-word", verb: "verb-sentence", setninger: "uttrykk-gap" };
  var MIX_VERB_LUKE = ["tider", "modal"];
  function mixTable(section, noAI) {
    var t = {};
    MIX_TABLE[section].forEach(function (r) { t[r[0]] = (t[r[0]] || 0) + r[1]; });
    if (noAI && t["write-sentence"]) { t[MIX_NOAI[section]] += t["write-sentence"]; delete t["write-sentence"]; }
    return t;
  }
  /* предложение текста Luketekst с пропуском n: остальные пропуски этого предложения заполнены ответами */
  function lukeSentence(t, n) {
    var mark = "{{" + n + "}}", par = (t.paragraphs || []).find(function (p) { return p.indexOf(mark) >= 0; });
    if (!par) return null;
    var re = new RegExp("[^.!?]*\\{\\{" + n + "\\}\\}[^.!?]*[.!?]*"), m = par.match(re);
    if (!m) return null;
    var text = m[0].replace(mark, "___").replace(/\{\{(\d+)\}\}/g, function (_, k) { return t.answers[k] || "…"; }).trim();
    return { text: text, answer: t.answers[String(n)] };
  }
  function mixOptions(answer, pool, n, rand) {
    var seen = {}, out = [answer]; seen[strictNorm(answer)] = 1;
    shuffle(pool, rand).forEach(function (x) { var k = strictNorm(x); if (x && !seen[k] && out.length < n) { seen[k] = 1; out.push(x); } });
    return out.length >= 2 ? shuffle(out, rand) : null;
  }
  function typeWordAccepted(w) {
    var acc = [w.lemma];
    if (w.pos === "verb") acc.push("å " + w.lemma);
    var keys = Object.keys(w.forms || {});
    if (keys.length) String(w.forms[keys[0]]).split("/").forEach(function (f) { f = f.trim().replace(/!$/, ""); if (f && f !== w.lemma && f.slice(-w.lemma.length) === w.lemma) acc.push(f); });
    return acc.filter(function (a, i) { return acc.indexOf(a) === i; });
  }
  function buildMixPlan(section, content, level, variant, progress, seed, opts) {
    opts = opts || {};
    var rand = rng(seed), want = mixTable(section, opts.noAI);
    var li = LEVELS.indexOf(level), lowLevel = li > 0 ? LEVELS[li - 1] : null;
    /* прогресс по элементу: ключи "variant:id" и "variant:id#часть" складываются */
    var pr = {}, pre = variant + ":";
    Object.keys(progress || {}).forEach(function (k) {
      if (k.indexOf(pre) !== 0) return;
      var id = k.slice(pre.length).split("#")[0], p = progress[k] || {}, a = pr[id] || (pr[id] = { seen: 0, mistakes: 0 });
      a.seen += p.seen || 0; a.mistakes += p.mistakes || 0;
    });
    function status(ids) {
      var st = "new";
      ids.forEach(function (id) { var p = pr[id]; if (p && p.seen) { if (p.mistakes > 0) st = "weak"; else if (st === "new") st = "any"; } });
      return st;
    }
    function pool(coll, lv) { return (content[coll] || []).filter(function (x) { return x.variant === variant && x.level === lv; }); }
    function trOf(w) { return w.translationRu; }
    var cache = {};
    function cands(kind, lv) {
      var key = kind + "|" + lv;
      if (cache[key]) return cache[key];
      var out = [], words = pool("words", lv);
      function add(el, make, strong) { out.push({ kind: kind, el: el, st: status(el), make: make, strong: strong }); }
      if (kind === "ord-choice") words.forEach(function (w) {
        var idx = w.choiceCards.map(function (c, i) { return i; });
        if (section === "setninger") idx = idx.filter(function (i) { return w.choiceCards[i].options.some(function (o) { return o.errorType === "word_order"; }); });
        if (idx.length) add([w.id], function () { var c = idx[Math.floor(rand() * idx.length)]; return { itemId: w.id, card: c, cardId: w.choiceCards[c].id }; });
      });
      else if (kind === "translate-no-ru" || kind === "translate-ru-no") words.forEach(function (w) {
        if (!w.translationRu) return;
        add([w.id], function () {
          var same = words.filter(function (x) { return x.id !== w.id && x.pos === w.pos; }), other = words.filter(function (x) { return x.id !== w.id && x.pos !== w.pos; });
          var noRu = kind === "translate-no-ru", get = noRu ? trOf : function (x) { return x.lemma; };
          var opt = mixOptions(get(w), shuffle(same, rand).concat(shuffle(other, rand)).slice(0, 12).map(get), 4, rand);
          return opt && { itemId: w.id, prompt: noRu ? w.lemma : w.translationRu, options: opt, answer: get(w), isNo: !noRu };
        });
      });
      else if (kind === "type-word") words.forEach(function (w) {
        if (w.translationRu) add([w.id], function () { return { itemId: w.id, prompt: w.translationRu, pos: w.pos, accepted: typeWordAccepted(w) }; });
      });
      else if (kind === "ting-name") pool("ting", lv).forEach(function (t) { add([t.id], function () { return { itemId: t.id }; }); });
      else if (kind === "ting-sentence") pool("ting", lv).forEach(function (t) {
        if ((t.sentences || []).length) add([t.id], function () { var i = Math.floor(rand() * t.sentences.length); return { itemId: t.id, sent: i, sentenceId: t.sentences[i].id || t.id + "-s" + (i + 1) }; });
      });
      else if (kind === "synonym-find") pool("synonyms", lv).forEach(function (g) {
        if (g.findTasks.length) add([g.id], function () { var i = Math.floor(rand() * g.findTasks.length); return { itemId: g.id, task: i, taskId: g.findTasks[i].id }; });
      });
      else if (kind === "pairs") {
        var src = section === "verb" ? pool("verbs", lv) : words.filter(function (w) { return w.translationRu; });
        /* пары «инфинитив ↔ preteritum» лучше на сильных глаголах, но только если их хватает и на остальные вопросы Mix */
        if (section === "verb") { var st = src.filter(function (v) { return v.type !== "weak"; }); if (st.length >= 15) src = st; }
        /* группы по 5 из трёх разных перемешиваний: если один элемент уже занят, найдётся другая группа */
        var sh = [].concat(shuffle(src, rand).slice(0, src.length - src.length % 5), shuffle(src, rand).slice(0, src.length - src.length % 5), shuffle(src, rand).slice(0, src.length - src.length % 5));
        for (var i = 0; i + 5 <= sh.length; i += 5) (function (g) {
          add(g.map(function (x) { return x.id; }), function () {
            return { itemIds: g.map(function (x) { return x.id; }), pairs: g.map(function (x) {
              return section === "verb" ? { id: x.id, left: x.forms.infinitiv[0], right: x.forms.preteritum[0] } : { id: x.id, left: x.lemma, right: x.translationRu };
            }) };
          }, section === "verb" ? g.filter(function (v) { return v.type !== "weak"; }).length >= 3 : undefined);
        })(sh.slice(i, i + 5));
      }
      else if (kind === "verb-sentence" || kind === "verb-choose-form") pool("verbs", lv).forEach(function (v) {
        var ok = v.sentences.map(function (s, i) { return i; }).filter(function (i) { return kind === "verb-sentence" || v.sentences[i].options.length >= 2; });
        if (ok.length) add([v.id], function () {
          var i = ok[Math.floor(rand() * ok.length)], s = v.sentences[i], q = { itemId: v.id, sent: i, sentenceId: s.id };
          if (kind === "verb-choose-form") { q.prompt = s.text; q.options = shuffle(s.options.slice(), rand); q.answer = s.answer[0]; q.accepted = s.answer; q.isNo = true; q.explain = s.explanationRu; }
          return q;
        }, v.type !== "weak");
      });
      else if (kind === "verb-table") pool("verbs", lv).forEach(function (v) { add([v.id], function () { return { itemId: v.id, given: VCOLS[Math.floor(rand() * 4)] }; }, v.type !== "weak"); });
      else if (kind === "luke-sentence") pool("luke", lv).forEach(function (t) {
        if (section === "verb" && MIX_VERB_LUKE.indexOf(t.topicId) < 0) return;
        lukeGaps(t).forEach(function (n) {
          add([t.id], function () {
            var s = lukeSentence(t, n); if (!s || !s.answer) return null;
            var opt = mixOptions(s.answer, t.bank.concat(t.distractors), 4, rand);
            return opt && { itemId: t.id, gap: n, prompt: s.text, options: opt, answer: s.answer, isNo: true, explain: t.explanationsRu[n] || null };
          });
        });
      });
      else if (kind === "luketekst") pool("luke", lv).forEach(function (t) { var n = lukeGaps(t).length; if (n >= 4 && n <= 5) add([t.id], function () { return { itemId: t.id }; }); });
      else if (kind === "uttrykk-gap") pool("expressions", lv).forEach(function (e) {
        if (e.gaps.length) add([e.id], function () { var i = Math.floor(rand() * e.gaps.length); return { itemId: e.id, gap: i, gapId: e.gaps[i].id }; });
      });
      else if (kind === "uttrykk-meaning") { var ex = pool("expressions", lv); ex.forEach(function (e) {
        if (e.meaningRu) add([e.id], function () {
          var opt = mixOptions(e.meaningRu, ex.filter(function (x) { return x.id !== e.id; }).map(function (x) { return x.meaningRu; }), 4, rand);
          return opt && { itemId: e.id, prompt: e.expression, options: opt, answer: e.meaningRu, isNo: false, explain: e.usageRu || null };
        });
      }); }
      else if (kind === "word-order") pool("wordOrder", lv).forEach(function (t) { add([t.id], function () { return { itemId: t.id }; }); });
      else if (kind === "write-sentence") {
        if (section === "setninger") pool("expressions", lv).forEach(function (e) { add([e.id], function () { return { itemId: e.id, target: { kind: "expression", id: e.id } }; }); });
        else words.filter(function (w) { return section !== "verb" || w.pos === "verb"; }).forEach(function (w) { add([w.id], function () { return { itemId: w.id, target: { kind: "word", id: w.id } }; }); });
      }
      return (cache[key] = out);
    }
    /* opts.stock: сколько разных элементов есть для каждого типа на уровне (для отчёта «запас ×3», скилл norsk-content-author) */
    if (opts.stock) {
      var stock = {};
      Object.keys(want).forEach(function (k) {
        var list = cands(k, level), ids = {};
        list.forEach(function (c) { ids[c.el.join(",")] = 1; });
        stock[k] = { have: k === "pairs" ? list.length : Object.keys(ids).length, need: want[k] * 3 };
      });
      return { stock: stock };
    }
    var uses = {}, usedKind = {}, verbQ = 0, strongQ = 0;
    function free(c) { return c.el.every(function (id) { return (uses[id] || 0) < 2 && !usedKind[c.kind + "|" + id]; }); }
    function pick(kind, lv) {
      if (!lv) return null;
      var list = cands(kind, lv).filter(free);
      if (!list.length) return null;
      if (section === "verb" && list[0].strong !== undefined && strongQ * 2 <= verbQ) { var s = list.filter(function (c) { return c.strong; }); if (s.length) list = s; }
      var r = rand(), order = r < 0.5 ? ["new", "weak", "any"] : r < 0.8 ? ["weak", "new", "any"] : [null];
      for (var oi = 0; oi < order.length; oi++) {
        var b = order[oi] ? list.filter(function (c) { return c.st === order[oi]; }) : list;
        while (b.length) {
          var j = Math.floor(rand() * b.length), c = b[j], q = c.make();
          if (q) {
            c.el.forEach(function (id) { uses[id] = (uses[id] || 0) + 1; usedKind[c.kind + "|" + id] = 1; });
            if (c.strong !== undefined) { verbQ++; if (c.strong) strongQ++; }
            q.kind = kind; q.el = c.el.slice(); q.lower = lv !== level; q.level = lv;
            return q;
          }
          b.splice(j, 1);
        }
      }
      return null;
    }
    var kinds = Object.keys(want), slots = [];
    kinds.forEach(function (k) { for (var i = 0; i < want[k]; i++) slots.push(k); });
    slots = shuffle(slots, rand);
    var lowQuota = lowLevel ? Math.round(MIX_SIZE * 0.2) : 0, lowUsed = 0, qs = [], missing = {};
    slots.forEach(function (k, i) {
      var left = slots.length - i, needLow = lowQuota - lowUsed;
      var tryLow = needLow > 0 && (left <= needLow || rand() < 0.25);
      var q = pick(k, tryLow ? lowLevel : level) || pick(k, tryLow ? level : (needLow > 0 ? lowLevel : null));
      if (q) { if (q.lower) lowUsed++; qs.push(q); } else missing[k] = (missing[k] || 0) + 1;
    });
    /* добор: другие типы по кругу (кроме ИИ-заданий) */
    var fill = kinds.filter(function (k) { return k !== "write-sentence"; }), fi = 0, idle = 0;
    while (qs.length < MIX_SIZE && idle < fill.length * 2) {
      var k = fill[fi++ % fill.length], q = pick(k, level) || pick(k, lowLevel);
      if (q) { qs.push(q); idle = 0; } else idle++;
    }
    /* порядок: каждый раз тип с наибольшим остатком, но не тот же, что только что был */
    var byKind = {};
    qs.forEach(function (q) { (byKind[q.kind] = byKind[q.kind] || []).push(q); });
    var ordered = [], prev = null;
    while (ordered.length < qs.length) {
      var ks = shuffle(Object.keys(byKind).filter(function (k) { return byKind[k].length; }), rand);
      ks.sort(function (a, b) { return byKind[b].length - byKind[a].length; });
      var nk = ks.find(function (k) { return k !== prev; }) || ks[0];
      ordered.push(byKind[nk].shift()); prev = nk;
    }
    return { questions: ordered, missing: missing };
  }
  /* ---------- личные наборы (SPEC-7 §3.2) ----------
   * raw: {deckId, title, variant, note, items:[{type, word, ru, pos?, note?, forms?, id?, linkedItemId?, explanationRu?, examples?, meaningOptions?, gaps?}]}
   * id элемента: свой или deckId + "-" + type + "-" + slug(word) (стабилен, пока слово не меняется; повтор получает -2, -3). */
  var DECK_TYPES = ["word", "verb", "expression"];
  function expandDeck(raw) {
    var id = raw.deckId || raw.id, seen = {};
    var items = (raw.items || []).map(function (it) {
      var base = it.id || (id + "-" + it.type + "-" + slug(String(it.word || "").replace(/^å\s+/, ""))), iid = base, k = 2;
      while (seen[iid]) iid = base + "-" + (k++);
      seen[iid] = 1;
      return { id: iid, type: it.type, word: it.word, ru: it.ru, pos: it.pos || (it.type === "verb" ? "verb" : null), note: it.note || null,
        forms: it.forms || null, linkedItemId: it.linkedItemId || null, explanationRu: it.explanationRu || "", examples: it.examples || [],
        meaningOptions: it.meaningOptions || [], gaps: it.gaps || [] };
    });
    return { id: id, title: raw.title || id, variant: raw.variant || "bokmal", note: raw.note || "", processed: !!raw.processed, items: items };
  }
  /* все формы элемента набора плоским списком (для проверки ответов пропусков у глаголов) */
  function deckItemForms(it) {
    var out = [];
    function add(f) { String(f).split("/").forEach(function (x) { x = strictNorm(x); if (x) out.push(x); }); }
    if (Array.isArray(it.forms)) it.forms.forEach(add);
    else if (it.forms) Object.keys(it.forms).forEach(function (k) { [].concat(it.forms[k]).forEach(add); });
    return out;
  }
  function validateDeck(d, errs) {
    var p = "deck " + d.id + ": ";
    if (!isStr(d.id) || !/^[a-z0-9-]+$/.test(d.id)) errs.push(p + "id только из a–z, 0–9 и «-»");
    if (!isStr(d.title)) errs.push(p + "нет title");
    if (VARIANTS.indexOf(d.variant) < 0) errs.push(p + "неверный variant");
    if (!d.items.length) errs.push(p + "нет элементов");
    d.items.forEach(function (it) {
      var q = p + it.id + ": ";
      if (DECK_TYPES.indexOf(it.type) < 0) errs.push(q + "type должен быть word, verb или expression");
      if (!isStr(it.word) || !isStr(it.ru)) errs.push(q + "нет word или ru");
      if (it.type === "verb" && (!it.forms || !it.forms.infinitiv || !it.forms.presens || !it.forms.preteritum || !it.forms.perfektum)) errs.push(q + "у глагола нужны infinitiv, presens, preteritum, perfektum");
      if (!d.processed) return;
      /* обработанный набор (SPEC-7 §3.2): объяснение, примеры, 3 неверных значения, пропуски у слов и глаголов */
      if (!isStr(it.explanationRu)) errs.push(q + "нет explanationRu");
      if (!it.examples.length || it.examples.length > 2 || it.examples.some(function (e) { return !isStr(e.no) || !isStr(e.ru); })) errs.push(q + "нужно 1–2 примера {no, ru}");
      var mo = it.meaningOptions.map(strictNorm);
      if (mo.length !== 3 || mo.some(function (m, i) { return !m || mo.indexOf(m) !== i || m === strictNorm(it.ru); })) errs.push(q + "meaningOptions: ровно 3 разных неверных перевода");
      if (it.type === "expression") return;
      if (it.gaps.length < 2 || it.gaps.length > 3) errs.push(q + "пропусков должно быть 2–3");
      var forms = deckItemForms(it), gids = {};
      it.gaps.forEach(function (g) {
        var gq = q + g.id + ": ";
        if (!isStr(g.id) || gids[g.id]) errs.push(gq + "id пропуска пустой или повторяется"); gids[g.id] = 1;
        if ((String(g.sentence).match(/____/g) || []).length !== 1) errs.push(gq + "нужно ровно одно ____");
        if (!Array.isArray(g.accepted) || !g.accepted.length) errs.push(gq + "пустой accepted");
        else if (it.type === "verb") g.accepted.forEach(function (a) { if (forms.indexOf(strictNorm(a)) < 0) errs.push(gq + "«" + a + "» нет среди форм глагола"); });
      });
    });
  }
  function deckCounts(d) {
    var c = { word: 0, verb: 0, expression: 0 }; d.items.forEach(function (it) { c[it.type] = (c[it.type] || 0) + 1; }); return c;
  }
  function deckGroups(d, size) {
    size = size || 8; var out = [];
    for (var i = 0; i < d.items.length; i += size) out.push(d.items.slice(i, i + size));
    return out;
  }
  /* ---------- маршрут личного набора (SPEC-7 §3.3–3.4) ----------
   * Шаги — single: true, mod: "deck"; данные выбора значения и пар лежат в самом шаге (mcq, pairs). */
  function deckMeaningStep(it, rand) {
    return { type: "mcq", mod: "deck", single: true, itemId: it.id, eyebrow: "Выбери значение", prompt: it.word, promptNo: true,
      options: shuffle([it.ru].concat(it.meaningOptions.slice(0, 3)), rand), answer: it.ru, isNo: false, explain: it.note || null,
      label: it.word + " → " + it.ru, kindRu: "значение" };
  }
  function deckPairsStep(list) {
    return { type: "pairs", single: true, itemId: "pairs:" + list.map(function (it) { return it.id; }).join(","), kindRu: "найди пару",
      pairs: list.map(function (it) { return { id: it.id, left: it.word, right: it.ru }; }), label: list.map(function (it) { return it.word; }).join(", ") };
  }
  /* два раунда пар по 5–6: второй — оставшиеся элементы плюс часть первого */
  function deckPairRounds(items, rand) {
    if (items.length < 2) return [];
    var sh = shuffle(items, rand), size = Math.min(6, sh.length), r1 = sh.slice(0, size), rest = sh.slice(size);
    var r2 = rest.concat(shuffle(r1, rand)).slice(0, size);
    return [deckPairsStep(r1), deckPairsStep(r2)];
  }
  /* Группа: знакомство + выбор значения по порядку → пропуски (глагол — 2 разных времени) и таблица форм вперемешку →
   * 2 раунда «Найди пару» → своё предложение (пакетная проверка в конце). opts: {intro:false, write:false} — для «Повторить слабые». */
  function buildDeckSession(items, seed, opts) {
    opts = opts || {};
    var rand = rng(seed), steps = [], practice = [];
    items.forEach(function (it) {
      if (opts.intro !== false) steps.push({ type: "dintro", mod: "deck", single: true, itemId: it.id, kindRu: "знакомство" });
      steps.push(deckMeaningStep(it, rand));
    });
    items.forEach(function (it) {
      if (it.type === "expression") return;
      shuffle(it.gaps.map(function (g, i) { return i; }), rand).slice(0, it.type === "verb" ? 2 : 1).forEach(function (i) {
        practice.push({ type: "dgap", mod: "deck", single: true, itemId: it.id, gap: i, kindRu: "пропуск" });
      });
      if (it.type === "verb") practice.push({ type: "vtable", mod: "deck", single: true, itemId: it.id, given: "infinitiv", kindRu: "таблица форм" });
    });
    steps = steps.concat(shuffle(practice, rand), deckPairRounds(items, rand));
    if (opts.write !== false) items.forEach(function (it) {
      steps.push({ type: it.type === "expression" ? "compose" : "produce", mod: "deck", single: true, itemId: it.id, kindRu: "своё предложение" });
    });
    return steps;
  }
  /* «Пары по всему набору»: rounds раундов по 6 случайных элементов, новые и слабые — вперёд */
  function deckProgress(progress, variant) {
    var pr = {}, pre = variant + ":";
    Object.keys(progress || {}).forEach(function (k) {
      if (k.indexOf(pre) !== 0) return;
      var id = k.slice(pre.length).split("#")[0], p = progress[k] || {}, a = pr[id] || (pr[id] = { seen: 0, mistakes: 0 });
      a.seen += p.seen || 0; a.mistakes += p.mistakes || 0;
    });
    return pr;
  }
  function deckWeak(deck, progress) { var pr = deckProgress(progress, deck.variant); return deck.items.filter(function (it) { return pr[it.id] && pr[it.id].mistakes > 0; }); }
  function buildDeckPairs(deck, progress, seed, rounds) {
    var rand = rng(seed), pr = deckProgress(progress, deck.variant);
    function rank(it) { var p = pr[it.id]; return !p || !p.seen ? 0 : p.mistakes > 0 ? 1 : 2; }
    var order = shuffle(deck.items, rand).sort(function (a, b) { return rank(a) - rank(b); }), out = [];
    for (var r = 0; r < (rounds || 5) && order.length >= 2; r++) {
      var take = order.slice(r * 6, r * 6 + 6);
      if (take.length < 5) take = take.concat(shuffle(order.slice(0, r * 6), rand)).slice(0, Math.min(6, order.length));
      out.push(deckPairsStep(shuffle(take, rand)));
    }
    return out;
  }
  /* «Mix по набору»: 30 вопросов всех типов маршрута по случайным элементам (приоритет и ограничения — как в Mix §1.1). */
  var DECK_MIX_TABLE = [["meaning", 9], ["gap", 10], ["table", 4], ["pairs", 3], ["write", 2]];
  function buildDeckMix(deck, progress, seed, opts) {
    opts = opts || {};
    var rand = rng(seed), pr = deckProgress(progress, deck.variant), want = {};
    DECK_MIX_TABLE.forEach(function (r) { want[r[0]] = r[1]; });
    if (opts.noAI) { want.gap += want.write; delete want.write; }
    function st(ids) { var s = "new"; ids.forEach(function (id) { var p = pr[id]; if (p && p.seen) { if (p.mistakes > 0) s = "weak"; else if (s === "new") s = "any"; } }); return s; }
    var cands = { meaning: [], gap: [], table: [], pairs: [], write: [] };
    deck.items.forEach(function (it) {
      cands.meaning.push({ el: [it.id], make: function () { return deckMeaningStep(it, rand); } });
      it.gaps.forEach(function (g, i) { cands.gap.push({ el: [it.id], make: function () { return { type: "dgap", mod: "deck", single: true, itemId: it.id, gap: i, kindRu: "пропуск" }; } }); });
      if (it.type === "verb") cands.table.push({ el: [it.id], make: function () { return { type: "vtable", mod: "deck", single: true, itemId: it.id, given: "infinitiv", kindRu: "таблица форм" }; } });
      cands.write.push({ el: [it.id], make: function () { return { type: it.type === "expression" ? "compose" : "produce", mod: "deck", single: true, itemId: it.id, kindRu: "своё предложение" }; } });
    });
    var sh = shuffle(deck.items, rand);
    for (var i = 0; i + 5 <= sh.length; i += 5) (function (g) { cands.pairs.push({ el: g.map(function (x) { return x.id; }), make: function () { return deckPairsStep(g); } }); })(sh.slice(i, i + 5));
    Object.keys(cands).forEach(function (k) { cands[k].forEach(function (c) { c.st = st(c.el); }); });
    var uses = {}, usedKind = {}, out = [];
    function pick(kind) {
      var list = (cands[kind] || []).filter(function (c) { return c.el.every(function (id) { return (uses[id] || 0) < 2 && !usedKind[kind + "|" + id]; }); });
      if (!list.length) return null;
      var r = rand(), order = r < 0.5 ? ["new", "weak", "any"] : r < 0.8 ? ["weak", "new", "any"] : [null];
      for (var oi = 0; oi < order.length; oi++) {
        var b = order[oi] ? list.filter(function (c) { return c.st === order[oi]; }) : list;
        if (b.length) { var c = b[Math.floor(rand() * b.length)]; c.el.forEach(function (id) { uses[id] = (uses[id] || 0) + 1; usedKind[kind + "|" + id] = 1; }); var s = c.make(); s.mixKind = kind; return s; }
      }
      return null;
    }
    var kinds = Object.keys(want), slots = [];
    kinds.forEach(function (k) { for (var j = 0; j < want[k]; j++) slots.push(k); });
    shuffle(slots, rand).forEach(function (k) { var s = pick(k); if (s) out.push(s); });
    var fill = kinds.filter(function (k) { return k !== "write"; }), fi = 0, idle = 0;
    while (out.length < MIX_SIZE && idle < fill.length * 2) { var s2 = pick(fill[fi++ % fill.length]); if (s2) { out.push(s2); idle = 0; } else idle++; }
    var byKind = {}, ordered = [], prev = null;
    out.forEach(function (s) { (byKind[s.mixKind] = byKind[s.mixKind] || []).push(s); });
    while (ordered.length < out.length) {
      var ks = shuffle(Object.keys(byKind).filter(function (k) { return byKind[k].length; }), rand);
      ks.sort(function (a, b) { return byKind[b].length - byKind[a].length; });
      var nk = ks.find(function (k) { return k !== prev; }) || ks[0]; ordered.push(byKind[nk].shift()); prev = nk;
    }
    return ordered;
  }
  /* SPEC-7 §2: «Alle ordklasser (Mix)» — n слов всех частей речи: ~40% сущ., ~25% глаголы, ~15% прил., ~20% остальные.
   * words — уже отобранные по варианту и уровню; приоритет как в Mix (новые ~50%, слабые ~30%, любые ~20%);
   * нехватка в одной группе добирается из других. Возвращает слова в случайном порядке. */
  var MIX_POS = [["substantiv", 0.4], ["verb", 0.25], ["adjektiv", 0.15], ["*", 0.2]];
  function pickMixWords(words, n, progress, variant, seed) {
    var rand = rng(seed), pre = variant + ":";
    function st(w) { var p = (progress || {})[pre + w.id]; return !p || !p.seen ? "new" : p.mistakes > 0 ? "weak" : "any"; }
    function grp(w) { return MIX_POS.some(function (g) { return g[0] === w.pos; }) ? w.pos : "*"; }
    var groups = {}, quota = {}, left = n;
    MIX_POS.forEach(function (g) { groups[g[0]] = shuffle(words.filter(function (w) { return grp(w) === g[0]; }), rand); });
    MIX_POS.forEach(function (g, i) { quota[g[0]] = i === MIX_POS.length - 1 ? left : Math.round(n * g[1]); left -= quota[g[0]]; });
    var out = [];
    function take(g) {
      var list = groups[g]; if (!list.length) return false;
      var r = rand(), order = r < 0.5 ? ["new", "weak", "any"] : r < 0.8 ? ["weak", "new", "any"] : [null];
      for (var i = 0; i < order.length; i++) {
        var j = order[i] ? list.findIndex(function (w) { return st(w) === order[i]; }) : 0;
        if (j >= 0) { out.push(list.splice(j, 1)[0]); return true; }
      }
      return false;
    }
    MIX_POS.forEach(function (g) { for (var k = 0; k < quota[g[0]]; k++) take(g[0]); });
    for (var gi = 0, idle = 0; out.length < n && idle < MIX_POS.length; gi++) { if (take(MIX_POS[gi % MIX_POS.length][0])) idle = 0; else idle++; }
    return shuffle(out, rand);
  }
  function buildMix(section, content, level, variant, progress, seed, opts) { return buildMixPlan(section, content, level, variant, progress, seed, opts).questions; }
  /* coverage: сколько вопросов каждого типа не хватает для Mix уровня (без прогресса, по нескольким seed) */
  function mixCoverage(content, level, variant) {
    var out = {};
    Object.keys(MIX_TABLE).forEach(function (sec) {
      var plan = buildMixPlan(sec, content, level, variant, {}, 1, {});
      out[sec] = { total: plan.questions.length, missing: plan.missing };
    });
    return out;
  }

  /* ---------- «Найди пару» (SPEC-7 §3.5) ----------
   * items: [{id, left, right}] — 5–6 пар. Состояние — простой объект, его можно хранить в ui.
   * Левая колонка в исходном порядке, правая перемешана (не совпадает с левой, если пар больше одной).
   * Пара засчитывается по тексту правой части: одинаковые переводы у двух слов взаимозаменяемы. */
  function pairsInit(items, seed) {
    var ids = items.map(function (it) { return it.id; }), right = ids.slice(), rand = rng(seed);
    for (var n = 0; n < 6; n++) { right = shuffle(ids, rand); if (ids.length < 2 || right.some(function (id, i) { return id !== ids[i]; })) break; }
    return { items: items.map(function (it) { return { id: it.id, left: it.left, right: it.right }; }), left: ids, right: right,
      matched: {}, usedRight: {}, sel: null, mistakes: 0, missed: {}, filled: {}, gaveUp: false, last: null };
  }
  function pairsItem(st, id) { for (var i = 0; i < st.items.length; i++) if (st.items[i].id === id) return st.items[i]; return null; }
  /* side: "L" | "R". Возвращает st с полем last: {kind: "select"|"match"|"miss"|"ignore", l, r}. */
  function pairsPick(st, side, id) {
    st.last = { kind: "ignore" };
    if (st.gaveUp || pairsDone(st)) return st;
    if (side === "L" ? st.matched[id] : st.usedRight[id]) return st;
    if (!st.sel || st.sel.side === side) { st.sel = { side: side, id: id }; st.last = { kind: "select" }; return st; }
    var l = side === "L" ? id : st.sel.id, r = side === "R" ? id : st.sel.id;
    st.sel = null;
    var li = pairsItem(st, l), ri = pairsItem(st, r);
    if (li && ri && normalize(li.right) === normalize(ri.right)) {
      st.matched[l] = r; st.usedRight[r] = true; st.last = { kind: "match", l: l, r: r };
    } else { st.mistakes++; st.missed[l] = true; st.last = { kind: "miss", l: l, r: r }; }
    return st;
  }
  function pairsDone(st) { return st.left.every(function (id) { return !!st.matched[id]; }); }
  /* «Показать ответ»: соединяет все оставшиеся пары. */
  function pairsGiveUp(st) {
    var freeR = st.right.filter(function (r) { return !st.usedRight[r]; });
    st.left.forEach(function (l) {
      if (st.matched[l]) return;
      var li = pairsItem(st, l), k = freeR.findIndex(function (r) { return normalize(pairsItem(st, r).right) === normalize(li.right); });
      var r = k >= 0 ? freeR.splice(k, 1)[0] : freeR.shift();
      st.matched[l] = r; st.usedRight[r] = true; st.missed[l] = true; st.filled[l] = true;
    });
    st.gaveUp = true; st.sel = null; return st;
  }
  /* Итог раунда: с первой попытки — только если не было ни одной ошибки и ученик не сдавался; ключи прогресса по каждому элементу. */
  function pairsResult(st) {
    return { firstOk: !st.gaveUp && st.mistakes === 0, keys: st.left.map(function (id) { return { k: id, ok: !st.missed[id] && !st.gaveUp }; }) };
  }

  /* ---------- экономия ИИ (SPEC-6) ---------- */
  /* Версия промптов входит в ключ кэша: поменял промпт — подними число, старый кэш перестанет совпадать. */
  var AI_PROMPT_VERSION = 2;
  function hashStr(s) {
    var h1 = 0x811c9dc5, h2 = 0x9747b28c; s = String(s);
    for (var i = 0; i < s.length; i++) {
      var c = s.charCodeAt(i);
      h1 = Math.imul(h1 ^ c, 16777619); h2 = Math.imul(h2 ^ c, 2246822507); h2 ^= h2 >>> 13;
    }
    return (h1 >>> 0).toString(36) + (h2 >>> 0).toString(36);
  }
  /* §2.2: ключ = task + itemId + variant + level + язык объяснений + нормализованный ответ + версия промпта. */
  function aiCacheKey(task, itemId, variant, level, answer, lang) {
    return "v" + AI_PROMPT_VERSION + "-" + String(task).replace(/[^a-z0-9]/gi, "") + "-" + hashStr([task, itemId, variant, level, lang || "ru", normalize(answer)].join("|"));
  }
  /* §2.1: бесплатная проверка до ИИ. o: {maxLen, has(text)->bool|null, missingMsg, examples:[string], original(text)->bool, originalMsg}.
   * Возвращает null — нужен ИИ; иначе {kind, msg, ok?}: kind "input" — просто сообщение (попытка не считается),
   * "wrong" — точно неверно, "correct" — совпало с готовым примером. */
  function precheckSentence(text, o) {
    o = o || {};
    var t = String(text || "").trim();
    if (!t) return { kind: "input", msg: "Напиши предложение" };
    if (o.maxLen && t.length > o.maxLen) return { kind: "input", msg: "Слишком длинно — до " + o.maxLen + " символов" };
    if (sentenceWords(t).length < 3) return { kind: "input", msg: "Нужно предложение хотя бы из 3 слов" };
    if (o.original && o.original(t)) return { kind: "wrong", ok: false, msg: o.originalMsg || "Нужен синоним, а не то же слово." };
    if (o.has && o.has(t) === false) return { kind: "wrong", ok: false, msg: o.missingMsg || "Нет нужного слова." };
    var n = normalize(t);
    if ((o.examples || []).some(function (ex) { return ex && normalize(ex) === n; })) return { kind: "correct", ok: true, msg: "Совпадает с готовым примером — верно." };
    return null;
  }
  /* Разбор пакетного ответа: на каждый отправленный id — результат или null («не проверено»). Ошибка одного элемента не ломает остальные. */
  function batchResults(ids, r) {
    var by = {};
    (r && isArr(r.items) ? r.items : []).forEach(function (it) {
      if (!it || it.id == null || !isBool(it.correct)) return;
      by[String(it.id)] = {
        correct: it.correct,
        corrected: typeof it.corrected === "string" ? it.corrected : "",
        errors: isArr(it.errors) ? it.errors.filter(function (e) { return e && typeof e.fragment === "string" && typeof e.fix === "string"; })
          .map(function (e) { return { fragment: e.fragment, fix: e.fix, type: typeof e.type === "string" ? e.type : "", explanationRu: typeof e.explanationRu === "string" ? e.explanationRu : "" }; }) : [],
        commentRu: typeof it.commentRu === "string" ? it.commentRu : ""
      };
    });
    return ids.map(function (id) { return by[String(id)] || null; });
  }
  /* §2.4: окно диалога — последние n реплик; первая реплика окна не может быть «пустой». */
  function dialogWindow(history, n) { return history.length <= n ? history.slice() : history.slice(history.length - n); }
  /* §2.6: лимит на сегодня. usage {date, count}; limit — число. */
  function aiLimitLeft(usage, limit, day) { var c = usage && usage.date === day ? usage.count || 0 : 0; return Math.max(0, limit - c); }
  /* Сводка журнала вызовов для /admin/ai: logs — [{t, task, inLen, outLen, ms, cached}] из всех пользователей. */
  function aiUsageSummary(logs, now) {
    var day = new Date(now).toISOString().slice(0, 10), weekAgo = now - 7 * 864e5;
    var s = { today: 0, week: 0, cachedWeek: 0, byTask: {} };
    logs.forEach(function (e) {
      var t = Date.parse(e.t); if (!(t >= weekAgo)) return;
      s.week++; if (e.cached) s.cachedWeek++;
      if (String(e.t).slice(0, 10) === day) s.today++;
      var b = s.byTask[e.task] || (s.byTask[e.task] = { calls: 0, cached: 0, chars: 0 });
      b.calls++; if (e.cached) b.cached++; else b.chars += (e.inLen || 0) + (e.outLen || 0);
    });
    s.top = Object.keys(s.byTask).map(function (k) { return { task: k, calls: s.byTask[k].calls, cached: s.byTask[k].cached, chars: s.byTask[k].chars }; })
      .sort(function (a, b) { return b.chars - a.chars; });
    s.hitRate = s.week ? Math.round(100 * s.cachedWeek / s.week) : 0;
    return s;
  }

  var api = {
    VARIANTS: VARIANTS, LEVELS: LEVELS, POS: POS, ERROR_TYPES: ERROR_TYPES,
    rng: rng, shuffle: shuffle, slug: slug,
    expandWord: expandWord, expandExpression: expandExpression, expandContent: expandContent,
    validateWord: validateWord, validateExpression: validateExpression, validateContent: validateContent,
    normalize: normalize, checkGapStrict: checkGapStrict, checkStrict: checkGapStrict, charDiff: charDiff,
    expandLuke: expandLuke, validateLuke: validateLuke, lukeGaps: lukeGaps,
    expandVerb: expandVerb, validateVerb: validateVerb, verbCheckCell: verbCheckCell, buildVerbSession: buildVerbSession, buildVerbErrorRound: buildVerbErrorRound, VCOLS: VCOLS,
    expandTing: expandTing, validateTing: validateTing, tingAnswers: tingAnswers, buildTingSession: buildTingSession, wordForms: wordForms, containsTargetWord: containsTargetWord,
    containsExpression: containsExpression, checkSynonymOffline: checkSynonymOffline, sentenceWords: sentenceWords,
    tokenizeText: tokenizeText, joinTokens: joinTokens, expandText: expandText, validateText: validateText, textWordCount: textWordCount, TEXT_LEN: TEXT_LEN,
    expandSynGroup: expandSynGroup, validateSynGroup: validateSynGroup,
    buildOrdSession: buildOrdSession, buildUttrykkSession: buildUttrykkSession, buildSynSession: buildSynSession, buildErrorRound: buildErrorRound,
    emptyProgress: emptyProgress, applyResult: applyResult,
    MILESTONES: MILESTONES, percentOf: percentOf, sumProgress: sumProgress, milestonesReached: milestonesReached,
    progressIndex: progressIndex, isMastered: isMastered, masteredProgress: masteredProgress,
    STEP_SIZE: STEP_SIZE, updateSteps: updateSteps, stepCategories: stepCategories, buildAllSteps: buildAllSteps,
    recordAchievements: recordAchievements, achievementList: achievementList, mergeAchievements: mergeAchievements, mergeState: mergeState, mergeDialogs: mergeDialogs,
    wordDiff: wordDiff, AISchemas: AISchemas,
    AI_PROMPT_VERSION: AI_PROMPT_VERSION, hashStr: hashStr, aiCacheKey: aiCacheKey, precheckSentence: precheckSentence, batchResults: batchResults,
    dialogWindow: dialogWindow, aiLimitLeft: aiLimitLeft, aiUsageSummary: aiUsageSummary,
    MIX_SIZE: MIX_SIZE, MIX_TABLE: MIX_TABLE, mixTable: mixTable, lukeSentence: lukeSentence, buildMixPlan: buildMixPlan, buildMix: buildMix, mixCoverage: mixCoverage, pickMixWords: pickMixWords,
    expandDeck: expandDeck, validateDeck: validateDeck, deckItemForms: deckItemForms,
    buildDeckSession: buildDeckSession, buildDeckPairs: buildDeckPairs, buildDeckMix: buildDeckMix, deckWeak: deckWeak, deckProgress: deckProgress, deckCounts: deckCounts, deckGroups: deckGroups,
    pairsInit: pairsInit, pairsPick: pairsPick, pairsDone: pairsDone, pairsGiveUp: pairsGiveUp, pairsResult: pairsResult,
    expandWordOrder: expandWordOrder, checkWordOrder: checkWordOrder, validateWordOrder: validateWordOrder, shuffleWordOrder: shuffleWordOrder, woSentence: woSentence
  };
  root.NTLogic = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof window !== "undefined" ? window : globalThis);

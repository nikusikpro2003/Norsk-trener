/* Norsk Trener — раздел «Bøker» (SPEC-5): модели Book / BookChapter / ExerciseRef / WordOrderTask и их валидация.
 * Чистая логика без DOM, подключается после logic.js. Данные книг — window.NT_BOOKS_RAW (собирает build-books.ps1).
 * Код не знает ничего о конкретной книге: вторая книга = новая папка content/books/{bookId}/. */
(function (root) {
  "use strict";
  var L = root.NTLogic;
  var slug = L.slug;
  function isStr(x) { return typeof x === "string" && x.trim().length > 0; }
  function isArr(x) { return Array.isArray(x); }

  /* ---------- типы заданий (SPEC-5 §4.2) ---------- */
  /* field — имя поля со списком id; coll — где искать: общая база (bokmål) или задания книги */
  var REF_TYPES = {
    "ord-learn": { field: "itemIds", coll: "items" },
    "ting-match": { field: "itemIds", coll: "ting" },
    "ting-name": { field: "itemIds", coll: "ting" },
    "ting-sentence": { field: "itemIds", coll: "ting" },
    "verb-sentences": { field: "verbIds", coll: "verbs" },
    "verb-table": { field: "verbIds", coll: "verbs" },
    "luketekst": { field: "ids", coll: "luke" },
    "choice": { field: "cardIds", coll: "choice" },
    "uttrykk": { field: "expressionIds", coll: "expressions" },
    "word-order": { field: "ids", coll: "wordOrder" },
    "quiz": { field: "itemIds", coll: "items" },
    "input": { field: "ids", coll: "input" },     // «напиши числом / словом» и подобные задания книги (строгая проверка)
    "word-gap": { field: "itemIds", coll: "items" } // только в тесте: слово в пропуске примера
  };
  /* В тесте главы — только типы с однозначной проверкой за одну попытку; один вопрос = один id. */
  var TEST_TYPES = ["choice", "quiz", "verb-sentences", "uttrykk", "ting-name", "ting-sentence", "word-order", "input", "word-gap"];
  var VERB_TENSE_FROM = { presens: 1, infinitiv: 4, futurum: 4, preteritum: 8, perfektum: 10 }; // с какой главы можно (прогрессия §3.3)
  var VCOL_FROM = { infinitiv: 1, presens: 1, preteritum: 8, perfektum: 10 };
  function refIds(ref) { var t = REF_TYPES[ref && ref.type]; return t && isArr(ref[t.field]) ? ref[t.field] : []; }

  /* ---------- сборка книги из сырых данных ---------- */
  function grammarId(titleNo) { return slug(titleNo); }
  function srcWordKey(s) { return String(s).trim().toLowerCase(); }

  function buildBook(id, raw) {
    var st = raw.structure, extra = raw.book || {}, chRaw = raw.chapters || {}, exRaw = raw.exercises || {};
    var srcWords = {}; ((raw.words && raw.words.chapters) || []).forEach(function (c) { srcWords[c.number] = { words: c.words || [], phrases: c.phrases || [] }; });
    /* с какой главы введена каждая грамматическая тема */
    var grammarFrom = {};
    st.chapters.forEach(function (c) { (c.grammar || []).forEach(function (g) { var gid = grammarId(g); if (!grammarFrom[gid]) grammarFrom[gid] = c.number; }); });
    function chapter(s, isIntro) {
      var c = chRaw[s.number] || {};
      var themesRu = c.themesRu || [];
      return {
        bookId: id, number: s.number, intro: !!isIntro, titleNo: s.titleNo, titleRu: s.titleRu,
        themes: (s.themes || []).map(function (t, i) { return { no: t, ru: themesRu[i] || null }; }),
        parts: s.parts || null,
        summary: c.summary || null,
        words: c.words || [], phrases: c.phrases || [],
        grammar: (s.grammar || []).map(function (g) {
          var gid = grammarId(g), gc = (c.grammar || []).find(function (x) { return x.id === gid; }) || {};
          var exercises = gc.exercises || [];
          if (gc.choice || gc.order) exercises = grammarRows(s.number, gid, gc);
          return { id: gid, titleNo: g, titleRu: gc.titleRu || null, explanationRu: gc.explanationRu || null, examples: gc.examples || [], exercises: exercises };
        }),
        pronunciation: (s.pronunciation || []).map(function (p) {
          var pid = slug(p), pc = (c.pronunciation || []).find(function (x) { return x.id === pid; }) || {};
          return { id: pid, titleNo: p, explanationRu: pc.explanationRu || null, examples: pc.examples || [], pairs: pc.pairs || [] };
        }),
        blocks: c.blocks || null,            // для «Før kapittel 1»: задания частей
        testPool: (c.testPool || []).concat(testRows[s.number] || []),
        src: srcWords[s.number] || { words: [], phrases: [] },
        ready: !!c.ready, auto: !!c.auto
      };
    }
    /* Компактные строки грамматики главы (chapters/{nn}.json) → задания книги + ссылки; testChoice/testOrder — в пул теста */
    var testRows = {};
    function choiceRow(id, r, gid, n) {
      return { id: id, chapter: n, grammar: [gid], prompt: r[0], promptRu: r[1] || null, explanationRu: r[4] || null,
        options: [{ text: r[2], correct: true }].concat((r[3] || []).map(function (w) { return { text: w[0], correct: false, whyWrongRu: w[1] }; })) };
    }
    function orderRow(id, r, gid, n) {
      var t = L.expandWordOrder({ id: id, variant: st.variant || "bokmal", level: "A1", tokens: String(r[0]).split("|"), accepted: String(r[1]).split(" / "), translationRu: r[2], explanationRu: r[3] || null, grammar: [gid] });
      t.chapter = n; t.bookId = id0; return t;
    }
    function grammarRows(n, gid, gc) {
      var p = "pv" + n + "-" + gid, add = function (coll, x) { (ex[coll] = ex[coll] || []).push(x); return x.id; };
      var cIds = (gc.choice || []).map(function (r, i) { return add("choice", choiceRow(p + "-c" + (i + 1), r, gid, n)); });
      var oIds = (gc.order || []).map(function (r, i) { return add("wordOrder", orderRow(p + "-o" + (i + 1), r, gid, n)); });
      var tr = testRows[n] = testRows[n] || [];
      (gc.testChoice || []).forEach(function (r, i) { tr.push({ type: "choice", cardIds: [add("choice", choiceRow(p + "-tc" + (i + 1), r, gid, n))], part: "grammar" }); });
      (gc.testOrder || []).forEach(function (r, i) { tr.push({ type: "word-order", ids: [add("wordOrder", orderRow(p + "-to" + (i + 1), r, gid, n))], part: "grammar" }); });
      var refs = [];
      if (cIds.length) refs.push({ type: "choice", cardIds: cIds });
      if (oIds.length) refs.push({ type: "word-order", ids: oIds });
      return refs;
    }
    var id0 = id;
    var ex = {};
    Object.keys(exRaw).forEach(function (n) {
      Object.keys(exRaw[n]).forEach(function (coll) {
        (ex[coll] = ex[coll] || []);
        exRaw[n][coll].forEach(function (item) { var it = Object.assign({ chapter: +n }, item); if (coll === "wordOrder") it = expandWordOrder(it, id); ex[coll].push(it); });
      });
    });
    return {
      id: id, title: extra.title || st.title, subtitle: extra.subtitle || st.subtitle,
      edition: { year: (st.edition && st.edition.year) || null, isbn: (st.edition && st.edition.isbn) || null },
      variant: st.variant || "bokmal", icon: extra.icon || "📚",
      intro: st.intro ? chapter(st.intro, true) : null,
      chapters: st.chapters.map(function (s) { return chapter(s, false); }),
      grammarFrom: grammarFrom,
      exercises: ex,                         // задания книги: choice, wordOrder, luke …
      lexicon: raw.lexicon ? buildLexicon(raw.lexicon) : null
    };
  }
  /* ---------- обработанный словарь книги (lexicon.json, SPEC-5 §5.2) ---------- */
  var LEX_POS = { s: "substantiv", v: "verb", a: "adjektiv", adv: "adverb", pron: "pronomen", prep: "preposisjon", konj: "konjunksjon", det: "determinativ" };
  var ART_GENDER = { en: "m", ei: "f", et: "n" };
  function alts(s) { return String(s || "").split("/").map(function (x) { return x.trim(); }).filter(function (x) { return x && x !== "-"; }); }
  function parseLexRow(r, chapter) {
    var source = r[0], pos = r[1], f = String(r[3] || "").split("|"), e = { id: "lex-" + slug(source), source: source, chapter: chapter, posCode: pos, pos: LEX_POS[pos] || pos,
      kind: r[2], translationRu: r[4], whyHardRu: r[5], level: r[6], emoji: r[7] || null, note: r[8] || null, forms: {}, lex: true };
    if (pos === "s") {
      /* «ei/en vekkerklokke»: артикли через «/» относятся к одному слову */
      var m = /^((?:en|ei|et)(?:\/(?:en|ei|et))?) (.+)$/.exec(String(f[0] || "").trim()), ue = alts(f[0]);
      if (m) {
        e.article = m[1].split("/"); e.gender = e.article.indexOf("ei") >= 0 ? "f" : ART_GENDER[e.article[0]];
        var lem = alts(m[2]); e.lemma = lem[0];
        ue = []; e.article.forEach(function (a) { lem.forEach(function (l) { ue.push(a + " " + l); }); });
      } else e.lemma = alts(f[0])[0] || alts(f[2])[0] || alts(f[1])[0] || source;
      e.forms = { "ubestemt entall": ue, "bestemt entall": alts(f[1]), "ubestemt flertall": alts(f[2]), "bestemt flertall": alts(f[3]) };
      e.display = m ? e.article[0] + " " + e.lemma : (alts(f[0])[0] || alts(f[1])[0] || alts(f[2])[0] || source);
      e.word = e.lemma;
    } else if (pos === "v") {
      e.forms = { infinitiv: alts(f[0]), presens: alts(f[1]), preteritum: alts(f[2]), perfektum: alts(f[3]) };
      e.lemma = e.forms.infinitiv[0]; e.display = source.indexOf("å ") === 0 ? source : "å " + e.lemma;
    } else if (pos === "a") {
      e.forms = { "hankjønn/hunkjønn": alts(f[0]), "intetkjønn": alts(f[1]), "flertall/bestemt": alts(f[2]) };
      e.lemma = e.forms["hankjønn/hunkjønn"][0] || source; e.display = source;
    } else if (pos === "det") {
      e.forms = { "hankjønn/hunkjønn": alts(f[0]), "intetkjønn": alts(f[1]), "flertall": alts(f[2]) }; e.lemma = source; e.display = source;
    } else { e.lemma = source; e.display = source; }
    return e;
  }
  function buildLexicon(raw) {
    var out = [], byId = {};
    if (!raw || !raw.chapters) return { entries: out, byId: byId, phrases: [] };
    Object.keys(raw.chapters).map(Number).sort(function (a, b) { return a - b; }).forEach(function (n) {
      raw.chapters[n].forEach(function (r) {
        var e = parseLexRow(r, n);
        if (byId[e.id]) { (byId[e.id].alsoIn = byId[e.id].alsoIn || []).push(n); return; }   // §5.2.6: слово живёт в первой главе
        byId[e.id] = e; out.push(e);
      });
    });
    var phrases = [];
    Object.keys(raw.phrases || {}).forEach(function (n) {
      raw.phrases[n].forEach(function (p) { phrases.push({ id: "lexp-" + slug(p[0]), source: p[0], chapter: +n, meaningRu: p[1], kind: p[2] || "expr" }); });
    });
    return { entries: out, byId: byId, phrases: phrases };
  }
  /* Связь со общей базой (букмол): глагол — по инфинитиву, Ting — по слову, остальное — по лемме и части речи */
  function linkLexicon(lex, C, variant) {
    var v = variant || "bokmal", n = L.normalize;
    lex.entries.forEach(function (e) {
      var hit = null;
      /* «å ta imot», «å grue seg» — отдельные выражения, с простым глаголом не связываем */
      if (e.posCode === "v" && n(e.source) !== n("å " + e.lemma)) {
        var vid = "verb-" + slug(e.source.replace(/^å /, ""));
        hit = (C.verbs || []).find(function (x) { return x.variant === v && x.id === vid; }); if (hit) e.link = { coll: "verbs", id: hit.id };
      }
      if (!hit && e.posCode === "v" && n(e.source) === n("å " + e.lemma)) { hit = (C.verbs || []).find(function (x) { return x.variant === v && x.forms.infinitiv.some(function (f) { return n(f) === n(e.lemma); }); }); if (hit) e.link = { coll: "verbs", id: hit.id }; }
      if (!hit && e.posCode === "s") { hit = (C.ting || []).find(function (x) { return x.variant === v && x.pos === "substantiv" && n(x.word) === n(e.lemma); }); if (hit) e.link = { coll: "ting", id: hit.id }; }
      if (!hit) { hit = (C.words || []).find(function (x) { return x.variant === v && n(x.lemma) === n(e.lemma) && x.pos === e.pos; }); if (hit) e.link = { coll: "words", id: hit.id }; }
      if (!hit) e.link = null;
    });
    lex.phrases.forEach(function (p) {
      var k = n(p.source.replace(/^å /, ""));
      var hit = (C.expressions || []).find(function (x) { return x.variant === v && n(x.expression.replace(/^å /, "")) === k; });
      p.link = hit ? hit.id : null;
    });
    return lex;
  }
  var FORM_COUNT = { s: 4, v: 4, a: 3, det: 3 };
  function validateLexicon(book, errors, warnings) {
    var lex = book.lexicon; if (!lex) return;
    var P = "lexicon " + book.id + ": ", seenSrc = {};
    book.chapters.forEach(function (c) {
      var mine = lex.entries.filter(function (e) { return e.chapter === c.number; }).map(function (e) { return e.source; });
      c.src.words.forEach(function (w) {
        var k = srcWordKey(w);
        if (seenSrc[k]) return; seenSrc[k] = 1;
        if (mine.map(srcWordKey).indexOf(k) < 0) errors.push(P + "глава " + c.number + ": нет обработки слова «" + w + "»");
      });
    });
    var all = {}; book.chapters.forEach(function (c) { c.src.words.forEach(function (w) { all[srcWordKey(w)] = 1; }); });
    lex.entries.forEach(function (e) {
      var p = P + e.source + ": ";
      if (!all[srcWordKey(e.source)]) warnings.push(p + "нет в words.json");
      if (!LEX_POS[e.posCode]) errors.push(p + "неизвестная часть речи " + e.posCode);
      if (["word", "ting", "verb"].indexOf(e.kind) < 0) errors.push(p + "неверный тип " + e.kind);
      if ((e.kind === "verb") !== (e.posCode === "v")) errors.push(p + "тип verb — только для глаголов");
      if (e.kind === "ting" && !e.emoji) errors.push(p + "у Ting нет эмодзи");
      if (!isStr(e.translationRu) || !isStr(e.whyHardRu)) errors.push(p + "нет перевода или whyHardRu");
      if (["A1", "A2"].indexOf(e.level) < 0) errors.push(p + "уровень должен быть A1 или A2");
      if (FORM_COUNT[e.posCode]) {
        var ks = Object.keys(e.forms), filled = ks.filter(function (k) { return e.forms[k].length; }).length;
        if (ks.length !== FORM_COUNT[e.posCode] || !filled) errors.push(p + "формы: нужно " + FORM_COUNT[e.posCode] + " через «|»");
        if (e.posCode === "v" && e.forms.perfektum.some(function (f) { return !/^har /.test(f); })) errors.push(p + "perfektum должен начинаться с har");
        if (e.posCode === "v" && ks.some(function (k) { return !e.forms[k].length; })) errors.push(p + "у глагола пустая форма");
      }
    });
    book.chapters.forEach(function (c) {
      var have = lex.phrases.filter(function (x) { return x.chapter === c.number; }).map(function (x) { return x.source; });
      c.src.phrases.forEach(function (ph) { if (have.indexOf(ph) < 0) errors.push(P + "глава " + c.number + ": нет обработки выражения «" + ph + "»"); });
    });
  }
  /* Отчёт по обработке (§7 шаг 5) */
  function lexiconReport(book) {
    var lex = book.lexicon; if (!lex) return null;
    var e = lex.entries;
    return {
      words: e.length, linked: e.filter(function (x) { return x.link; }).length, created: e.filter(function (x) { return !x.link; }).length,
      byKind: { word: e.filter(function (x) { return x.kind === "word"; }).length, ting: e.filter(function (x) { return x.kind === "ting"; }).length, verb: e.filter(function (x) { return x.kind === "verb"; }).length },
      byLevel: { A1: e.filter(function (x) { return x.level === "A1"; }).length, A2: e.filter(function (x) { return x.level === "A2"; }).length },
      reused: e.filter(function (x) { return x.alsoIn; }).map(function (x) { return x.source + " (гл. " + x.chapter + " → " + x.alsoIn.join(", ") + ")"; }),
      notes: e.filter(function (x) { return x.note; }).map(function (x) { return x.source + " (гл. " + x.chapter + "): " + x.note; }),
      phrases: lex.phrases.length, phrasesLinked: lex.phrases.filter(function (x) { return x.link; }).length, patterns: lex.phrases.filter(function (x) { return x.kind === "pattern"; }).map(function (x) { return x.source; })
    };
  }

  function buildBooks(raws) {
    var out = [];
    Object.keys(raws || {}).sort().forEach(function (id) { out.push(buildBook(id, raws[id])); });
    return out;
  }

  /* ---------- «Собери предложение» (SPEC-5 §4.3): механика общая и живёт в logic.js ---------- */
  function expandWordOrder(t, bookId) { var x = L.expandWordOrder(t); x.bookId = bookId; x.chapter = t.chapter; return x; }
  var checkWordOrder = L.checkWordOrder, validateWordOrder = L.validateWordOrder;

  /* ---------- карточки выбора для грамматики (ChoiceCard книги) ---------- */
  function validateChoice(c, errs) {
    var p = "choice " + (c && c.id) + ": ";
    if (!c || !isStr(c.id)) { errs.push("choice без id"); return; }
    if (!isStr(c.prompt)) errs.push(p + "нет prompt");
    if (!isArr(c.options) || c.options.length < 2 || c.options.length > 4) { errs.push(p + "нужно 2–4 варианта"); return; }
    var n = c.options.filter(function (o) { return o.correct; }).length;
    if (n !== 1) errs.push(p + "верных вариантов " + n + ", нужно 1");
    c.options.forEach(function (o) { if (!isStr(o.text)) errs.push(p + "пустой вариант"); if (!o.correct && !isStr(o.whyWrongRu)) errs.push(p + "нет whyWrongRu у «" + o.text + "»"); });
  }

  /* ---------- поиск записей, на которые ссылаются задания ---------- */
  function makeIndex(book, C) {
    var bv = book.variant;
    function byId(list) { var m = {}; (list || []).forEach(function (x) { if (!x.variant || x.variant === bv) m[x.id] = x; }); return m; }
    var idx = {
      words: byId(C.words), ting: byId(C.ting), verbs: byId(C.verbs), expressions: byId(C.expressions),
      luke: byId((C.luke || []).concat(book.exercises.luke || [])),
      choice: byId(book.exercises.choice), wordOrder: byId(book.exercises.wordOrder), input: byId(book.exercises.input)
    };
    if (book.lexicon && !book.lexicon.linked) { linkLexicon(book.lexicon, C, bv); book.lexicon.linked = true; }
    idx.lex = book.lexicon ? book.lexicon.byId : {};
    idx.items = {}; ["lex", "words", "ting", "verbs"].forEach(function (k) { Object.keys(idx[k]).forEach(function (id) { idx.items[id] = idx[k][id]; }); });
    fillAuto(book, idx);
    return idx;
  }
  /* Главы с "auto": слова и выражения — из обработанного словаря (связь с общей базой), пул теста дополняется:
     слово → «как по-норвежски?» и пропуск в примере, глагол → форма в предложении, Ting → «что это?», выражение → 3 пропуска. */
  function fillAuto(book, idx) {
    if (!book.lexicon) return;
    book.chapters.forEach(function (c) {
      if (!c.auto || c.autoDone) return;
      c.autoDone = true;
      var KIND = { words: "word", ting: "ting", verbs: "verb" };
      if (!c.words.length) c.words = book.lexicon.entries.filter(function (e) { return e.chapter === c.number && e.link; })
        .map(function (e) { return { itemId: e.link.id, kind: KIND[e.link.coll], whyHardRu: e.whyHardRu, source: e.source }; });
      if (!c.phrases.length) c.phrases = book.lexicon.phrases.filter(function (p) { return p.chapter === c.number && p.link; }).map(function (p) { return p.link; });
      var pool = [], tenses = allowedTenses(c.number);
      c.words.forEach(function (w) {
        var it = idx[w.kind === "ting" ? "ting" : w.kind === "verb" ? "verbs" : "words"][w.itemId]; if (!it) return;
        if (w.kind === "ting") { pool.push({ type: "ting-name", itemIds: [it.id], part: "word" }); pool.push({ type: "ting-sentence", itemIds: [it.id], part: "word" }); return; }
        pool.push({ type: "quiz", itemIds: [it.id], dir: "ru", part: "word" });
        if (w.kind === "verb") {
          var si = it.sentences.findIndex(function (s) { return tenses.indexOf(s.tense) >= 0; });
          if (si >= 0) pool.push({ type: "verb-sentences", verbIds: [it.id], tenses: tenses, sent: si, part: "word" });
        } else if (wordGap(it)) pool.push({ type: "word-gap", itemIds: [it.id], part: "word" });
      });
      c.phrases.forEach(function (id) { var e = idx.expressions[id]; if (e) e.gaps.forEach(function (_, gi) { if (gi < 3) pool.push({ type: "uttrykk", expressionIds: [id], gap: gi, part: "phrase" }); }); });
      c.testPool = c.testPool.concat(pool);
    });
  }
  /* Пропуск в примере слова: ищем в примере любую форму слова (без артикля) */
  function wordGap(w) {
    var ex = w.examples && w.examples[0] && w.examples[0].no; if (!ex) return null;
    /* группы форм: «trøtt / trett» — допустимые варианты одной клетки, принимаются оба */
    var forms = [], group = {};
    Object.keys(w.forms || {}).forEach(function (k) {
      var g = String(w.forms[k]).split("/").map(function (f) { return f.trim().replace(/^(en|ei|et|å|har) /, "").toLowerCase(); }).filter(Boolean);
      g.forEach(function (f) { forms.push(f); group[f] = (group[f] || []).concat(g); });
    });
    forms.push(String(w.lemma).toLowerCase());
    var toks = ex.split(/(\s+)/), hit = -1;
    for (var i = 0; i < toks.length && hit < 0; i++) { var bare = toks[i].replace(/[.,!?–:;«»]/g, "").toLowerCase(); if (bare && forms.indexOf(bare) >= 0) hit = i; }
    if (hit < 0) return null;
    var word = toks[hit].replace(/[.,!?–:;«»]/g, ""), punct = toks[hit].slice(word.length);
    toks[hit] = "___" + punct;
    var ans = word.toLowerCase(), acc = [ans].concat((group[ans] || []).filter(function (f, i, a) { return f !== ans && a.indexOf(f) === i; }));
    return { sentence: toks.join(""), answer: ans, accepted: acc, ru: w.examples[0].ru };
  }
  function resolve(idx, ref) { var t = REF_TYPES[ref.type]; return refIds(ref).map(function (id) { return { id: id, item: idx[t.coll][id] }; }); }
  function countQuestions(idx, ref) {
    if (ref.type === "verb-sentences") return resolve(idx, ref).reduce(function (a, r) { return a + (r.item ? Math.min(2, r.item.sentences.length) : 0); }, 0);
    return refIds(ref).length;
  }

  /* ---------- валидация книги (SPEC-5 §7 шаг 1) ---------- */
  function validateBook(book, C) {
    var errors = [], warnings = [], idx = makeIndex(book, C);
    var P = "book " + book.id + ": ";
    if (!isStr(book.id) || !isStr(book.title)) errors.push(P + "нет id или title");
    if (book.variant !== "bokmal") errors.push(P + "пока поддерживается только букмол");
    book.chapters.forEach(function (c, i) { if (c.number !== i + 1) errors.push(P + "главы должны идти 1…N подряд, а " + (i + 1) + "-я имеет номер " + c.number); });
    validateLexicon(book, errors, warnings);
    if (!book.intro) warnings.push(P + "нет вводной части");

    /* уникальность id заданий книги и их собственная проверка */
    var seen = {};
    Object.keys(book.exercises).forEach(function (coll) {
      book.exercises[coll].forEach(function (x) {
        if (seen[coll + ":" + x.id]) errors.push(P + "дубль id " + coll + "/" + x.id); seen[coll + ":" + x.id] = 1;
        if (coll === "wordOrder") validateWordOrder(x, errors);
        else if (coll === "choice") validateChoice(x, errors);
        else if (coll === "input") { if (!isStr(x.prompt) || !isArr(x.accepted) || !x.accepted.length) errors.push(P + "input/" + x.id + ": нужны prompt и accepted"); }
        else if (coll === "luke") { var e = []; L.validateLuke(x, e); e.forEach(function (m) { errors.push(m); }); }
        (x.grammar || []).forEach(function (g) {
          if (!book.grammarFrom[g]) errors.push(P + coll + "/" + x.id + ": неизвестная грамматика «" + g + "»");
          else if (x.chapter && book.grammarFrom[g] > x.chapter) errors.push(P + coll + "/" + x.id + ": грамматика «" + g + "» вводится только в главе " + book.grammarFrom[g]);
        });
      });
    });

    var srcSeen = {};
    var all = (book.intro ? [book.intro] : []).concat(book.chapters);
    all.forEach(function (ch) {
      var p = P + (ch.intro ? "вводная часть" : "глава " + ch.number) + ": ";
      if (!isStr(ch.titleNo) || !isStr(ch.titleRu)) errors.push(p + "нет названия");
      /* слово из words.json заводится в первой главе, где встретилось (§5.2.6) */
      var firstHere = ch.src.words.filter(function (w) { var k = srcWordKey(w); if (srcSeen[k]) return false; srcSeen[k] = ch.number; return true; });
      if (!ch.ready) return;

      /* прогрессия: в главе N только грамматика глав 1…N */
      function checkRef(ref, where) {
        if (!REF_TYPES[ref.type]) { errors.push(p + where + ": неизвестный тип задания " + ref.type); return; }
        var res = resolve(idx, ref);
        if (!res.length) errors.push(p + where + ": пустой список в " + ref.type);
        res.forEach(function (r) { if (!r.item) errors.push(p + where + ": " + ref.type + " ссылается на несуществующее «" + r.id + "»"); });
        if (ch.intro) return;
        if (ref.type === "verb-sentences") {
          var tenses = ref.tenses || ["presens"];
          tenses.forEach(function (t) { if ((VERB_TENSE_FROM[t] || 99) > ch.number) errors.push(p + where + ": время " + t + " вводится только с главы " + VERB_TENSE_FROM[t]); });
          res.forEach(function (r) { if (r.item && !r.item.sentences.some(function (s) { return tenses.indexOf(s.tense) >= 0; })) errors.push(p + where + ": у глагола " + r.id + " нет предложений на " + tenses.join("/")); });
        }
        if (ref.type === "verb-table") {
          (ref.cols || L.VCOLS).forEach(function (col) { if (VCOL_FROM[col] > ch.number) errors.push(p + where + ": колонка " + col + " вводится только с главы " + VCOL_FROM[col]); });
        }
        res.forEach(function (r) { if (r.item && r.item.chapter && r.item.chapter > ch.number) errors.push(p + where + ": задание " + r.id + " из более поздней главы " + r.item.chapter); });
      }

      if (!ch.intro) {
        var s = ch.summary || {};
        if (!isStr(s.aboutRu)) errors.push(p + "нет summary.aboutRu");
        if (!isArr(s.canDoRu) || s.canDoRu.length < 3 || s.canDoRu.length > 5) errors.push(p + "canDoRu: нужно 3–5 пунктов");
        if (!isArr(s.phrases) || s.phrases.length < 5 || s.phrases.length > 10) errors.push(p + "summary.phrases: нужно 5–10");
        if (ch.themes.some(function (t) { return !isStr(t.ru); })) errors.push(p + "у тем нет русского перевода (themesRu)");

        /* слова главы */
        var wid = {};
        ch.words.forEach(function (w) {
          if (wid[w.itemId]) errors.push(p + "слово " + w.itemId + " дважды"); wid[w.itemId] = 1;
          var coll = w.kind === "ting" ? "ting" : w.kind === "verb" ? "verbs" : "words";
          if (["word", "ting", "verb"].indexOf(w.kind) < 0) errors.push(p + "слово " + w.itemId + ": неверный kind");
          else if (!idx[coll][w.itemId]) errors.push(p + "слово " + w.itemId + " не найдено в общей базе (" + coll + ", " + book.variant + ")");
          if (!isStr(w.whyHardRu)) errors.push(p + "слово " + w.itemId + ": нет whyHardRu");
        });
        var covered = {}; ch.words.forEach(function (w) { covered[srcWordKey(w.source || "")] = 1; });
        var missing = firstHere.filter(function (w) { return !covered[srcWordKey(w)]; });
        if (missing.length) warnings.push(p + "из words.json не заведены: " + missing.join(", "));
        ch.phrases.forEach(function (e) { if (!idx.expressions[e]) errors.push(p + "выражение " + e + " не найдено"); });

        /* грамматика */
        ch.grammar.forEach(function (g) {
          var gp = "грамматика «" + g.titleNo + "»";
          if (!isStr(g.explanationRu)) errors.push(p + gp + ": нет объяснения");
          if (g.examples.length < 3 || g.examples.length > 5) errors.push(p + gp + ": нужно 3–5 примеров");
          var n = 0, types = {};
          g.exercises.forEach(function (ref, i) { checkRef(ref, gp + " #" + (i + 1)); if (REF_TYPES[ref.type]) { n += countQuestions(idx, ref); types[ref.type] = 1; } });
          if (n < 10 || n > 20) errors.push(p + gp + ": вопросов " + n + ", нужно 10–20");
          if (Object.keys(types).length < 2) errors.push(p + gp + ": нужно минимум 2 разных типа заданий");
        });

        /* тест главы: пул ≥ 60, не совпадает с тренировочными заданиями */
        if (ch.testPool.length < 60) errors.push(p + "в пуле теста " + ch.testPool.length + " вопросов, нужно ≥ 60");
        var train = {};
        ch.grammar.forEach(function (g) { g.exercises.forEach(function (ref) { refIds(ref).forEach(function (id) { train[ref.type + ":" + id] = 1; }); }); });
        ch.testPool.forEach(function (q, i) {
          if (["word", "grammar", "phrase"].indexOf(q.part) < 0) errors.push(p + "тест #" + (i + 1) + ": part должен быть word/grammar/phrase");
          if (TEST_TYPES.indexOf(q.type) < 0) errors.push(p + "тест #" + (i + 1) + ": тип " + q.type + " нельзя использовать в тесте");
          if (refIds(q).length !== 1) errors.push(p + "тест #" + (i + 1) + ": в вопросе должен быть ровно один id");
          checkRef(q, "тест #" + (i + 1));
          refIds(q).forEach(function (id) { if (train[q.type + ":" + id]) errors.push(p + "тест #" + (i + 1) + ": вопрос " + id + " совпадает с тренировочным"); });
        });
      } else {
        (ch.blocks || []).forEach(function (b) { (b.exercises || []).forEach(function (ref, i) { checkRef(ref, b.titleNo + " #" + (i + 1)); }); });
      }
    });
    return { ok: errors.length === 0, errors: errors, warnings: warnings };
  }

  /* ---------- движок блоков: ExerciseRef → шаги сессии (SPEC-5 §7 шаг 4) ---------- */
  /* Подпись элемента по-норвежски и перевод — для квиза и списков слов. */
  function itemNo(it) {
    if (!it) return "";
    if (it.lex) return it.display;
    if (it.lemma) return it.pos === "verb" ? "å " + it.lemma : it.pos === "substantiv" && { m: "en", f: "ei", n: "et" }[it.gender] ? { m: "en", f: "ei", n: "et" }[it.gender] + " " + it.lemma : it.lemma;
    if (it.word) return it.pos === "verb" ? "å " + it.word : (it.article && it.article.length ? it.article[0] + " " + it.word : it.word);
    if (it.forms && it.forms.infinitiv) return "å " + it.forms.infinitiv[0];
    if (it.expression) return it.expression;
    return it.id;
  }
  function allowedTenses(n) { return Object.keys(VERB_TENSE_FROM).filter(function (t) { return VERB_TENSE_FROM[t] <= n; }); }
  function allowedCols(n) { return L.VCOLS.filter(function (c) { return VCOL_FROM[c] <= n; }); }
  /* Задания блока «Nye ord» строятся из списка слов главы автоматически (§3.2). */
  function wordRefs(ch, idx) {
    var words = [], ting = [], verbs = [], all = [];
    (ch.words || []).forEach(function (w) {
      var coll = w.kind === "ting" ? "ting" : w.kind === "verb" ? "verbs" : "words";
      if (!idx[coll][w.itemId]) return;
      all.push(w.itemId); (coll === "ting" ? ting : coll === "verbs" ? verbs : words).push(w.itemId);
    });
    var groups = [];
    if (words.length) { var k = Math.ceil(words.length / 8), size = Math.ceil(words.length / k); for (var i = 0; i < words.length; i += size) groups.push(words.slice(i, i + size)); }
    var out = { learn: groups.map(function (g) { return { type: "ord-learn", itemIds: g }; }) };
    if (ting.length >= 3) { out.match = [{ type: "ting-match", itemIds: ting }]; out.name = [{ type: "ting-name", itemIds: ting }]; }
    var insert = [];
    if (ting.length) insert.push({ type: "ting-sentence", itemIds: ting });
    if (verbs.length) insert.push({ type: "verb-sentences", verbIds: verbs, tenses: allowedTenses(ch.number || 1) });
    if (insert.length) out.insert = insert;
    if ((ch.phrases || []).length) out.phrases = [{ type: "uttrykk", expressionIds: ch.phrases }];
    if (all.length >= 4) out.quiz = [{ type: "quiz", itemIds: all }];
    return out;
  }
  /* 4 варианта перевода: правильный + 3 из того же набора, потом из всей базы. */
  function quizOptions(item, pool, seed) {
    var rand = L.rng(seed), seen = {}, out = [item.translationRu]; seen[item.translationRu] = 1;
    L.shuffle(pool, rand).forEach(function (x) { if (out.length < 4 && x && x.translationRu && !seen[x.translationRu]) { seen[x.translationRu] = 1; out.push(x.translationRu); } });
    return L.shuffle(out, rand);
  }
  /* ctx: { seed, chapter (номер), mode (uttrykk), tingPool, quizPool } */
  function refSteps(ref, idx, ctx) {
    var t = REF_TYPES[ref.type]; if (!t) return [];
    var seed = ctx.seed || 1, n = ctx.chapter || 99, rand = L.rng(seed);
    var items = refIds(ref).map(function (id) { return idx[t.coll][id]; }).filter(Boolean);
    if (!items.length) return [];
    function tag(steps) { return steps.map(function (s) { s.coll = t.coll; return s; }); }
    switch (ref.type) {
      case "ord-learn": return tag(L.buildOrdSession(items, seed).filter(function (s) { return s.type === "intro" || s.type === "choice"; }));
      case "ting-match": return tag(L.buildTingSession(items, ctx.tingPool || items, seed).filter(function (s) { return s.type === "tmatch"; }));
      case "ting-name": return tag(L.shuffle(items, rand).map(function (x) { return { type: "tname", itemId: x.id }; }));
      case "ting-sentence": return tag(L.shuffle(items, rand).map(function (x) { return { type: "tsent", itemId: x.id, sent: Math.floor(rand() * x.sentences.length) }; }));
      case "verb-sentences":
        var tenses = ref.tenses || allowedTenses(n), out = [];
        items.forEach(function (v) {
          var ok = v.sentences.map(function (s, i) { return { s: s, i: i }; }).filter(function (x) { return tenses.indexOf(x.s.tense) >= 0; });
          L.shuffle(ok, rand).slice(0, 2).forEach(function (x) { out.push({ type: "vsent", itemId: v.id, sent: x.i, infHint: n < 8 }); });
        });
        return tag(L.shuffle(out, rand));
      case "verb-table":
        var cols = ref.cols || allowedCols(n);
        return tag(items.map(function (v) { return { type: "vtable", itemId: v.id, cols: cols, given: cols[Math.floor(rand() * cols.length)] }; }));
      case "luketekst": return tag(items.map(function (x) { return { type: "luke", itemId: x.id }; }));
      case "choice": return tag(L.shuffle(items, rand).map(function (x) { return { type: "bchoice", itemId: x.id }; }));
      case "uttrykk": return tag(L.buildUttrykkSession(items, seed, ctx.mode || "gaps"));
      case "word-order": return tag(L.shuffle(items, rand).map(function (x) { return { type: "wordorder", itemId: x.id }; }));
      case "input": return tag(L.shuffle(items, rand).map(function (x) { return { type: "binput", itemId: x.id }; }));
      case "quiz":
        var pool = items.concat(ctx.quizPool || []);
        return tag(L.shuffle(items, rand).map(function (x, i) { return { type: "quiz", itemId: x.id, options: quizOptions(x, pool.filter(function (y) { return y.id !== x.id; }), seed + i * 7) }; }));
    }
    return [];
  }
  function refsSteps(refs, idx, ctx) {
    var out = [];
    refs.forEach(function (r, i) { out = out.concat(refSteps(r, idx, Object.assign({}, ctx, { seed: (ctx.seed || 1) + i * 101 }))); });
    return out;
  }

  /* ---------- тест главы и итоговый тест (механика Test: одна попытка, 100 баллов, сдан при 60+) ---------- */
  var PASS = 60;
  /* Вопрос теста в едином виде: mc (выбор), input (строгий ввод), order (собери предложение). */
  function toQuestion(ref, idx, ctx) {
    var t = REF_TYPES[ref.type], id = refIds(ref)[0], it = t && idx[t.coll][id];
    if (!it) return null;
    var rand = L.rng(ctx.seed || 1), q = { ref: ref, part: ref.part || null, id: ref.type + ":" + id };
    switch (ref.type) {
      case "choice":
        var right = it.options.find(function (o) { return o.correct; });
        return Object.assign(q, { kind: "mc", prompt: it.prompt, promptNo: true, sub: it.promptRu || null, options: L.shuffle(it.options.map(function (o) { return o.text; }), rand), correct: right.text, explainRu: it.explanationRu || null });
      case "quiz":
        if (ref.dir === "ru") {
          /* обратный квиз: перевод → норвежское слово (в тренировке — наоборот) */
          var seen = {}, opts = [itemNo(it)]; seen[itemNo(it)] = 1;
          L.shuffle((ctx.quizPool || []).filter(function (y) { return y.id !== it.id; }), rand).forEach(function (y) { var t = itemNo(y); if (opts.length < 4 && t && !seen[t]) { seen[t] = 1; opts.push(t); } });
          return Object.assign(q, { kind: "mc", prompt: "Как по-норвежски «" + it.translationRu + "»?", options: L.shuffle(opts, rand), optionsNo: true, correct: itemNo(it) });
        }
        return Object.assign(q, { kind: "mc", prompt: "Что значит «" + itemNo(it) + "»?", say: itemNo(it), options: quizOptions(it, (ctx.quizPool || []).filter(function (y) { return y.id !== it.id; }), ctx.seed || 1), correct: it.translationRu });
      case "word-gap":
        var wg = wordGap(it); if (!wg) return null;
        return Object.assign(q, { kind: "input", sentence: wg.sentence, prompt: wg.ru, accepted: wg.accepted, explainRu: it.translationRu });
      case "verb-sentences":
        if (ref.sent != null) { var s0 = it.sentences[ref.sent]; return Object.assign(q, { kind: "input", sentence: s0.text, hint: "(å " + it.forms.infinitiv[0] + ")", accepted: s0.answer, explainRu: s0.explanationRu }); }
        var sents =it.sentences.filter(function (s) { return !ref.tenses || ref.tenses.indexOf(s.tense) >= 0; });
        var se = ref.sent != null ? it.sentences[ref.sent] : sents[Math.floor(rand() * sents.length)];
        return Object.assign(q, { kind: "input", sentence: se.text, hint: "(å " + it.forms.infinitiv[0] + ")", accepted: se.answer, explainRu: se.explanationRu });
      case "uttrykk":
        var g = it.gaps[ref.gap != null ? ref.gap : Math.floor(rand() * it.gaps.length)];
        return Object.assign(q, { kind: "input", sentence: g.sentence.replace("____", "___"), sub: "Выражение: " + it.meaningRu, accepted: g.accepted, hint: g.hintRu || null, explainRu: it.usageRu || it.meaningRu });
      case "ting-name":
        return Object.assign(q, { kind: "input", prompt: it.pos === "verb" ? "Что делают? Напиши инфинитив с å." : "Что это? Напиши слово с артиклем.", emoji: it.emoji || null, image: it.image || null, accepted: L.tingAnswers(it, false), explainRu: it.translationRu });
      case "ting-sentence":
        var ts = it.sentences[ref.sent != null ? ref.sent : Math.floor(rand() * it.sentences.length)];
        return Object.assign(q, { kind: "input", sentence: ts.text, emoji: it.emoji || null, accepted: ts.answer, explainRu: ts.formHintRu || it.translationRu });
      case "word-order":
        return Object.assign(q, { kind: "order", task: it, order: L.shuffleWordOrder(it, ctx.seed || 1), prompt: it.translationRu, accepted: it.accepted, explainRu: it.explanationRu });
      case "input":
        return Object.assign(q, { kind: "input", prompt: it.prompt, accepted: it.accepted, explainRu: it.explanationRu || null });
    }
    return null;
  }
  function gradeQuestion(q, answer) {
    if (q.kind === "mc") return answer === q.correct;
    if (q.kind === "order") return L.checkWordOrder(answer || [], q.task).correct;
    return L.checkGapStrict(answer || "", q.accepted).correct;
  }
  function scoreTest(results) {
    var n = results.length, ok = results.filter(function (r) { return r.correct; }).length, score = n ? Math.round(100 * ok / n) : 0;
    return { correct: ok, total: n, score: score, passed: score >= PASS };
  }
  /* §3.5: 20 вопросов ≈ 40% слова, 40% грамматика, 20% выражения; каждый раз заново перемешиваются. */
  function buildChapterTest(ch, idx, seed, n, quizPool) {
    n = n || 20;
    var rand = L.rng(seed), byPart = { word: [], grammar: [], phrase: [] };
    L.shuffle(ch.testPool, rand).forEach(function (r) { (byPart[r.part] || byPart.grammar).push(r); });
    var want = { word: Math.round(n * 0.4), grammar: Math.round(n * 0.4) }; want.phrase = n - want.word - want.grammar;
    var picked = [];
    ["word", "grammar", "phrase"].forEach(function (k) { picked = picked.concat(byPart[k].splice(0, want[k])); });
    var rest = L.shuffle(byPart.word.concat(byPart.grammar, byPart.phrase), rand);
    while (picked.length < n && rest.length) picked.push(rest.shift());
    return L.shuffle(picked, rand).map(function (r, i) { return toQuestion(r, idx, { seed: seed + i * 13, quizPool: quizPool }); }).filter(Boolean);
  }
  /* §3.7: 40 вопросов из пулов всех глав, по 2–3 на главу. */
  function buildBookTest(book, idx, seed, n, quizPool) {
    n = n || 40;
    var rand = L.rng(seed), chs = book.chapters.filter(function (c) { return c.ready && c.testPool.length; });
    if (!chs.length) return [];
    var per = Math.max(2, Math.min(3, Math.ceil(n / chs.length))), picked = [], left = [];
    chs.forEach(function (c) { var s = L.shuffle(c.testPool, rand); picked = picked.concat(s.slice(0, per)); left = left.concat(s.slice(per)); });
    picked = L.shuffle(picked, rand).slice(0, n);
    left = L.shuffle(left, rand);
    while (picked.length < n && left.length) picked.push(left.shift());
    return L.shuffle(picked, rand).map(function (r, i) { return toQuestion(r, idx, { seed: seed + i * 13, quizPool: quizPool }); }).filter(Boolean);
  }
  var RETAKE_MS = 24 * 3600 * 1000;
  function bookTestLockedUntil(lastAt, now) { if (!lastAt) return null; var t = Date.parse(lastAt) + RETAKE_MS; return t > (now || Date.now()) ? new Date(t).toISOString() : null; }

  /* ---------- прогресс (SPEC-5 §4.4) ---------- */
  function progressId(bookId, n, block) { return "book:" + bookId + ":ch:" + n + ":" + block; }
  function finalId(bookId) { return "book:" + bookId + ":final"; }

  root.NTBooks = {
    REF_TYPES: REF_TYPES, VERB_TENSE_FROM: VERB_TENSE_FROM, refIds: refIds, grammarId: grammarId,
    buildBook: buildBook, buildBooks: buildBooks, makeIndex: makeIndex, validateBook: validateBook,
    expandWordOrder: expandWordOrder, validateWordOrder: validateWordOrder, checkWordOrder: checkWordOrder,
    validateChoice: validateChoice, progressId: progressId, finalId: finalId, TEST_TYPES: TEST_TYPES, PASS: PASS,
    itemNo: itemNo, wordRefs: wordRefs, refSteps: refSteps, refsSteps: refsSteps, quizOptions: quizOptions, allowedTenses: allowedTenses,
    toQuestion: toQuestion, gradeQuestion: gradeQuestion, scoreTest: scoreTest, buildChapterTest: buildChapterTest, buildBookTest: buildBookTest,
    bookTestLockedUntil: bookTestLockedUntil,
    buildLexicon: buildLexicon, linkLexicon: linkLexicon, lexiconReport: lexiconReport, chapterLexicon: function (book, n) { return book.lexicon ? book.lexicon.entries.filter(function (e) { return e.chapter === n; }) : []; }
  };
})(typeof window !== "undefined" ? window : globalThis);

/* Norsk Trener — помощники для слов учебника (главы 4–16) в общей базе. Только букмол.
 *
 * Карточка выбора пишется одной строкой с пометками, неверные варианты собираются автоматически:
 *   «Jeg ^bor/bo i {Oslo|Olso|s:Правописание: Oslo.}.»
 *   ^bor/bo  — спрягаемый глагол и его неверная форма (bo); «^Kan/-» — без ошибки формы глагола;
 *   {верно|неверно|тип:почему} — ошибка в слове; тип: a — согласование, f — форма, p — предлог, s — правописание, w — выбор слова, o — порядок.
 * Варианты: верное предложение, ошибки во всех {…}, неверная форма глагола и глагол не на своём месте (V2).
 * Берутся первые три ошибки, поэтому обычно хватает одной {…} и ^глагола. */
(function (root) {
  var TYPES = { a: "agreement", f: "form", p: "preposition", s: "spelling", w: "word_choice", o: "word_order", m: "meaning" };
  var TGT = /\{([^|{}]*)\|([^|{}]*)\|([^{}]*)\}/g, VRB = /\^([^\s/]+)\/([^\s.,!?»]+)/;
  function clean(s, keepIdx, useWrong) {
    var i = -1;
    return s.replace(TGT, function (m, ok, bad) { i++; return i === keepIdx && useWrong ? bad : ok; });
  }
  function cap(s) { return s ? s.charAt(0).toUpperCase() + s.slice(1) : s; }
  function card(spec) {
    var vm = VRB.exec(spec), base = spec, opts = [], verb = null, vbad = null;
    if (vm) { verb = vm[1]; vbad = vm[2]; base = spec.replace(VRB, "\u0001"); }
    var correct = clean(base, -1).replace("\u0001", verb || "");
    opts.push([correct, null, null]);
    var n = 0; base.replace(TGT, function () { n++; return ""; });
    for (var k = 0; k < n; k++) {
      var m, i = -1, why = "", type = "form";
      base.replace(TGT, function (mm, ok, bad, r) { i++; if (i === k) m = r; return mm; });
      var t = /^([afpswom]):\s*/.exec(m); if (t) { type = TYPES[t[1]]; why = m.slice(t[0].length); } else why = m;
      opts.push([clean(base, k, true).replace("\u0001", verb || ""), why, type]);
    }
    if (verb && vbad && vbad !== "-") {
      var wrongVerb = /^[A-ZÆØÅ]/.test(verb) ? cap(vbad) : vbad;
      opts.push([clean(base, -1).replace("\u0001", wrongVerb), "Нужна форма глагола «" + verb.toLowerCase() + "».", "form"]);
    }
    if (verb) {
      /* глагол переносим в конец предложения */
      var parts = clean(base, -1).split("\u0001"), before = parts[0], after = parts[1] || "";
      var end = /([.?!]*)$/.exec(after)[1], rest = after.slice(0, after.length - end.length).trim();
      var first = before.trim() === "";
      var moved = first ? cap(rest) + " " + verb.toLowerCase() + end : before.trim() + " " + rest + " " + verb + end;
      moved = moved.replace(/\s+/g, " ").replace(/ ,/g, ",");
      if (moved !== correct) opts.push([moved, first ? "Вопрос без вопросительного слова начинается с глагола." : "Глагол стоит на втором месте (V2).", "word_order"]);
    }
    var seen = {}; opts = opts.filter(function (o) { if (seen[o[0]]) return false; seen[o[0]] = 1; return true; });
    return opts.slice(0, 4);
  }
  var FORM_KEYS = { substantiv: ["ubestemt entall", "bestemt entall", "ubestemt flertall", "bestemt flertall"], adjektiv: ["hankjønn/hunkjønn", "intetkjønn", "flertall/bestemt"], determinativ: ["hankjønn/hunkjønn", "intetkjønn", "flertall"] };
  function forms(pos, spec, lemma) {
    if (spec && typeof spec !== "string") return spec;
    if (!spec) { var o = {}; o[pos] = lemma; return o; }
    var p = spec.split("|"), out = {};
    (FORM_KEYS[pos] || ["form"]).forEach(function (k, i) { if (p[i] && p[i] !== "-") out[k] = p[i].split("/").join(" / "); });
    return out;
  }
  var POS = { s: "substantiv", a: "adjektiv", adv: "adverb", pron: "pronomen", prep: "preposisjon", konj: "konjunksjon", det: "determinativ" };
  /* W(глава, уровень, ч.р., лемма, род, формы, перевод, объяснение, [пример, перевод], [карточка ×3], типичная ошибка?) */
  function W(level, pos, lemma, gender, f, ru, expl, ex, cards, mistake) {
    var p = POS[pos] || pos;
    root.NT_CONTENT.words.push({ variant: "bokmal", level: level, pos: p, lemma: lemma, gender: gender || undefined, forms: forms(p, f, lemma), translationRu: ru,
      explanationRu: expl, commonMistakeRu: mistake || undefined, examples: [{ no: ex[0], ru: ex[1] }], source: "På vei · Bokmålsordboka", cards: cards.map(card) });
  }
  var TYPE_RU = { strong: "сильный", weak: "слабый", irregular: "неправильный" };
  var TENSE = { p: "presens", t: "preteritum", f: "perfektum", u: "futurum" };
  /* V(уровень, тип, класс, "inf|pres|pret|perf", перевод, "p:предложение ___ |t:… |f:… |u:…", id?) — маркер времени берётся из подсказки в скобках «(…)» */
  function V(level, type, wc, f, tr, sents, id) {
    var p = f.split("|");
    root.NT_CONTENT3.verbs.push({ id: id, variant: "bokmal", level: level, type: type, weakClass: wc, forms: { infinitiv: p[0], presens: p[1], preteritum: p[2], perfektum: p[3] },
      translationRu: tr, patternRu: TYPE_RU[type] + (wc ? ", " + wc + "-й класс" : "") + ": " + p[0] + " — " + p[2].split("/")[0] + " — " + p[3].split("/")[0],
      sentences: sents.split(" | ").map(function (s) {
        var m = /^([ptfu]):\s*(.+?)\s*\(([^)]*)\)\s*$/.exec(s.trim());
        return [m[2], TENSE[m[1]], m[3]];
      }) });
  }
  /* T(тема Ting, эмодзи, перевод, слово, "ei/en", "опр.ед.", "неопр.мн.", "опр.мн.", [предложение, ответы, подсказка] ×2) */
  function T(topic, emoji, ru, word, art, be, uf, bf, s1, s2) {
    var id = "ting-" + topic + "-" + root.NTLogicSlug(word), sp = function (x) { return x.split("/"); };
    root.NT_CONTENT3.ting.push({ id: id, variant: "bokmal", level: "A2", topicId: topic, emoji: emoji, translationRu: ru, image: null, pos: "substantiv", word: word, article: art.split("/"),
      forms: { bestemtEntall: sp(be), ubestemtFlertall: sp(uf), bestemtFlertall: sp(bf) },
      sentences: [{ id: id + "-s1", text: s1[0], answer: sp(s1[1]), formHintRu: s1[2] }, { id: id + "-s2", text: s2[0], answer: sp(s2[1]), formHintRu: s2[2] }] });
  }
  /* X(уровень, выражение, дословно, значение, когда говорят, регистр n/c/f, [пример, перевод], [[предложение с ____, ответ или ответы через /] ×3], ошибка?) */
  function X(level, expr, lit, mean, use, reg, ex, gaps, mistake) {
    root.NT_CONTENT.expressions.push({ variant: "bokmal", level: level, expression: expr, literalRu: lit, meaningRu: mean, usageRu: use,
      register: { n: "neutral", c: "colloquial", f: "formal" }[reg] || reg, tags: ["På vei"], examples: [{ no: ex[0], ru: ex[1] }], commonMistakeRu: mistake,
      gaps: gaps.map(function (g) { return { sentence: g[0], accepted: g[1].split(" / ") }; }) });
  }
  root.NTLogicSlug = function (s) { return String(s).toLowerCase().replace(/å/g, "aa").replace(/æ/g, "ae").replace(/ø/g, "oe").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, ""); };
  root.NT_BOOKCONTENT = { card: card, W: W, V: V, T: T, X: X };
})(typeof window !== "undefined" ? window : globalThis);

/* Norsk Trener — разделы и задания (SPEC-4 §1.1). Единственный источник для главной,
 * боковой колонки, нижних вкладок, страниц разделов и хлебных крошек.
 * route — адрес в hash (#ord, #ord/ting); view — экран app.js и его параметры; ai — задание требует ИИ. */
(function (root) {
  var SECTIONS = [
    { id: "ord", icon: "📖", titleNo: "Ord", subRu: "Слова: части речи, предметы, синонимы", tasks: [
      { id: "mix", icon: "🔀", titleNo: "Mix", subRu: "30 вопросов: слова, картинки, синонимы", view: "mix" },
      { id: "words", icon: "🔤", titleNo: "Ord", subRu: "Слова по частям речи: формы и предложения", view: "ord" },
      { id: "ting", icon: "🏷️", titleNo: "Ting", subRu: "Предметы по темам с картинками", view: "ting" },
      { id: "syn", icon: "🔀", titleNo: "Synonymer", subRu: "Группы синонимов: карточки и поиск", view: "syn" }
    ] },
    { id: "verb", icon: "🔁", titleNo: "Verb", subRu: "Формы глаголов в предложениях и таблицах", tasks: [
      { id: "mix", icon: "🔀", titleNo: "Mix", subRu: "30 вопросов по глаголам", view: "mix" },
      { id: "sent", icon: "💬", titleNo: "Verb i setninger", subRu: "Нужная форма глагола в предложении", view: "verb", mode: "sentences" },
      { id: "table", icon: "▦", titleNo: "Bøyningstabell", subRu: "Таблица форм: infinitiv – perfektum", view: "verb", mode: "table" },
      { id: "mine", icon: "⚠️", titleNo: "Mine feil", subRu: "Мои ошибки в глаголах", view: "verb", mode: "mine" }
    ] },
    { id: "setninger", icon: "✏️", titleNo: "Setninger", subRu: "Пропуски в тексте и устойчивые выражения", tasks: [
      { id: "mix", icon: "🔀", titleNo: "Mix", subRu: "30 вопросов: пропуски, выражения, порядок слов", view: "mix" },
      { id: "luke", icon: "🧩", titleNo: "Luketekst", subRu: "Текст с пропусками и банком слов", view: "luke" },
      { id: "ordstilling", icon: "🧱", titleNo: "Ordstilling", subRu: "Собери предложение из слов: порядок слов, V2", view: "wordorder" },
      { id: "uttrykk-gaps", icon: "▭", titleNo: "Uttrykk: luker", subRu: "Устойчивые выражения: пропуски", view: "uttrykk", mode: "gaps" },
      { id: "uttrykk-compose", icon: "✍️", titleNo: "Uttrykk: egen setning", subRu: "Своё предложение с выражением", view: "uttrykk", mode: "compose", ai: true }
    ] },
    { id: "tekst", icon: "📰", titleNo: "Tekst", subRu: "Чтение с разбором слов и пересказ", tasks: [
      { id: "kontekst", icon: "📰", titleNo: "Kontekst", subRu: "Чтение с кликабельными словами и пересказ", view: "kontekst", ai: true }
    ] },
    { id: "samtale", icon: "💬", titleNo: "Samtale", subRu: "Разговор с ИИ на бытовые темы", tasks: [
      { id: "dialog", icon: "💬", titleNo: "Samtale med KI", subRu: "Диалог с ИИ · 30 тем", view: "samtale", ai: true }
    ] },
    { id: "test", icon: "🎓", titleNo: "Test", subRu: "Экзамен на подтверждение уровня", tasks: [
      { id: "exam", icon: "🎓", titleNo: "Nivåtest", subRu: "Экзамен A1 / A2 / B1 / B2", view: "test", soon: true }
    ] }
  ];
  SECTIONS.forEach(function (s, i) {
    s.order = i; s.route = s.id;
    s.tasks.forEach(function (t) { t.section = s.id; t.key = s.id + "/" + t.id; t.route = t.key; });
  });
  /* Нижние вкладки на мобильном (SPEC-4 §1.2): 4 раздела + «Ещё». */
  var MOBILE_TABS = ["ord", "verb", "setninger", "tekst"];
  var MORE = ["samtale", "test"];
  /* Старые адреса (этапы 1–3) → новые. */
  var LEGACY = { ting: "ord/ting", syn: "ord/syn", uttrykk: "setninger/uttrykk-gaps", luke: "setninger/luke", kontekst: "tekst/kontekst" };

  /* SPEC-5 §1: группа «Bøker» — по одной строке на книгу из content/books (данные, не код). */
  var BOOK_GROUP = { id: "boker", icon: "📚", titleNo: "Bøker", subRu: "Упражнения по главам учебников" };
  var BOOK_BLOCKS = ["sammendrag", "ord", "grammatikk", "uttale", "prove"];
  var INTRO_BLOCKS = ["uttale", "uttrykk", "tall"];
  var BOOKS = Object.keys(root.NT_BOOKS_RAW || {}).sort().map(function (id) {
    var st = root.NT_BOOKS_RAW[id].structure, bk = root.NT_BOOKS_RAW[id].book || {};
    return { id: id, icon: bk.icon || "📚", titleNo: bk.title || st.title, subRu: "Упражнения по главам · букмол", route: "bok/" + id, chapters: st.chapters.length };
  });
  /* Раздел «Individuelle oppgaver» — сразу под учебниками (Bøker); наборы — из content/personal/decks.js (app.js) */
  var PERSONAL_GROUP = { id: "individuelle", route: "individuelle", icon: "📒", titleNo: "Individuelle oppgaver", subRu: "Личные наборы слов и заданий" };
  function book(id) { return BOOKS.find(function (b) { return b.id === id; }) || null; }
  /* #bok/{книга}[/{глава}[/{блок}]]; глава 0 — «Før kapittel 1» */
  function parseBook(p) {
    var b = book(p[1]);
    if (!b) return BOOKS.length ? { page: "book", book: BOOKS[0].id, hash: BOOKS[0].route } : null;
    if (p.length < 3 || !/^\d+$/.test(p[2]) || +p[2] > b.chapters) return { page: "book", book: b.id, hash: b.route };
    var n = +p[2], blocks = n === 0 ? INTRO_BLOCKS : BOOK_BLOCKS, blk = blocks.indexOf(p[3]) >= 0 ? p[3] : null;
    return { page: "chapter", book: b.id, chapter: n, block: blk, hash: b.route + "/" + n + (blk ? "/" + blk : "") };
  }

  function section(id) { return SECTIONS.find(function (s) { return s.id === id; }) || null; }
  function task(key) {
    var p = String(key || "").split("/"), s = section(p[0]);
    return s ? s.tasks.find(function (t) { return t.id === p[1]; }) || null : null;
  }
  /* hash → { section, task } | { page } | null */
  function parse(hash) {
    var h = String(hash || "").replace(/^#/, "");
    if (LEGACY[h]) h = LEGACY[h];
    if (!h) return { page: "home", hash: "" };
    if (h === "profile" || h === "credits" || h === "more") return { page: h, hash: h };
    if (h === "words") return { page: "words", hash: "profile" };
    if (h === "admin/ai") return { page: "aiadmin", hash: "admin/ai" };
    var p = h.split("/");
    if (p[0] === "bok") return parseBook(p);
    /* SPEC-7 §3.1: #mine/{набор} — есть ли такой набор и можно ли его видеть, решает app.js (иначе 404) */
    if (p[0] === PERSONAL_GROUP.route || p[0] === "mine") return /^[a-z0-9-]+$/.test(p[1] || "") ? { page: "deck", deck: p[1], hash: PERSONAL_GROUP.route + "/" + p[1] } : { page: "deck", deck: null, hash: h };
    var s = section(p[0]);
    if (!s) return null;
    if (p.length === 1) {
      /* раздел с одним заданием (Tekst, Samtale) — страница раздела всё равно показывается */
      return { section: s.id, hash: s.id };
    }
    var t = task(p[0] + "/" + p[1]);
    return t ? { section: s.id, task: t.key, hash: t.key } : { section: s.id, hash: s.id };
  }
  root.NT_NAV = { SECTIONS: SECTIONS, MOBILE_TABS: MOBILE_TABS, MORE: MORE, LEGACY: LEGACY, section: section, task: task, parse: parse,
    BOOK_GROUP: BOOK_GROUP, BOOKS: BOOKS, PERSONAL_GROUP: PERSONAL_GROUP, BOOK_BLOCKS: BOOK_BLOCKS, INTRO_BLOCKS: INTRO_BLOCKS, book: book };
})(typeof window !== "undefined" ? window : globalThis);

/* Norsk Trener — партия 3: синонимы и выражения до 10 на каждый уровень и вариант, слова Ord на всех уровнях.
 * Bokmål и Nynorsk написаны вручную. Strilamål выводится из нюнорска по правилам скилла norsk-variants:
 * инфинитив на -a (после å и модальных глаголов), «me» вместо «vi». Все стрильские записи verified:false.
 * Загружается после content.js и content2.js и дописывает их массивы. */
(function (root) {
  var C1 = root.NT_CONTENT, C2 = root.NT_CONTENT2;

  /* ---------------- синонимы ---------------- */
  var S = function (w, tr, forms) { return { word: w, translationRu: tr, forms: forms }; };
  var F = function (sentence, target, expl) { return { sentence: sentence, targetToken: target, explanationRu: expl }; };
  var G = function (variant, level, pos, headword, htr, syns, nuance, tasks) {
    return { variant: variant, level: level, pos: pos, headword: headword, headwordTranslationRu: htr, synonyms: syns, nuanceRu: nuance, findTasks: tasks };
  };
  var syn = [
    /* Bokmål A2 */
    G("bokmal", "A2", "adjektiv", "rolig", "спокойный, тихий", [S("stille", "тихий")], "rolig — «спокойный» (человек, темп, место), stille — «тихий, без звука». Про место часто подходят оба: Det er rolig/stille her.",
      [F("Det er stille i huset om natta.", "stille", "stille = rolig: в доме тихо."), F("Barna satt stille ved bordet.", "stille", "sitte stille — сидеть тихо, спокойно.")]),
    G("bokmal", "A2", "verb", "gråte", "плакать", [S("grine", "плакать (разг.)", { presens: "griner", preteritum: "gren", perfektum: "har grint" })], "gråte — нейтральное «плакать». grine — разговорное, часто про детей.",
      [F("Babyen griner hele natta.", "griner", "griner = gråter: малыш плачет."), F("Han begynte å grine.", "grine", "begynte å grine — «заплакал».")]),
    G("bokmal", "A2", "adjektiv", "billig", "дешёвый", [S("rimelig", "недорогой, по разумной цене", { flertall: "rimelige" })], "billig — «дешёвый», иногда с оттенком «дешёвка». rimelig — «по разумной цене», звучит вежливее; ещё значит «разумный».",
      [F("Hotellet var veldig rimelig.", "rimelig", "rimelig = billig, но вежливее."), F("Vi fant en rimelig leilighet.", "rimelig", "en rimelig leilighet — недорогая квартира.")]),
    G("bokmal", "A2", "substantiv", "hus", "дом", [S("bolig", "жильё", { bestemt: "boligen", flertall: "boliger" })], "hus — дом как здание. bolig — «жильё» вообще (квартира тоже), слово из объявлений и документов.",
      [F("De leter etter en ny bolig.", "bolig", "bolig — жильё, официальнее hus."), F("Boligen ligger sentralt.", "boligen", "boligen — определённая форма от bolig.")]),
    G("bokmal", "A2", "adjektiv", "sint", "злой, сердитый", [S("irritert", "раздражённый")], "sint — «злой, сердитый», сильное чувство. irritert — «раздражённый», мягче.",
      [F("Sjefen var irritert i dag.", "irritert", "irritert — мягкий синоним sint."), F("Jeg blir irritert når bussen er sen.", "irritert", "bli irritert — раздражаться.")]),
    G("bokmal", "A2", "verb", "reparere", "ремонтировать", [S("fikse", "починить (разг.)", { presens: "fikser", preteritum: "fikset", perfektum: "har fikset" })], "reparere — нейтральное «ремонтировать». fikse — разговорное «починить, уладить», ещё «организовать»: fikse billetter.",
      [F("Kan du fikse sykkelen min?", "fikse", "fikse = reparere."), F("Han fikset vasken i går.", "fikset", "fikset — прошедшее от fikse.")]),
    G("bokmal", "A2", "adverb", "kanskje", "может быть", [S("muligens", "возможно")], "kanskje — обычное «может быть». muligens — «возможно», чуть официальнее.",
      [F("Hun kommer muligens i morgen.", "muligens", "muligens = kanskje."), F("Det er muligens for sent.", "muligens", "muligens for sent — возможно, уже поздно.")]),
    /* Bokmål B1 */
    G("bokmal", "B1", "verb", "bestemme", "решать", [S("avgjøre", "решать, определять", { presens: "avgjør", preteritum: "avgjorde", perfektum: "har avgjort" })], "bestemme — «решать» в быту. avgjøre — «окончательно решить, определить исход», чаще в серьёзных делах.",
      [F("Det er du som må avgjøre det.", "avgjøre", "avgjøre = bestemme, но окончательно."), F("Saken ble avgjort i retten.", "avgjort", "avgjort — решено (судом).")]),
    G("bokmal", "B1", "adjektiv", "vanlig", "обычный", [S("alminnelig", "обыкновенный", { flertall: "alminnelige" })], "vanlig — частое «обычный». alminnelig — то же, но книжнее.",
      [F("Det er helt alminnelig å ta av seg skoene inne.", "alminnelig", "alminnelig = vanlig."), F("Han er en alminnelig mann.", "alminnelig", "en alminnelig mann — обычный человек.")]),
    G("bokmal", "B1", "substantiv", "problem", "проблема", [S("vanske", "трудность", { flertall: "vansker" })], "problem — «проблема». vanske — «трудность», чаще во мн. ч.: ha vansker med noe.",
      [F("Bedriften har økonomiske vansker.", "vansker", "økonomiske vansker — финансовые трудности."), F("Han hadde vansker med å sove.", "vansker", "ha vansker med — испытывать трудности с.")]),
    G("bokmal", "B1", "verb", "forstå", "понимать", [S("skjønne", "понимать (разг.)", { presens: "skjønner", preteritum: "skjønte", perfektum: "har skjønt" })], "forstå — нейтральное «понимать». skjønne — разговорное, очень частое: Skjønner du?",
      [F("Jeg skjønner ikke hva du mener.", "skjønner", "skjønner = forstår."), F("Skjønte du oppgaven?", "skjønte", "skjønte — прошедшее от skjønne.")]),
    G("bokmal", "B1", "adjektiv", "trist", "грустный", [S("nedfor", "подавленный, в плохом настроении")], "trist — «грустный» о человеке и о событии. nedfor — только о настроении человека: «подавленный».",
      [F("Hun har vært nedfor i det siste.", "nedfor", "nedfor — в плохом настроении."), F("Jeg føler meg litt nedfor i dag.", "nedfor", "føle seg nedfor — чувствовать себя подавленно.")]),
    G("bokmal", "B1", "substantiv", "mening", "мнение", [S("oppfatning", "мнение, взгляд", { flertall: "oppfatninger" })], "mening — «мнение» и «смысл». oppfatning — только «мнение, понимание», официальнее.",
      [F("Hva er din oppfatning av saken?", "oppfatning", "oppfatning = mening."), F("Vi har ulike oppfatninger om dette.", "oppfatninger", "ulike oppfatninger — разные мнения.")]),
    G("bokmal", "B1", "verb", "hjelpe", "помогать", [S("bistå", "оказывать помощь", { presens: "bistår", preteritum: "bisto", perfektum: "har bistått" })], "hjelpe — обычное «помогать». bistå — официальное «оказывать содействие»: из писем и учреждений.",
      [F("Kommunen kan bistå med søknaden.", "bistå", "bistå med — помочь с (официально)."), F("Han bisto politiet i saken.", "bisto", "bisto — прошедшее от bistå.")]),
    /* Bokmål B2 */
    G("bokmal", "B2", "verb", "undersøke", "исследовать, расследовать", [S("granske", "тщательно расследовать", { presens: "gransker", preteritum: "gransket", perfektum: "har gransket" })], "undersøke — «осмотреть, исследовать». granske — «тщательно расследовать», о комиссиях, журналистах, учёных.",
      [F("Ulykken skal granskes nøye.", "granskes", "granskes — пассив от granske."), F("Forskerne gransket dataene.", "gransket", "gransket = undersøkte, но тщательнее.")]),
    G("bokmal", "B2", "adjektiv", "tydelig", "явный, ясный", [S("åpenbar", "очевидный", { n: "åpenbart" })], "tydelig — «ясный, отчётливый». åpenbar — «очевидный», сильнее: никто не спорит.",
      [F("Det er åpenbart at noe gikk galt.", "åpenbart", "åpenbart — очевидно."), F("Det var en åpenbar feil i rapporten.", "åpenbar", "en åpenbar feil — явная ошибка.")]),
    G("bokmal", "B2", "substantiv", "grunn", "причина", [S("årsak", "причина", { bestemt: "årsaken", flertall: "årsaker" })], "grunn — «причина, основание» в быту. årsak — «причина» в анализе, отчётах: årsaken til ulykken.",
      [F("Årsaken til brannen er ukjent.", "årsaken", "årsaken = grunnen."), F("Det er flere årsaker til problemet.", "årsaker", "flere årsaker — несколько причин.")]),
    G("bokmal", "B2", "verb", "redusere", "сокращать", [S("minske", "уменьшать(ся)", { presens: "minsker", preteritum: "minsket", perfektum: "har minsket" })], "redusere — «сокращать» (официально). minske — более норвежское «уменьшать(ся)».",
      [F("Vi må minske utslippene.", "minske", "minske = redusere."), F("Interessen har minsket de siste årene.", "minsket", "har minsket — уменьшился.")]),
    G("bokmal", "B2", "adjektiv", "nødvendig", "необходимый", [S("påkrevd", "обязательный, требуемый")], "nødvendig — «необходимый». påkrevd — «требуемый правилами», язык документов.",
      [F("Det er ikke påkrevd med påmelding.", "påkrevd", "påkrevd — обязательно по правилам."), F("Tillatelse er påkrevd for å bygge her.", "påkrevd", "påkrevd = nødvendig по закону.")]),
    G("bokmal", "B2", "substantiv", "endring", "изменение", [S("forandring", "перемена", { bestemt: "forandringen", flertall: "forandringer" })], "endring — «изменение», нейтрально и официально. forandring — «перемена», чаще о жизни и людях.",
      [F("Det har skjedd store forandringer i byen.", "forandringer", "forandringer = endringer."), F("Forandringen kom brått.", "forandringen", "forandringen — эта перемена.")]),
    G("bokmal", "B2", "verb", "vise", "показывать", [S("demonstrere", "демонстрировать", { presens: "demonstrerer", preteritum: "demonstrerte", perfektum: "har demonstrert" })], "vise — общее «показывать». demonstrere — «наглядно показать, доказать»; ещё «участвовать в демонстрации».",
      [F("Studien demonstrerer en klar sammenheng.", "demonstrerer", "demonstrerer = viser."), F("Hun demonstrerte hvordan maskinen virker.", "demonstrerte", "demonstrerte — показала наглядно.")]),

    /* Nynorsk A1 */
    G("nynorsk", "A1", "adjektiv", "lett", "лёгкий, простой", [S("enkel", "простой", { n: "enkelt", fleirtal: "enkle" })], "lett — «лёгкий» и по весу, и по трудности. enkel — только «простой».",
      [F("Oppgåva var enkel.", "enkel", "enkel = lett."), F("Det er ei enkel oppskrift.", "enkel", "ei enkel oppskrift — простой рецепт.")]),
    G("nynorsk", "A1", "adjektiv", "glad", "радостный", [S("nøgd", "довольный", { fleirtal: "nøgde" })], "glad — «рад, весел». nøgd — «доволен» (букмол: fornøyd): nøgd med jobben.",
      [F("Sjefen er nøgd med jobben.", "nøgd", "nøgd med — доволен чем-то."), F("Vi er veldig nøgde med huset.", "nøgde", "nøgde — мн. ч. от nøgd.")]),
    G("nynorsk", "A1", "substantiv", "jobb", "работа", [S("arbeid", "работа, труд", { bestemt: "arbeidet" })], "jobb — бытовое слово, arbeid — более общее и официальное.",
      [F("Ho har mykje arbeid i dag.", "arbeid", "mykje arbeid = mykje jobb."), F("Han leitar etter arbeid.", "arbeid", "leite etter arbeid — искать работу.")]),
    G("nynorsk", "A1", "verb", "kjøpe", "покупать", [S("handle", "делать покупки", { presens: "handlar", preteritum: "handla", perfektum: "har handla" })], "kjøpe — купить вещь, handle — закупаться, ходить за покупками.",
      [F("Eg skal handle mat etter jobben.", "handle", "handle mat — купить продукты."), F("Vi handla på butikken i går.", "handla", "handla — прошедшее от handle.")]),
    G("nynorsk", "A1", "adjektiv", "trøytt", "сонный, усталый", [S("sliten", "вымотанный", { n: "slite", fleirtal: "slitne" })], "trøytt — «сонный, усталый» (букмол trøtt). sliten — «вымотанный» после нагрузки.",
      [F("Eg er så sliten etter turen.", "sliten", "sliten — уставший после нагрузки."), F("Vi var slitne etter jobben.", "slitne", "slitne — мн. ч. от sliten.")]),
    G("nynorsk", "A1", "adverb", "veldig", "очень", [S("svært", "очень (книжн.)")], "veldig — разговорное «очень», svært — книжнее.",
      [F("Det var svært hyggeleg å møte deg.", "svært", "svært = veldig."), F("Filmen var svært lang.", "svært", "svært lang — очень длинный.")]),
    G("nynorsk", "A1", "adjektiv", "rask", "быстрый", [S("kjapp", "быстрый (разг.)", { n: "kjapt", fleirtal: "kjappe" })], "rask — нейтральное, kjapp — разговорное: ein kjapp kaffi.",
      [F("Skal vi ta ein kjapp kaffi?", "kjapp", "ein kjapp kaffi — быстренько выпить кофе."), F("Ho er kjapp til å svare.", "kjapp", "kjapp til å — быстро что-то делает.")]),
    /* Nynorsk A2 */
    G("nynorsk", "A2", "adjektiv", "roleg", "спокойный", [S("stille", "тихий")], "roleg — «спокойный» (букмол rolig), stille — «тихий».",
      [F("Det er stille i huset om natta.", "stille", "stille = roleg: тихо."), F("Borna sat stille ved bordet.", "stille", "sitje stille — сидеть тихо.")]),
    G("nynorsk", "A2", "verb", "gråte", "плакать", [S("grine", "плакать (разг.)", { presens: "grin", preteritum: "gret", perfektum: "har grine" })], "gråte — нейтральное, grine — разговорное, часто о детях.",
      [F("Babyen grin heile natta.", "grin", "grin = gret: малыш плачет."), F("Han byrja å grine.", "grine", "byrja å grine — заплакал.")]),
    G("nynorsk", "A2", "adjektiv", "billeg", "дешёвый", [S("rimeleg", "недорогой", { fleirtal: "rimelege" })], "billeg — «дешёвый», rimeleg — «по разумной цене», вежливее.",
      [F("Hotellet var veldig rimeleg.", "rimeleg", "rimeleg = billeg, но вежливее."), F("Vi fann ei rimeleg leilegheit.", "rimeleg", "ei rimeleg leilegheit — недорогая квартира.")]),
    G("nynorsk", "A2", "substantiv", "hus", "дом", [S("bustad", "жильё", { bestemt: "bustaden", fleirtal: "bustader" })], "hus — дом как здание, bustad — «жильё» вообще (букмол bolig).",
      [F("Dei leitar etter ein ny bustad.", "bustad", "bustad — жильё."), F("Bustaden ligg sentralt.", "bustaden", "bustaden — определённая форма.")]),
    G("nynorsk", "A2", "adjektiv", "sint", "злой, сердитый", [S("irritert", "раздражённый")], "sint — сильное чувство, irritert — мягче.",
      [F("Sjefen var irritert i dag.", "irritert", "irritert — мягкий синоним sint."), F("Eg blir irritert når bussen er sein.", "irritert", "bli irritert — раздражаться.")]),
    G("nynorsk", "A2", "verb", "reparere", "ремонтировать", [S("fikse", "починить (разг.)", { presens: "fiksar", preteritum: "fiksa", perfektum: "har fiksa" })], "reparere — нейтральное, fikse — разговорное «починить, уладить».",
      [F("Kan du fikse sykkelen min?", "fikse", "fikse = reparere."), F("Han fiksa vasken i går.", "fiksa", "fiksa — прошедшее от fikse.")]),
    G("nynorsk", "A2", "adverb", "kanskje", "может быть", [S("moglegvis", "возможно")], "kanskje — обычное, moglegvis — официальнее.",
      [F("Ho kjem moglegvis i morgon.", "moglegvis", "moglegvis = kanskje."), F("Det er moglegvis for seint.", "moglegvis", "moglegvis for seint — возможно, поздно.")]),
    /* Nynorsk B1 */
    G("nynorsk", "B1", "verb", "bestemme", "решать", [S("avgjere", "решать окончательно", { presens: "avgjer", preteritum: "avgjorde", perfektum: "har avgjort" })], "bestemme — в быту, avgjere — окончательно, в серьёзных делах.",
      [F("Det er du som må avgjere det.", "avgjere", "avgjere = bestemme."), F("Saka vart avgjord i retten.", "avgjord", "avgjord — решена судом.")]),
    G("nynorsk", "B1", "adjektiv", "vanleg", "обычный", [S("alminneleg", "обыкновенный", { fleirtal: "alminnelege" })], "vanleg — частое, alminneleg — книжнее.",
      [F("Det er heilt alminneleg å ta av seg skorne inne.", "alminneleg", "alminneleg = vanleg."), F("Han er ein alminneleg mann.", "alminneleg", "ein alminneleg mann — обычный человек.")]),
    G("nynorsk", "B1", "substantiv", "problem", "проблема", [S("vanske", "трудность", { fleirtal: "vanskar" })], "problem — «проблема», vanske — «трудность», чаще во мн. ч.",
      [F("Bedrifta har økonomiske vanskar.", "vanskar", "økonomiske vanskar — финансовые трудности."), F("Han hadde vanskar med å sove.", "vanskar", "ha vanskar med — испытывать трудности.")]),
    G("nynorsk", "B1", "verb", "forstå", "понимать", [S("skjøne", "понимать (разг.)", { presens: "skjønar", preteritum: "skjøna", perfektum: "har skjøna" })], "forstå — нейтральное, skjøne — разговорное и очень частое.",
      [F("Eg skjønar ikkje kva du meiner.", "skjønar", "skjønar = forstår."), F("Skjøna du oppgåva?", "skjøna", "skjøna — прошедшее от skjøne.")]),
    G("nynorsk", "B1", "adjektiv", "trist", "грустный", [S("nedfor", "подавленный")], "trist — о человеке и событии, nedfor — только о настроении человека.",
      [F("Ho har vore nedfor i det siste.", "nedfor", "nedfor — в плохом настроении."), F("Eg kjenner meg litt nedfor i dag.", "nedfor", "kjenne seg nedfor — чувствовать себя подавленно.")]),
    G("nynorsk", "B1", "substantiv", "meining", "мнение", [S("oppfatning", "мнение, взгляд", { fleirtal: "oppfatningar" })], "meining — «мнение» и «смысл», oppfatning — только «мнение», официальнее.",
      [F("Kva er di oppfatning av saka?", "oppfatning", "oppfatning = meining."), F("Vi har ulike oppfatningar om dette.", "oppfatningar", "ulike oppfatningar — разные мнения.")]),
    G("nynorsk", "B1", "verb", "hjelpe", "помогать", [S("bistå", "оказывать помощь", { presens: "bistår", preteritum: "bistod", perfektum: "har bistått" })], "hjelpe — обычное, bistå — официальное.",
      [F("Kommunen kan bistå med søknaden.", "bistå", "bistå med — помочь с (официально)."), F("Han bistod politiet i saka.", "bistod", "bistod — прошедшее от bistå.")]),
    /* Nynorsk B2 */
    G("nynorsk", "B2", "verb", "undersøkje", "исследовать", [S("granske", "тщательно расследовать", { presens: "granskar", preteritum: "granska", perfektum: "har granska" })], "undersøkje — «осмотреть, исследовать», granske — «тщательно расследовать».",
      [F("Ulukka skal granskast nøye.", "granskast", "granskast — пассив от granske."), F("Forskarane granska dataa.", "granska", "granska = undersøkte, но тщательнее.")]),
    G("nynorsk", "B2", "adjektiv", "tydeleg", "явный, ясный", [S("openber", "очевидный", { n: "openbert" })], "tydeleg — «ясный», openber — «очевидный», сильнее.",
      [F("Det er openbert at noko gjekk gale.", "openbert", "openbert — очевидно."), F("Det var ein openber feil i rapporten.", "openber", "ein openber feil — явная ошибка.")]),
    G("nynorsk", "B2", "substantiv", "grunn", "причина", [S("årsak", "причина", { bestemt: "årsaka", fleirtal: "årsaker" })], "grunn — в быту, årsak — в анализе и отчётах.",
      [F("Årsaka til brannen er ukjend.", "årsaka", "årsaka = grunnen."), F("Det er fleire årsaker til problemet.", "årsaker", "fleire årsaker — несколько причин.")]),
    G("nynorsk", "B2", "verb", "redusere", "сокращать", [S("minske", "уменьшать(ся)", { presens: "minskar", preteritum: "minska", perfektum: "har minska" })], "redusere — официальное, minske — более норвежское.",
      [F("Vi må minske utsleppa.", "minske", "minske = redusere."), F("Interessa har minska dei siste åra.", "minska", "har minska — уменьшилась.")]),
    G("nynorsk", "B2", "adjektiv", "naudsynt", "необходимый", [S("påkravd", "обязательный, требуемый")], "naudsynt — «необходимый», påkravd — «требуемый правилами».",
      [F("Det er ikkje påkravd med påmelding.", "påkravd", "påkravd — обязательно по правилам."), F("Løyve er påkravd for å byggje her.", "påkravd", "påkravd = naudsynt по закону.")]),
    G("nynorsk", "B2", "substantiv", "endring", "изменение", [S("forandring", "перемена", { bestemt: "forandringa", fleirtal: "forandringar" })], "endring — нейтрально и официально, forandring — «перемена», о жизни и людях.",
      [F("Det har skjedd store forandringar i byen.", "forandringar", "forandringar = endringar."), F("Forandringa kom brått.", "forandringa", "forandringa — эта перемена.")]),
    G("nynorsk", "B2", "verb", "vise", "показывать", [S("demonstrere", "демонстрировать", { presens: "demonstrerer", preteritum: "demonstrerte", perfektum: "har demonstrert" })], "vise — общее, demonstrere — «наглядно показать».",
      [F("Studien demonstrerer ein klar samanheng.", "demonstrerer", "demonstrerer = viser."), F("Ho demonstrerte korleis maskina verkar.", "demonstrerte", "demonstrerte — показала наглядно.")])
  ];

  /* ---------------- устойчивые выражения ---------------- */
  /* X(вариант, уровень, выражение, дословно, смысл, когда, регистр, теги, [пример no, ru], [[предложение, accepted, hint?] ×3], частая ошибка?) */
  var X = function (v, l, expr, lit, mean, use, reg, tags, ex, gaps, mistake) {
    return { variant: v, level: l, expression: expr, literalRu: lit, meaningRu: mean, usageRu: use, register: reg, tags: tags,
      examples: [{ no: ex[0], ru: ex[1] }], commonMistakeRu: mistake,
      gaps: gaps.map(function (g) { return { sentence: g[0], accepted: typeof g[1] === "string" ? [g[1]] : g[1], hintRu: g[2] }; }) };
  };
  var expr = [
    /* Bokmål A1 */
    X("bokmal", "A1", "takk for maten", "спасибо за еду", "спасибо за угощение (после еды)", "Говорят хозяину или тому, кто готовил, когда встают из-за стола. Ответ — Velbekomme!", "neutral", ["вежливость", "еда"],
      ["Takk for maten, det var veldig godt!", "Спасибо за еду, было очень вкусно!"],
      [["Middagen var deilig. ____!", "takk for maten"], ["Etter middagen sier Ola til mora: «____, mamma!»", "takk for maten"], ["– ____! – Velbekomme!", "takk for maten", "Что говорят после еды?"]],
      "Забывают сказать: в Норвегии это почти обязательно."),
    X("bokmal", "A1", "ha en fin dag", "имей хороший день", "хорошего дня", "Пожелание при прощании — в магазине, на работе, с друзьями.", "neutral", ["вежливость"],
      ["Takk for hjelpen, og ha en fin dag!", "Спасибо за помощь, хорошего дня!"],
      [["Takk for hjelpen, og ____!", "ha en fin dag"], ["Ha det, ____!", "ha en fin dag"], ["Kassereren smiler: «____!»", "ha en fin dag"]]),
    /* Bokmål A2 */
    X("bokmal", "A2", "ha vondt i", "иметь боль в", "болит (что-то)", "Говорят о боли в части тела: Jeg har vondt i hodet.", "neutral", ["здоровье"],
      ["Jeg har vondt i magen.", "У меня болит живот."],
      [["Jeg ____ hodet.", "har vondt i"], ["Hun ____ ryggen etter treningen.", ["har vondt i", "hadde vondt i"]], ["Har du ____ magen?", "vondt i"]],
      "Говорят «min hode gjør vondt». Естественно: Jeg har vondt i hodet."),
    X("bokmal", "A2", "bli kjent med", "стать знакомым с", "познакомиться (поближе)", "Познакомиться и узнать человека или место.", "neutral", ["общение"],
      ["Jeg vil gjerne bli kjent med deg.", "Я хотел бы познакомиться с тобой поближе."],
      [["Jeg vil gjerne ____ naboene.", "bli kjent med"], ["Hun ____ mange nye folk på jobben.", ["ble kjent med", "har blitt kjent med"]], ["Det er lett å ____ folk på tur.", "bli kjent med"]]),
    X("bokmal", "A2", "være lei av", "быть усталым от", "надоело", "Когда что-то надоело: Jeg er lei av regnet.", "colloquial", ["чувства"],
      ["Jeg er så lei av regnet!", "Мне так надоел дождь!"],
      [["Jeg ____ regnet!", "er lei av"], ["Barna ____ å vente.", ["er lei av", "var lei av"]], ["Etter ti år var han ____ jobben.", "lei av"]],
      "Путают с lei seg (грустный). Lei av — «надоело»."),
    X("bokmal", "A2", "få lov til å", "получить разрешение", "разрешено, можно", "Когда кто-то разрешает: Får jeg lov til å …?", "neutral", ["вежливость"],
      ["Får jeg lov til å åpne vinduet?", "Можно открыть окно?"],
      [["Barna ____ se på TV i kveld.", ["får lov til å", "fikk lov til å"]], ["Jeg ____ ta fri på fredag.", ["fikk lov til å", "får lov til å"]], ["Får jeg ____ låne bilen?", "lov til å"]]),
    X("bokmal", "A2", "gi beskjed", "дать сообщение", "сообщить, предупредить", "Сообщить кому-то о чём-то: Gi beskjed hvis du blir syk.", "neutral", ["работа", "общение"],
      ["Gi beskjed når du er hjemme.", "Сообщи, когда будешь дома."],
      [["____ hvis du blir syk!", "gi beskjed"], ["Hun ____ om at hun kommer sent.", ["ga beskjed", "gav beskjed", "har gitt beskjed"]], ["Kan du ____ til sjefen?", "gi beskjed"]]),
    X("bokmal", "A2", "ha det gøy", "иметь это весело", "весело проводить время", "Про веселье: на празднике, в отпуске.", "colloquial", ["чувства"],
      ["Vi hadde det gøy på festen.", "Нам было весело на вечеринке."],
      [["Vi ____ på festen i går.", "hadde det gøy"], ["____ på turen!", "ha det gøy"], ["Barna ____ i parken nå.", "har det gøy"]]),
    /* Bokmål B1 */
    X("bokmal", "B1", "ta hensyn til", "брать во внимание", "учитывать, считаться с", "Учитывать интересы людей или обстоятельства.", "neutral", ["общение", "мнение"],
      ["Vi må ta hensyn til naboene.", "Мы должны считаться с соседями."],
      [["Vi må ____ naboene når vi har fest.", "ta hensyn til"], ["Sjefen tok ikke ____ ønskene våre.", "hensyn til"], ["Man bør ____ at folk har ulike behov.", "ta hensyn til"]]),
    X("bokmal", "B1", "legge merke til", "положить отметку к", "заметить", "Заметить что-то глазами или вниманием.", "neutral", ["общение"],
      ["La du merke til at hun var trist?", "Ты заметил, что ей грустно?"],
      [["Jeg ____ at hun var trist.", "la merke til"], ["Har du ____ det nye skiltet?", "lagt merke til"], ["Folk ____ sjelden slike detaljer.", "legger merke til"]]),
    X("bokmal", "B1", "sette pris på", "ставить цену на", "ценить, быть благодарным", "Ценить помощь, внимание, вещи.", "neutral", ["вежливость", "чувства"],
      ["Jeg setter stor pris på hjelpen din.", "Я очень ценю твою помощь."],
      [["Jeg ____ hjelpen din.", "setter pris på"], ["Hun ____ at du ringte.", ["satte pris på", "setter pris på"]], ["Det er viktig å ____ det man har.", "sette pris på"]]),
    X("bokmal", "B1", "være enig med", "быть согласным с", "соглашаться с кем-то", "С человеком — enig med, с мнением — enig i.", "neutral", ["мнение"],
      ["Jeg er helt enig med deg.", "Я полностью с тобой согласен."],
      [["Jeg ____ deg.", "er enig med"], ["Er du ____ meg?", "enig med"], ["Hun var ikke ____ sjefen.", "enig med"]],
      "«enig på» — неверно. С человеком — med, с утверждением — i."),
    X("bokmal", "B1", "ha rett", "иметь право", "быть правым", "Когда человек прав. Не путать с ha rett til (иметь право на).", "neutral", ["мнение"],
      ["Du har rett, beklager.", "Ты прав, извини."],
      [["Du ____, det var feil av meg.", "har rett"], ["Hun ____ hele tiden.", "hadde rett"], ["Jeg tror ikke at han ____.", "har rett"]]),
    X("bokmal", "B1", "få til", "получить к", "суметь, справиться", "Суметь сделать что-то трудное: Jeg fikk det til!", "colloquial", ["работа"],
      ["Endelig fikk jeg det til!", "Наконец у меня получилось!"],
      [["Hun kan ____ alt hun vil.", "få til"], ["Hva har du ____ i dag?", "fått til"], ["Det er vanskelig å ____ en god løsning.", "få til"]]),
    X("bokmal", "B1", "holde på med", "держать на с", "заниматься (чем-то сейчас)", "Про занятие, которое идёт сейчас: Hva holder du på med?", "colloquial", ["время", "работа"],
      ["Hva holder du på med?", "Чем занимаешься?"],
      [["Jeg ____ en ny bok.", "holder på med"], ["Hun ____ oppgaven hele kvelden.", "holdt på med"], ["Vi ____ å pusse opp kjøkkenet.", "holder på med"]]),
    X("bokmal", "B1", "komme overens med", "прийти в согласие с", "ладить с кем-то", "Про отношения с людьми.", "neutral", ["общение"],
      ["Jeg kommer godt overens med kollegene.", "Я хорошо лажу с коллегами."],
      [["Jeg ____ alle kollegene mine.", "kommer overens med"], ["Det er lett å ____ ham.", "komme overens med"], ["Kommer du ____ naboen?", "overens med"]]),
    X("bokmal", "B1", "gå glipp av", "пройти мимо", "упустить, пропустить", "Пропустить что-то интересное или важное.", "neutral", ["время"],
      ["Du gikk glipp av en fin konsert.", "Ты пропустил хороший концерт."],
      [["Du ____ festen i går!", "gikk glipp av"], ["Jeg vil ikke ____ konserten.", "gå glipp av"], ["Har du ____ noe viktig?", "gått glipp av"]]),
    X("bokmal", "B1", "ta stilling til", "занять позицию к", "определиться, высказать позицию", "Принять решение по вопросу, особенно в работе и политике.", "formal", ["мнение", "работа"],
      ["Vi må ta stilling til forslaget.", "Нам нужно определиться с предложением."],
      [["Vi må ____ forslaget innen fredag.", "ta stilling til"], ["Kommunen har ikke ____ saken ennå.", "tatt stilling til"], ["Det er vanskelig å ____ slike spørsmål.", "ta stilling til"]]),
    /* Bokmål B2 */
    X("bokmal", "B2", "ta for gitt", "взять как данное", "принимать как должное", "Считать что-то само собой разумеющимся.", "neutral", ["мнение"],
      ["Vi tar for mye for gitt.", "Мы слишком многое принимаем как должное."],
      [["Vi må ikke ____ at alt går bra.", "ta for gitt"], ["Det kan ikke ____.", "tas for gitt"], ["Hun har aldri ____ at hun skulle få jobben.", "tatt for gitt"]]),
    X("bokmal", "B2", "på sikt", "на видимость", "в долгосрочной перспективе", "О планах и последствиях в будущем.", "formal", ["время", "работа"],
      ["På sikt vil dette lønne seg.", "В перспективе это окупится."],
      [["____ vil dette lønne seg.", "på sikt"], ["Endringene vil ____ gi lavere priser.", "på sikt"], ["Hva er planen ____?", "på sikt"]]),
    X("bokmal", "B2", "i lys av", "в свете", "с учётом, в свете (чего-то)", "Связывает вывод с новыми фактами; язык новостей и отчётов.", "formal", ["мнение"],
      ["I lys av dette må vi tenke nytt.", "В свете этого нужно мыслить по-новому."],
      [["____ de nye tallene må vi endre planen.", "i lys av"], ["Saken må ses ____ historien.", "i lys av"], ["Beslutningen er forståelig ____ situasjonen.", "i lys av"]]),
    X("bokmal", "B2", "legge vekt på", "положить вес на", "придавать значение, делать упор", "Что считается важным при выборе или оценке.", "formal", ["работа", "мнение"],
      ["Vi legger vekt på kvalitet.", "Мы делаем упор на качество."],
      [["Skolen ____ samarbeid.", "legger vekt på"], ["Juryen ____ originalitet.", ["la vekt på", "legger vekt på"]], ["Vi bør ____ kvalitet framfor pris.", "legge vekt på"]]),
    X("bokmal", "B2", "stille spørsmål ved", "ставить вопрос при", "ставить под сомнение", "Сомневаться в чём-то открыто.", "formal", ["мнение"],
      ["Mange stiller spørsmål ved planen.", "Многие ставят план под сомнение."],
      [["Forskerne ____ resultatene.", ["stiller spørsmål ved", "stilte spørsmål ved"]], ["Mange har ____ beslutningen.", "stilt spørsmål ved"], ["Det er lov å ____ autoriteter.", "stille spørsmål ved"]]),
    X("bokmal", "B2", "være i ferd med å", "быть в ходе", "вот-вот, как раз собираться", "Действие вот-вот начнётся или уже идёт.", "neutral", ["время"],
      ["Toget er i ferd med å gå.", "Поезд вот-вот уйдёт."],
      [["Toget ____ gå.", "er i ferd med å"], ["Vi ____ flytte da telefonen ringte.", "var i ferd med å"], ["Isen ____ smelte.", "er i ferd med å"]]),
    X("bokmal", "B2", "bite i det sure eplet", "укусить кислое яблоко", "смириться с неприятным", "Сделать неприятное, но неизбежное.", "colloquial", ["чувства"],
      ["Vi må bare bite i det sure eplet.", "Придётся смириться."],
      [["Vi måtte ____ og betale boten.", "bite i det sure eplet"], ["Hun ____ og sa unnskyld.", "bet i det sure eplet"], ["Noen ganger må man bare ____.", "bite i det sure eplet"]]),
    X("bokmal", "B2", "ha noe på hjertet", "иметь что-то на сердце", "хотеть сказать что-то важное", "Когда у человека есть что сказать, что его волнует.", "neutral", ["чувства", "общение"],
      ["Har du noe på hjertet?", "Тебя что-то беспокоит? Хочешь что-то сказать?"],
      [["Du ser ut som du ____.", "har noe på hjertet"], ["Hvis du ____, kan du ringe meg.", "har noe på hjertet"], ["Hun hadde lenge ____.", "hatt noe på hjertet"]]),
    X("bokmal", "B2", "falle i smak", "упасть во вкус", "понравиться", "О том, что понравилось людям: идея, еда, подарок.", "neutral", ["мнение"],
      ["Forslaget falt i smak.", "Предложение понравилось."],
      [["Forslaget ____ hos ledelsen.", "falt i smak"], ["Jeg håper gaven ____.", "faller i smak"], ["Den nye serien har ____ hos publikum.", "falt i smak"]]),
    X("bokmal", "B2", "gå hånd i hånd", "идти рука в руке", "идти рука об руку, быть связанными", "Две вещи всегда идут вместе.", "neutral", ["мнение"],
      ["Frihet og ansvar går hånd i hånd.", "Свобода и ответственность идут рука об руку."],
      [["Frihet og ansvar ____.", "går hånd i hånd"], ["Vekst og miljø må ____.", "gå hånd i hånd"], ["Tidligere ____ teknologi og fremskritt.", "gikk hånd i hånd"]]),

    /* Nynorsk A1 */
    X("nynorsk", "A1", "takk for sist", "спасибо за прошлый раз", "спасибо за прошлую встречу", "Говорят при новой встрече с тем, с кем недавно проводили время.", "neutral", ["вежливость"],
      ["Hei! Takk for sist!", "Привет! Спасибо за прошлую встречу!"],
      [["Hei, Ola! ____! Det var ein hyggeleg kveld.", "takk for sist"], ["____! Det var så koseleg hos dykk i laurdags.", "takk for sist"], ["Hei igjen, og ____!", "takk for sist"]]),
    X("nynorsk", "A1", "kos deg", "уюти себя", "хорошо тебе провести время", "Пожелание тому, кто идёт отдыхать. Многим — kos dykk.", "colloquial", ["вежливость"],
      ["Skal du på hytta? Kos deg!", "Едешь на дачу? Хорошо отдохнуть!"],
      [["Skal du på konsert i kveld? ____!", "kos deg"], ["De skal på hytta? ____!", "kos dykk", "Обращаешься к нескольким людям."], ["Eg skal ete middag med vener. – Så hyggeleg, ____!", "kos deg"]]),
    X("nynorsk", "A1", "vi snakkast", "мы поговоримся", "созвонимся, ещё поговорим", "Дружеское прощание.", "colloquial", ["вежливость"],
      ["Ha det, vi snakkast!", "Пока, созвонимся!"],
      [["Eg må springe no. ____!", "vi snakkast"], ["Takk for praten. ____ i morgon!", "vi snakkast"], ["Ha det, ____!", "vi snakkast"]]),
    X("nynorsk", "A1", "glede seg til", "радовать себя к", "с нетерпением ждать", "Радоваться будущему. Местоимение меняется: gler meg, gler oss, gler seg.", "neutral", ["чувства", "время"],
      ["Eg gler meg til sommaren.", "Жду не дождусь лета."],
      [["Eg ____ ferien!", "gler meg til"], ["Vi ____ å sjå dykk!", "gler oss til"], ["Borna ____ julaftan.", "gler seg til"]],
      "Забывают местоимение: «eg gler til». Правильно: eg gler meg til."),
    X("nynorsk", "A1", "takk for maten", "спасибо за еду", "спасибо за угощение (после еды)", "Говорят после еды тому, кто готовил. Ответ — Velbekomme!", "neutral", ["вежливость", "еда"],
      ["Takk for maten, det var veldig godt!", "Спасибо за еду, было очень вкусно!"],
      [["Middagen var nydeleg. ____!", "takk for maten"], ["Etter middagen seier Ola til mor si: «____!»", "takk for maten"], ["– ____! – Velbekomme!", "takk for maten", "Что говорят после еды?"]]),
    X("nynorsk", "A1", "ha ein fin dag", "имей хороший день", "хорошего дня", "Пожелание при прощании.", "neutral", ["вежливость"],
      ["Takk for hjelpa, og ha ein fin dag!", "Спасибо за помощь, хорошего дня!"],
      [["Takk for hjelpa, og ____!", "ha ein fin dag"], ["Ha det, ____!", "ha ein fin dag"], ["Kasseraren smiler: «____!»", "ha ein fin dag"]]),
    /* Nynorsk A2 */
    X("nynorsk", "A2", "vere glad i", "быть радым в", "любить (человека, занятие, место)", "Тёплое «люблю». Нюнорск: vere (букмол: være).", "neutral", ["чувства"],
      ["Eg er glad i deg.", "Я тебя люблю."],
      [["Eg ____ deg.", "er glad i"], ["Ho ____ å lage mat.", "er glad i"], ["Vi har alltid ____ fjellet.", "vore glad i"]],
      "Путают с glad for (рад чему-то)."),
    X("nynorsk", "A2", "ta det med ro", "взять это со спокойствием", "не торопиться, расслабиться", "Совет успокоиться или описание отдыха.", "colloquial", ["чувства", "время"],
      ["Ta det med ro, vi rekk det.", "Не спеши, мы успеем."],
      [["Du treng ikkje stresse, ____!", "ta det med ro"], ["I helga skal eg berre ____.", "ta det med ro"], ["Han ____ etter operasjonen.", "tok det med ro"]]),
    X("nynorsk", "A2", "ha det travelt", "иметь это занято", "быть очень занятым", "Когда много дел.", "neutral", ["работа", "время"],
      ["Eg har det travelt i dag.", "Сегодня я очень занят."],
      [["Orsak, eg ____ i dag.", "har det travelt"], ["Vi ____ på jobben i førre veke.", "hadde det travelt"], ["Har du ____ no?", "det travelt"]]),
    X("nynorsk", "A2", "det spelar inga rolle", "это не играет никакой роли", "неважно, всё равно", "Когда тебе всё равно.", "neutral", ["мнение"],
      ["Te eller kaffi? – Det spelar inga rolle.", "Чай или кофе? — Неважно."],
      [["Vil du ha te eller kaffi? – ____, begge er fint.", "det spelar inga rolle"], ["____ om du kjem litt seint.", "det spelar inga rolle"], ["Vi kan ta buss eller tog, ____ for meg.", "det spelar inga rolle"]]),
    X("nynorsk", "A2", "ha vondt i", "иметь боль в", "болит (что-то)", "О боли в части тела.", "neutral", ["здоровье"],
      ["Eg har vondt i magen.", "У меня болит живот."],
      [["Eg ____ hovudet.", "har vondt i"], ["Ho ____ ryggen etter treninga.", ["har vondt i", "hadde vondt i"]], ["Har du ____ magen?", "vondt i"]]),
    X("nynorsk", "A2", "bli kjend med", "стать знакомым с", "познакомиться (поближе)", "Нюнорск: kjend (букмол: kjent).", "neutral", ["общение"],
      ["Eg vil gjerne bli kjend med deg.", "Я хотел бы познакомиться с тобой поближе."],
      [["Eg vil gjerne ____ naboane.", "bli kjend med"], ["Ho ____ mange nye folk på jobben.", ["vart kjend med", "har vorte kjend med", "har blitt kjend med"]], ["Det er lett å ____ folk på tur.", "bli kjend med"]]),
    X("nynorsk", "A2", "vere lei av", "быть усталым от", "надоело", "Когда что-то надоело.", "colloquial", ["чувства"],
      ["Eg er så lei av regnet!", "Мне так надоел дождь!"],
      [["Eg ____ regnet!", "er lei av"], ["Borna ____ å vente.", ["er lei av", "var lei av"]], ["Etter ti år var han ____ jobben.", "lei av"]]),
    X("nynorsk", "A2", "få lov til å", "получить разрешение", "разрешено, можно", "Когда кто-то разрешает.", "neutral", ["вежливость"],
      ["Får eg lov til å opne vindauget?", "Можно открыть окно?"],
      [["Borna ____ sjå på TV i kveld.", ["får lov til å", "fekk lov til å"]], ["Eg ____ ta fri på fredag.", ["fekk lov til å", "får lov til å"]], ["Får eg ____ låne bilen?", "lov til å"]]),
    X("nynorsk", "A2", "gi beskjed", "дать сообщение", "сообщить, предупредить", "Сообщить кому-то о чём-то.", "neutral", ["работа", "общение"],
      ["Gi beskjed når du er heime.", "Сообщи, когда будешь дома."],
      [["____ viss du blir sjuk!", "gi beskjed"], ["Ho ____ om at ho kjem seint.", ["gav beskjed", "har gitt beskjed", "har gjeve beskjed"]], ["Kan du ____ til sjefen?", "gi beskjed"]]),
    X("nynorsk", "A2", "ha det gøy", "иметь это весело", "весело проводить время", "Про веселье.", "colloquial", ["чувства"],
      ["Vi hadde det gøy på festen.", "Нам было весело на вечеринке."],
      [["Vi ____ på festen i går.", "hadde det gøy"], ["____ på turen!", "ha det gøy"], ["Borna ____ i parken no.", "har det gøy"]]),
    /* Nynorsk B1 */
    X("nynorsk", "B1", "ta omsyn til", "брать во внимание", "учитывать, считаться с", "Нюнорск: omsyn (букмол: hensyn).", "neutral", ["общение", "мнение"],
      ["Vi må ta omsyn til naboane.", "Мы должны считаться с соседями."],
      [["Vi må ____ naboane når vi har fest.", "ta omsyn til"], ["Sjefen tok ikkje ____ ønska våre.", "omsyn til"], ["Ein bør ____ at folk har ulike behov.", "ta omsyn til"]]),
    X("nynorsk", "B1", "leggje merke til", "положить отметку к", "заметить", "Нюнорск: leggje – legg – la – har lagt.", "neutral", ["общение"],
      ["La du merke til at ho var trist?", "Ты заметил, что ей грустно?"],
      [["Eg ____ at ho var trist.", "la merke til"], ["Har du ____ det nye skiltet?", "lagt merke til"], ["Folk ____ sjeldan slike detaljar.", "legg merke til"]]),
    X("nynorsk", "B1", "setje pris på", "ставить цену на", "ценить", "Нюнорск: setje – set – sette – har sett.", "neutral", ["вежливость", "чувства"],
      ["Eg set stor pris på hjelpa di.", "Я очень ценю твою помощь."],
      [["Eg ____ hjelpa di.", "set pris på"], ["Ho ____ at du ringde.", ["sette pris på", "set pris på"]], ["Det er viktig å ____ det ein har.", "setje pris på"]]),
    X("nynorsk", "B1", "vere einig med", "быть согласным с", "соглашаться с кем-то", "Нюнорск: einig (букмол: enig).", "neutral", ["мнение"],
      ["Eg er heilt einig med deg.", "Я полностью с тобой согласен."],
      [["Eg ____ deg.", "er einig med"], ["Er du ____ meg?", "einig med"], ["Ho var ikkje ____ sjefen.", "einig med"]]),
    X("nynorsk", "B1", "ha rett", "иметь право", "быть правым", "Когда человек прав.", "neutral", ["мнение"],
      ["Du har rett, orsak.", "Ты прав, извини."],
      [["Du ____, det var feil av meg.", "har rett"], ["Ho ____ heile tida.", "hadde rett"], ["Eg trur ikkje at han ____.", "har rett"]]),
    X("nynorsk", "B1", "få til", "получить к", "суметь, справиться", "Суметь сделать трудное.", "colloquial", ["работа"],
      ["Endeleg fekk eg det til!", "Наконец у меня получилось!"],
      [["Ho kan ____ alt ho vil.", "få til"], ["Kva har du ____ i dag?", "fått til"], ["Det er vanskeleg å ____ ei god løysing.", "få til"]]),
    X("nynorsk", "B1", "halde på med", "держать на с", "заниматься (чем-то сейчас)", "Нюнорск: halde – held – heldt.", "colloquial", ["время", "работа"],
      ["Kva held du på med?", "Чем занимаешься?"],
      [["Eg ____ ei ny bok.", "held på med"], ["Ho ____ oppgåva heile kvelden.", "heldt på med"], ["Vi ____ å pusse opp kjøkenet.", "held på med"]]),
    X("nynorsk", "B1", "kome overeins med", "прийти в согласие с", "ладить с кем-то", "Нюнорск: kome – kjem.", "neutral", ["общение"],
      ["Eg kjem godt overeins med kollegaene.", "Я хорошо лажу с коллегами."],
      [["Eg ____ alle kollegaene mine.", "kjem overeins med"], ["Det er lett å ____ han.", "kome overeins med"], ["Kjem du ____ naboen?", "overeins med"]]),
    X("nynorsk", "B1", "gå glipp av", "пройти мимо", "упустить, пропустить", "Пропустить интересное.", "neutral", ["время"],
      ["Du gjekk glipp av ein fin konsert.", "Ты пропустил хороший концерт."],
      [["Du ____ festen i går!", "gjekk glipp av"], ["Eg vil ikkje ____ konserten.", "gå glipp av"], ["Har du ____ noko viktig?", "gått glipp av"]]),
    X("nynorsk", "B1", "ta stilling til", "занять позицию к", "определиться, высказать позицию", "Принять решение по вопросу.", "formal", ["мнение", "работа"],
      ["Vi må ta stilling til forslaget.", "Нам нужно определиться с предложением."],
      [["Vi må ____ forslaget innan fredag.", "ta stilling til"], ["Kommunen har ikkje ____ saka enno.", ["teke stilling til", "tatt stilling til"]], ["Det er vanskeleg å ____ slike spørsmål.", "ta stilling til"]]),
    /* Nynorsk B2 */
    X("nynorsk", "B2", "ta for gitt", "взять как данное", "принимать как должное", "Считать само собой разумеющимся.", "neutral", ["мнение"],
      ["Vi tek for mykje for gitt.", "Мы слишком многое принимаем как должное."],
      [["Vi må ikkje ____ at alt går bra.", "ta for gitt"], ["Det kan ikkje ____.", "takast for gitt"], ["Ho har aldri ____ at ho skulle få jobben.", ["teke for gitt", "tatt for gitt"]]]),
    X("nynorsk", "B2", "på sikt", "на видимость", "в долгосрочной перспективе", "О будущих последствиях.", "formal", ["время", "работа"],
      ["På sikt vil dette løne seg.", "В перспективе это окупится."],
      [["____ vil dette løne seg.", "på sikt"], ["Endringane vil ____ gi lågare prisar.", "på sikt"], ["Kva er planen ____?", "på sikt"]]),
    X("nynorsk", "B2", "i lys av", "в свете", "с учётом, в свете (чего-то)", "Язык новостей и отчётов.", "formal", ["мнение"],
      ["I lys av dette må vi tenkje nytt.", "В свете этого нужно мыслить по-новому."],
      [["____ dei nye tala må vi endre planen.", "i lys av"], ["Saka må sjåast ____ historia.", "i lys av"], ["Avgjerda er forståeleg ____ situasjonen.", "i lys av"]]),
    X("nynorsk", "B2", "leggje vekt på", "положить вес на", "придавать значение", "Что считается важным.", "formal", ["работа", "мнение"],
      ["Vi legg vekt på kvalitet.", "Мы делаем упор на качество."],
      [["Skulen ____ samarbeid.", "legg vekt på"], ["Juryen ____ originalitet.", ["la vekt på", "legg vekt på"]], ["Vi bør ____ kvalitet framfor pris.", "leggje vekt på"]]),
    X("nynorsk", "B2", "stille spørsmål ved", "ставить вопрос при", "ставить под сомнение", "Открыто сомневаться.", "formal", ["мнение"],
      ["Mange stiller spørsmål ved planen.", "Многие ставят план под сомнение."],
      [["Forskarane ____ resultata.", ["stiller spørsmål ved", "stilte spørsmål ved"]], ["Mange har ____ avgjerda.", "stilt spørsmål ved"], ["Det er lov å ____ autoritetar.", "stille spørsmål ved"]]),
    X("nynorsk", "B2", "vere i ferd med å", "быть в ходе", "вот-вот, как раз собираться", "Действие вот-вот начнётся.", "neutral", ["время"],
      ["Toget er i ferd med å gå.", "Поезд вот-вот уйдёт."],
      [["Toget ____ gå.", "er i ferd med å"], ["Vi ____ flytte då telefonen ringde.", "var i ferd med å"], ["Isen ____ smelte.", "er i ferd med å"]]),
    X("nynorsk", "B2", "bite i det sure eplet", "укусить кислое яблоко", "смириться с неприятным", "Сделать неприятное, но неизбежное.", "colloquial", ["чувства"],
      ["Vi må berre bite i det sure eplet.", "Придётся смириться."],
      [["Vi måtte ____ og betale bota.", "bite i det sure eplet"], ["Ho ____ og sa orsak.", "beit i det sure eplet"], ["Nokre gonger må ein berre ____.", "bite i det sure eplet"]]),
    X("nynorsk", "B2", "ha noko på hjartet", "иметь что-то на сердце", "хотеть сказать что-то важное", "Нюнорск: noko, hjartet (букмол: noe, hjertet).", "neutral", ["чувства", "общение"],
      ["Har du noko på hjartet?", "Тебя что-то беспокоит?"],
      [["Du ser ut som du ____.", "har noko på hjartet"], ["Viss du ____, kan du ringje meg.", "har noko på hjartet"], ["Ho hadde lenge ____.", "hatt noko på hjartet"]]),
    X("nynorsk", "B2", "falle i smak", "упасть во вкус", "понравиться", "О том, что понравилось людям.", "neutral", ["мнение"],
      ["Forslaget fall i smak.", "Предложение понравилось."],
      [["Forslaget ____ hos leiinga.", "fall i smak"], ["Eg håpar gåva ____.", "fell i smak"], ["Den nye serien har ____ hos publikum.", "falle i smak"]]),
    X("nynorsk", "B2", "gå hand i hand", "идти рука в руке", "идти рука об руку", "Нюнорск: hand (букмол: hånd).", "neutral", ["мнение"],
      ["Fridom og ansvar går hand i hand.", "Свобода и ответственность идут рука об руку."],
      [["Fridom og ansvar ____.", "går hand i hand"], ["Vekst og miljø må ____.", "gå hand i hand"], ["Tidlegare ____ teknologi og framsteg.", "gjekk hand i hand"]])
  ];

  /* ---------------- слова Ord ---------------- */
  var W = function (variant, level, pos, lemma, extra, cards) { var w = Object.assign({ variant: variant, level: level, pos: pos, lemma: lemma, cards: cards }, extra); return w; };
  var words = [
    /* Bokmål B1 */
    W("bokmal", "B1", "substantiv", "samfunn", { gender: "n",
      forms: { "ubestemt entall": "et samfunn", "bestemt entall": "samfunnet", "ubestemt flertall": "samfunn", "bestemt flertall": "samfunnene" },
      translationRu: "общество; сообщество",
      explanationRu: "Общество как система людей и институтов: det norske samfunnet. Ещё «сообщество, посёлок»: et lite samfunn. Во множественном числе без окончания, как hus.",
      commonMistakeRu: "«samfunner» — правильно samfunn.",
      examples: [{ no: "Det norske samfunnet er ganske likestilt.", ru: "Норвежское общество довольно равноправное." }] }, [
      [["Vi lever i et moderne samfunn.", null, null], ["Vi lever i en moderne samfunn.", "samfunn — средний род: et samfunn.", "agreement"], ["Vi lever i et moderne samfunnet.", "После et — неопределённая форма.", "form"], ["Vi i et moderne samfunn lever.", "Глагол на втором месте: Vi lever i …", "word_order"]],
      [["Mange samfunner har lignende problemer.", "Мн. ч. без окончания: samfunn.", "form"], ["Mange samfunn har lignende problemer.", null, null], ["Mange samfunnene har lignende problemer.", "После mange — неопределённая форма.", "form"], ["Mange samfunn lignende problemer har.", "Глагол на втором месте: … har lignende problemer.", "word_order"]],
      [["Samfunn har endret seg mye.", "Конкретное общество — samfunnet.", "form"], ["Samfunnet har endret seg mye i morgen.", "Прошедшее время не сочетается с «завтра».", "meaning"], ["Samfunnet har endret seg mye på de siste årene.", "Без предлога: de siste årene (или i de siste årene).", "preposition"], ["Samfunnet har endret seg mye.", null, null]]]),
    W("bokmal", "B1", "verb", "påvirke", {
      forms: { infinitiv: "å påvirke", presens: "påvirker", preteritum: "påvirket", perfektum: "har påvirket", imperativ: "påvirk!" },
      translationRu: "влиять",
      explanationRu: "Влиять на кого-то или что-то. Дополнение идёт прямо, без предлога: påvirke noen (по-русски «влиять на»). Существительное — påvirkning.",
      commonMistakeRu: "«påvirke på noen» — предлог не нужен.",
      examples: [{ no: "Været påvirker humøret mitt.", ru: "Погода влияет на моё настроение." }] }, [
      [["Været påvirker på humøret mitt.", "Без предлога: påvirker humøret.", "preposition"], ["Været påvirker humøret mitt.", null, null], ["Været påvirke humøret mitt.", "В настоящем — påvirker.", "form"], ["Været humøret mitt påvirker.", "Глагол на втором месте.", "word_order"]],
      [["Reklame har påvirket valget hennes.", null, null], ["Reklame har påvirker valget hennes.", "После har — påvirket.", "form"], ["Reklame har påvirket på valget hennes.", "Без предлога.", "preposition"], ["Reklame påvirket har valget hennes.", "Порядок: Reklame har påvirket.", "word_order"]],
      [["Hvordan stress påvirker søvnen?", "В вопросе глагол после вопросительного слова: Hvordan påvirker stress …", "word_order"], ["Hvordan påvirker stress på søvnen?", "Без предлога.", "preposition"], ["Hvordan påvirker stress søvnen i går?", "Настоящее время не сочетается с «вчера».", "meaning"], ["Hvordan påvirker stress søvnen?", null, null]]]),
    W("bokmal", "B1", "adjektiv", "ansvarlig", {
      forms: { "m/f": "ansvarlig", n: "ansvarlig", "flertall/bestemt": "ansvarlige", komparativ: "mer ansvarlig", superlativ: "mest ansvarlig" },
      translationRu: "ответственный",
      explanationRu: "Ответственный — о человеке и «отвечающий за что-то»: være ansvarlig for noe. У прилагательных на -ig в среднем роде нет -t: et ansvarlig valg.",
      commonMistakeRu: "«ansvarlig om» — правильно ansvarlig for.",
      examples: [{ no: "Hvem er ansvarlig for prosjektet?", ru: "Кто отвечает за проект?" }] }, [
      [["Hvem er ansvarlig om prosjektet?", "Отвечать за — ansvarlig for.", "preposition"], ["Hvem ansvarlig er for prosjektet?", "В вопросе: Hvem er ansvarlig …", "word_order"], ["Hvem er ansvarlig for prosjektet?", null, null], ["Hvem er ansvarlig for været i morgen?", "За погоду никто не отвечает — по смыслу не подходит.", "meaning"]],
      [["Foreldrene er ansvarlige for barna.", null, null], ["Foreldrene er ansvarlig for barna.", "Мн. ч.: ansvarlige.", "agreement"], ["Foreldrene er ansvarlige til barna.", "Отвечать за — for.", "preposition"], ["Foreldrene ansvarlige er for barna.", "Глагол на втором месте.", "word_order"]],
      [["Det var et ansvarligt valg.", "У -ig в ср. роде нет -t: ansvarlig.", "form"], ["Det var en ansvarlig valg.", "valg — средний род: et valg.", "agreement"], ["Det var et ansvarlige valg.", "Ед. ч.: et ansvarlig valg.", "agreement"], ["Det var et ansvarlig valg.", null, null]]]),
    W("bokmal", "B1", "adverb", "dessverre", { subtype: "andre",
      forms: { form: "dessverre" },
      translationRu: "к сожалению",
      explanationRu: "К сожалению. В начале предложения вызывает инверсию: Dessverre kan jeg ikke komme. В середине стоит после глагола и перед ikke: Jeg kan dessverre ikke komme.",
      commonMistakeRu: "«Dessverre jeg kan ikke» — после наречия в начале глагол на втором месте.",
      examples: [{ no: "Dessverre kan jeg ikke komme i kveld.", ru: "К сожалению, я не смогу прийти сегодня вечером." }] }, [
      [["Dessverre kan jeg ikke komme.", null, null], ["Dessverre jeg kan ikke komme.", "V2: Dessverre kan jeg …", "word_order"], ["Dessverre kan jeg ikke kommer.", "После kan — инфинитив: komme.", "form"], ["Dessverre kan jeg komme ikke.", "ikke стоит перед инфинитивом: kan ikke komme.", "word_order"]],
      [["Butikken dessverre er stengt.", "Наречие после глагола: er dessverre stengt.", "word_order"], ["Butikken er dessverre stengt.", null, null], ["Butikken er dessverre stengt, så vi er glade.", "«К сожалению» и «рады» противоречат друг другу.", "meaning"], ["Butikken er dessverres stengt.", "Наречие не изменяется: dessverre.", "form"]],
      [["Vi dessverre har ikke tid.", "Наречие после глагола: har dessverre ikke.", "word_order"], ["Vi har dessverre ikke tid, heldigvis.", "dessverre и heldigvis противоречат друг другу.", "meaning"], ["Vi har ikke dessverre tid.", "dessverre стоит перед ikke.", "word_order"], ["Vi har dessverre ikke tid.", null, null]]]),
    W("bokmal", "B1", "konjunksjon", "mens", {
      forms: { form: "mens" },
      translationRu: "пока, в то время как; а (контраст)",
      explanationRu: "Mens — «пока, в то время как» (одновременность) и «а, тогда как» (контраст). Это подчинительный союз: порядок слов прямой, ikke стоит перед глаголом: mens jeg ikke var hjemme.",
      commonMistakeRu: "После mens не нужна инверсия: mens jeg lagde mat, а не «mens lagde jeg mat».",
      examples: [{ no: "Hun ringte mens jeg lagde mat.", ru: "Она позвонила, пока я готовил." }] }, [
      [["Hun ringte mens lagde jeg mat.", "В придаточном прямой порядок: mens jeg lagde.", "word_order"], ["Hun ringte mens jeg lagde mat.", null, null], ["Hun ringte mens jeg lage mat.", "Нужно прошедшее: lagde.", "form"], ["Hun ringte mens jeg sov og var våken.", "Нельзя одновременно спать и бодрствовать.", "meaning"]],
      [["Han liker kaffe, mens hun liker te.", null, null], ["Han liker kaffe, mens liker hun te.", "В придаточном прямой порядок: mens hun liker.", "word_order"], ["Han liker kaffe, mens hun liker kaffe.", "mens здесь задаёт контраст, а контраста нет.", "meaning"], ["Han liker kaffe, mens hun like te.", "В настоящем — liker.", "form"]],
      [["Noen kom inn mens vi var ikke hjemme.", "В придаточном ikke перед глаголом: mens vi ikke var.", "word_order"], ["Noen kom inn mens vi ikke er hjemme.", "Нужно прошедшее: var.", "form"], ["Noen kom inn mens ikke vi var hjemme.", "Порядок: mens vi ikke var.", "word_order"], ["Noen kom inn mens vi ikke var hjemme.", null, null]]]),
    /* Bokmål B2 */
    W("bokmal", "B2", "substantiv", "forutsetning", { gender: "m",
      forms: { "ubestemt entall": "en forutsetning", "bestemt entall": "forutsetningen", "ubestemt flertall": "forutsetninger", "bestemt flertall": "forutsetningene" },
      translationRu: "предпосылка, условие",
      explanationRu: "Условие, необходимое для чего-то: en forutsetning for suksess. Устойчиво: på forutsetning av at … — при условии, что … . Формальное слово.",
      commonMistakeRu: "«forutsetning til» — правильно forutsetning for.",
      examples: [{ no: "God helse er en forutsetning for et langt liv.", ru: "Хорошее здоровье — условие долгой жизни." }] }, [
      [["God helse er en forutsetning for et langt liv.", null, null], ["God helse er en forutsetning til et langt liv.", "Условие для — forutsetning for.", "preposition"], ["God helse er et forutsetning for et langt liv.", "Мужской род: en forutsetning.", "agreement"], ["God helse er en forutsetningen for et langt liv.", "После en — неопределённая форма.", "form"]],
      [["Det finnes flere forutsetningene for suksess.", "После flere — неопределённая форма.", "form"], ["Det finnes flere forutsetning for suksess.", "Мн. ч.: forutsetninger.", "form"], ["Det finnes flere forutsetninger for suksess.", null, null], ["Det flere forutsetninger finnes for suksess.", "Глагол на втором месте: Det finnes …", "word_order"]],
      [["Avtalen bygger visse forutsetninger på.", "Предлог перед дополнением: bygger på visse …", "word_order"], ["Avtalen bygger til visse forutsetninger.", "bygge på — основываться на.", "preposition"], ["Avtalen bygger på visse forutsetning.", "После visse — мн. ч.", "form"], ["Avtalen bygger på visse forutsetninger.", null, null]]]),
    W("bokmal", "B2", "verb", "understreke", {
      forms: { infinitiv: "å understreke", presens: "understreker", preteritum: "understreket", perfektum: "har understreket", imperativ: "understrek!" },
      translationRu: "подчёркивать",
      explanationRu: "Подчеркнуть — буквально (линией) и в переносном смысле «особо отметить»: Ministeren understreket at … . Дополнение без предлога: understreke noe / understreke at …",
      commonMistakeRu: "«understreke om» — предлог не нужен.",
      examples: [{ no: "Hun understreket at saken var viktig.", ru: "Она подчеркнула, что дело важное." }] }, [
      [["Hun understreket om at saken var viktig.", "Без предлога: understreket at …", "preposition"], ["Hun understreket at saken var viktig.", null, null], ["Hun understreket at var saken viktig.", "В придаточном прямой порядок: at saken var.", "word_order"], ["Hun understrek at saken var viktig.", "Прошедшее: understreket.", "form"]],
      [["Rapporten understreker behovet for endring.", null, null], ["Rapporten understreker på behovet for endring.", "Без предлога.", "preposition"], ["Rapporten understreke behovet for endring.", "В настоящем — understreker.", "form"], ["Rapporten behovet for endring understreker.", "Глагол на втором месте.", "word_order"]],
      [["Jeg vil understreker at ingen har gjort noe galt.", "После vil — инфинитив: understreke.", "form"], ["Jeg vil understreke at ingen har gjort noe galt.", null, null], ["Jeg vil understreke at ingen har noe galt gjort.", "Порядок: har gjort noe galt.", "word_order"], ["Jeg vil understreke om at ingen har gjort noe galt.", "Без предлога.", "preposition"]]]),
    W("bokmal", "B2", "adjektiv", "omfattende", {
      forms: { "m/f": "omfattende", n: "omfattende", "flertall/bestemt": "omfattende", komparativ: "mer omfattende", superlativ: "mest omfattende" },
      translationRu: "обширный, масштабный",
      explanationRu: "Обширный, масштабный, всесторонний: omfattende endringer, en omfattende rapport. Не изменяется по родам и числам, как причастия на -ende.",
      commonMistakeRu: "Добавляют окончания: «omfattendet». Форма всегда одна.",
      examples: [{ no: "Regjeringen la fram en omfattende plan.", ru: "Правительство представило масштабный план." }] }, [
      [["Regjeringen la fram en omfattendet plan.", "Слово не изменяется: omfattende.", "form"], ["Regjeringen la fram et omfattende plan.", "plan — мужской род: en plan.", "agreement"], ["Regjeringen la fram en omfattende plan.", null, null], ["Regjeringen fram la en omfattende plan.", "Порядок: la fram.", "word_order"]],
      [["Skadene var omfattende.", null, null], ["Skadene var omfattendee.", "Слово не изменяется.", "form"], ["Skadene omfattende var.", "Глагол на втором месте.", "word_order"], ["Skadene var omfattende, men nesten ingen.", "«Обширные» и «почти никаких» противоречат друг другу.", "meaning"]],
      [["Det kreves omfattende endring.", "Здесь нужно мн. ч.: endringer.", "form"], ["Det omfattende endringer kreves.", "Глагол на втором месте: Det kreves …", "word_order"], ["Det kreves omfattende endringer.", null, null], ["Det kreves omfattende endringer i går.", "kreves (нужны) не сочетается с «вчера».", "meaning"]]]),
    W("bokmal", "B2", "adverb", "imidlertid", { subtype: "andre",
      forms: { form: "imidlertid" },
      translationRu: "однако",
      explanationRu: "Однако, тем не менее — книжное слово. Обычно стоит после глагола: Det var imidlertid for sent. В начале предложения вызывает инверсию.",
      commonMistakeRu: "Ставят как союз: «Imidlertid det var …». После него нужен V2.",
      examples: [{ no: "Det var imidlertid for sent.", ru: "Однако было уже слишком поздно." }] }, [
      [["Det imidlertid var for sent.", "Наречие после глагола: var imidlertid.", "word_order"], ["Imidlertid det var for sent.", "V2: Imidlertid var det …", "word_order"], ["Det var imidlertids for sent.", "Наречие не изменяется.", "form"], ["Det var imidlertid for sent.", null, null]],
      [["Planen ble imidlertid aldri gjennomført.", null, null], ["Planen imidlertid ble aldri gjennomført.", "Наречие после глагола.", "word_order"], ["Planen ble imidlertid aldri gjennomføre.", "После ble — причастие: gjennomført.", "form"], ["Planen ble imidlertid aldri gjennomført, og alt gikk som planlagt.", "«Не был выполнен» и «всё по плану» противоречат друг другу.", "meaning"]],
      [["Imidlertid det viste seg at han hadde rett.", "V2: Imidlertid viste det seg …", "word_order"], ["Imidlertid viste det seg at han hadde rett.", null, null], ["Imidlertid viste det seg at hadde han rett.", "В придаточном прямой порядок: at han hadde.", "word_order"], ["Imidlertid vise det seg at han hadde rett.", "Прошедшее: viste.", "form"]]]),
    W("bokmal", "B2", "preposisjon", "ifølge", {
      forms: { form: "ifølge" },
      translationRu: "согласно, по словам, по данным",
      explanationRu: "Согласно чему-то, по данным: ifølge politiet, ifølge loven. Пишется слитно. Язык новостей и документов.",
      commonMistakeRu: "Добавляют лишний предлог: «ifølge med». Правильно просто ifølge.",
      examples: [{ no: "Ifølge politiet var ingen skadet.", ru: "По данным полиции, никто не пострадал." }] }, [
      [["Ifølge politiet var ingen skadet.", null, null], ["Ifølge politiet ingen var skadet.", "V2: Ifølge politiet var ingen …", "word_order"], ["Ifølge med politiet var ingen skadet.", "Лишний предлог.", "preposition"], ["Ifølge politiet var ingen skadet, men mange var skadet.", "«Никто» и «многие» противоречат друг другу.", "meaning"]],
      [["Ifølge loven du må ha forsikring.", "V2: Ifølge loven må du …", "word_order"], ["Ifølge loven må du ha forsikring.", null, null], ["Ifølge til loven må du ha forsikring.", "Лишний предлог.", "preposition"], ["Ifølge loven må du har forsikring.", "После må — инфинитив: ha.", "form"]],
      [["Prisene steg ifølge rapporten på fem prosent.", "Насколько — med fem prosent.", "preposition"], ["Prisene ifølge rapporten steg med fem prosent.", "Глагол на втором месте.", "word_order"], ["Prisene stiger ifølge rapporten med fem prosent i fjor.", "i fjor — прошедшее: steg.", "form"], ["Prisene steg ifølge rapporten med fem prosent.", null, null]]]),

    /* Nynorsk A2 */
    W("nynorsk", "A2", "substantiv", "veke", { gender: "f",
      forms: { "ubestemt eintal": "ei veke", "bestemt eintal": "veka", "ubestemt fleirtal": "veker", "bestemt fleirtal": "vekene" },
      translationRu: "неделя",
      explanationRu: "Неделя. В нюнорске женский род: ei veke – veka (в букмоле en uke). neste veke — на следующей неделе (после neste без окончания).",
      commonMistakeRu: "Букмольское «uke» в нюнорском тексте.",
      examples: [{ no: "Neste veke skal vi på ferie.", ru: "На следующей неделе мы едем в отпуск." }] }, [
      [["Neste veka skal vi på ferie.", "После neste — неопределённая форма: neste veke.", "form"], ["Neste veke vi skal på ferie.", "V2: Neste veke skal vi.", "word_order"], ["Neste veke skal vi på ferie.", null, null], ["Neste uke skal vi på ferie.", "Это букмол. В нюнорске — veke.", "form"]],
      [["Ho har vore sjuk i to veker.", null, null], ["Ho har vore sjuk i to veke.", "После числа — мн. ч.: veker.", "form"], ["Ho har vore sjuk på to veker.", "Длительность — i to veker.", "preposition"], ["Ho sjuk har vore i to veker.", "Порядок: Ho har vore sjuk.", "word_order"]],
      [["Veke gjekk fort.", "Конкретная неделя — veka.", "form"], ["Veka et fort.", "Неделя не ест.", "meaning"], ["Veka gjekk fort.", null, null], ["Ein veke gjekk fort.", "Женский род: ei veke.", "agreement"]]]),
    W("nynorsk", "A2", "verb", "reise", {
      forms: { infinitiv: "å reise", presens: "reiser", preteritum: "reiste", perfektum: "har reist", imperativ: "reis!" },
      translationRu: "ездить, путешествовать, уезжать",
      explanationRu: "Путешествовать, уезжать: reise til Spania. В нюнорске это e-глагол: reiser – reiste – har reist.",
      commonMistakeRu: "Со странами нужен til: reise til Spania.",
      examples: [{ no: "I fjor reiste vi til Spania.", ru: "В прошлом году мы ездили в Испанию." }] }, [
      [["I fjor reiser vi til Spania.", "i fjor — прошедшее: reiste.", "form"], ["I fjor vi reiste til Spania.", "V2: I fjor reiste vi.", "word_order"], ["I fjor reiste vi til Spania.", null, null], ["I fjor reiste vi på Spania.", "Куда — til Spania.", "preposition"]],
      [["Har du reiste mykje?", "После har — reist.", "form"], ["Har du reist mykje?", null, null], ["Du har reist mykje har?", "В вопросе: Har du reist?", "word_order"], ["Har du reist mykje i går?", "С i går — preteritum.", "form"]],
      [["Ho sa at ho reiser i morgon.", null, null], ["Ho sa at ho reiste i morgon.", "Поездка завтра — reiser.", "form"], ["Ho sa at reiser ho i morgon.", "В придаточном прямой порядок.", "word_order"], ["Ho sa at ho reiser på morgon.", "«Завтра» — i morgon.", "preposition"]]]),
    W("nynorsk", "A2", "adjektiv", "gammal", {
      forms: { "hankjønn/hokjønn": "gammal", inkjekjønn: "gammalt", "fleirtal/bunden": "gamle", komparativ: "eldre", superlativ: "eldst" },
      translationRu: "старый",
      explanationRu: "Старый. Нюнорск: gammal (букмол gammel). Сравнение неправильное: eldre — eldst.",
      commonMistakeRu: "«gammalare» — правильно eldre.",
      examples: [{ no: "Dei bur i eit gammalt hus.", ru: "Они живут в старом доме." }] }, [
      [["Dei bur i eit gammal hus.", "hus — средний род: gammalt.", "agreement"], ["Dei bur i ein gammalt hus.", "hus — eit hus.", "agreement"], ["Dei bur i eit gammalt hus.", null, null], ["Dei bur på eit gammalt hus.", "В доме — i.", "preposition"]],
      [["Bror min er eldre enn meg.", null, null], ["Bror min er gammalare enn meg.", "Сравнение неправильное: eldre.", "form"], ["Bror min er eldre som meg.", "После сравнительной степени — enn.", "preposition"], ["Bror min er eldst enn meg.", "При сравнении двух — eldre.", "form"]],
      [["Dei gammal husa er fine.", "После dei — gamle.", "agreement"], ["Dei gamle hus er fine.", "Двойная определённость: dei gamle husa.", "form"], ["Dei gamle husa fine er.", "Глагол на втором месте.", "word_order"], ["Dei gamle husa er fine.", null, null]]]),
    W("nynorsk", "A2", "adverb", "heime", { subtype: "stedsadverb",
      forms: { form: "heime" },
      translationRu: "дома (где?)",
      explanationRu: "Дома — на вопрос «где?». Нюнорск: heime (букмол hjemme). «Куда?» — heim.",
      commonMistakeRu: "«Eg går heime» — направление: heim.",
      examples: [{ no: "Eg er heime no.", ru: "Я сейчас дома." }] }, [
      [["Eg er heim no.", "Где? — heime.", "meaning"], ["Eg er heime no.", null, null], ["Eg går heime no.", "Куда? — heim.", "meaning"], ["No eg er heime.", "V2: No er eg heime.", "word_order"]],
      [["Er du heim i kveld?", "Где? — heime.", "meaning"], ["Du er heime i kveld er?", "В вопросе: Er du heime?", "word_order"], ["Er du heime i kveld?", null, null], ["Er du på heime i kveld?", "Предлог не нужен.", "preposition"]],
      [["Vi et middag heime.", null, null], ["Vi et middag heim.", "Где? — heime.", "meaning"], ["Vi heime et middag.", "Глагол на втором месте.", "word_order"], ["Vi et middag i heime.", "Предлог не нужен.", "preposition"]]]),
    W("nynorsk", "A2", "pronomen", "nokon", {
      forms: { form: "nokon", "om ting": "noko" },
      translationRu: "кто-то; (с ikkje) никто",
      explanationRu: "Кто-то: Nokon har ringt. С отрицанием — «никто»: ikkje nokon. Нюнорск: nokon (букмол noen). О вещах — noko.",
      commonMistakeRu: "Путают nokon (кто-то) и noko (что-то).",
      examples: [{ no: "Er det nokon heime?", ru: "Есть кто-нибудь дома?" }] }, [
      [["Er det noko heime?", "О людях — nokon.", "meaning"], ["Er det nokon heime?", null, null], ["Er nokon det heime?", "Порядок: Er det nokon …", "word_order"], ["Er det noen heime?", "Это букмол. В нюнорске — nokon.", "form"]],
      [["Eg kjenner nokon ikkje her.", "ikkje сразу после глагола: kjenner ikkje nokon.", "word_order"], ["Eg kjenner ikkje nokon på her.", "Лишний предлог.", "preposition"], ["Eg kjenner ikkje nokon her.", null, null], ["Eg kjenner ikke nokon her.", "Это букмол. В нюнорске — ikkje.", "form"]],
      [["Noko har teke sykkelen min.", "О человеке — nokon.", "meaning"], ["Nokon har tek sykkelen min.", "После har — teke.", "form"], ["Nokon sykkelen min har teke.", "Порядок: Nokon har teke …", "word_order"], ["Nokon har teke sykkelen min.", null, null]]]),
    /* Nynorsk B1 */
    W("nynorsk", "B1", "substantiv", "samfunn", { gender: "n",
      forms: { "ubestemt eintal": "eit samfunn", "bestemt eintal": "samfunnet", "ubestemt fleirtal": "samfunn", "bestemt fleirtal": "samfunna" },
      translationRu: "общество; сообщество",
      explanationRu: "Общество как система людей и институтов. Средний род: eit samfunn. Определённая форма мн. ч. в нюнорске — samfunna (в букмоле samfunnene).",
      commonMistakeRu: "Букмольское «samfunnene» вместо samfunna.",
      examples: [{ no: "Det norske samfunnet er ganske likestilt.", ru: "Норвежское общество довольно равноправное." }] }, [
      [["Vi lever i ein moderne samfunn.", "Средний род: eit samfunn.", "agreement"], ["Vi lever i eit moderne samfunn.", null, null], ["Vi lever i eit moderne samfunnet.", "После eit — неопределённая форма.", "form"], ["Vi i eit moderne samfunn lever.", "Глагол на втором месте.", "word_order"]],
      [["Mange samfunn har liknande problem.", null, null], ["Mange samfunner har liknande problem.", "Мн. ч. без окончания: samfunn.", "form"], ["Mange samfunna har liknande problem.", "После mange — неопределённая форма.", "form"], ["Mange samfunn liknande problem har.", "Глагол на втором месте.", "word_order"]],
      [["Samfunn har endra seg mykje.", "Конкретное общество — samfunnet.", "form"], ["Samfunnet har endra seg mykje.", null, null], ["Samfunnet har endra seg mykje i morgon.", "Прошедшее не сочетается с «завтра».", "meaning"], ["Samfunnet har endra seg mykje på dei siste åra.", "Без предлога: dei siste åra.", "preposition"]]]),
    W("nynorsk", "B1", "verb", "påverke", {
      forms: { infinitiv: "å påverke", presens: "påverkar", preteritum: "påverka", perfektum: "har påverka", imperativ: "påverk!" },
      translationRu: "влиять",
      explanationRu: "Влиять. В нюнорске a-глагол: påverkar – påverka – har påverka. Дополнение без предлога: påverke nokon.",
      commonMistakeRu: "«påverke på nokon» — предлог не нужен.",
      examples: [{ no: "Vêret påverkar humøret mitt.", ru: "Погода влияет на моё настроение." }] }, [
      [["Vêret påverkar humøret mitt.", null, null], ["Vêret påverkar på humøret mitt.", "Без предлога.", "preposition"], ["Vêret påverke humøret mitt.", "В настоящем — påverkar.", "form"], ["Vêret humøret mitt påverkar.", "Глагол на втором месте.", "word_order"]],
      [["Reklame har påverkar valet hennar.", "После har — påverka.", "form"], ["Reklame har påverka på valet hennar.", "Без предлога.", "preposition"], ["Reklame har påverka valet hennar.", null, null], ["Reklame påverka har valet hennar.", "Порядок: har påverka.", "word_order"]],
      [["Korleis stress påverkar søvnen?", "В вопросе: Korleis påverkar stress …", "word_order"], ["Korleis påverkar stress søvnen?", null, null], ["Korleis påverkar stress på søvnen?", "Без предлога.", "preposition"], ["Korleis påverkar stress søvnen i går?", "Настоящее не сочетается с «вчера».", "meaning"]]]),
    W("nynorsk", "B1", "adjektiv", "ansvarleg", {
      forms: { "hankjønn/hokjønn": "ansvarleg", inkjekjønn: "ansvarleg", "fleirtal/bunden": "ansvarlege", komparativ: "meir ansvarleg", superlativ: "mest ansvarleg" },
      translationRu: "ответственный",
      explanationRu: "Ответственный; ansvarleg for — отвечающий за. Нюнорск: -leg (букмол -lig). В среднем роде без -t.",
      commonMistakeRu: "«ansvarleg om» — правильно ansvarleg for.",
      examples: [{ no: "Kven er ansvarleg for prosjektet?", ru: "Кто отвечает за проект?" }] }, [
      [["Kven er ansvarleg om prosjektet?", "Отвечать за — for.", "preposition"], ["Kven er ansvarleg for prosjektet?", null, null], ["Kven ansvarleg er for prosjektet?", "В вопросе: Kven er ansvarleg …", "word_order"], ["Kven er ansvarleg for vêret i morgon?", "За погоду никто не отвечает.", "meaning"]],
      [["Foreldra er ansvarleg for borna.", "Мн. ч.: ansvarlege.", "agreement"], ["Foreldra er ansvarlege til borna.", "Отвечать за — for.", "preposition"], ["Foreldra ansvarlege er for borna.", "Глагол на втором месте.", "word_order"], ["Foreldra er ansvarlege for borna.", null, null]],
      [["Det var eit ansvarleg val.", null, null], ["Det var eit ansvarlegt val.", "У -leg в ср. роде нет -t.", "form"], ["Det var ein ansvarleg val.", "val — средний род: eit val.", "agreement"], ["Det var eit ansvarlege val.", "Ед. ч.: eit ansvarleg val.", "agreement"]]]),
    W("nynorsk", "B1", "adverb", "dessverre", { subtype: "andre",
      forms: { form: "dessverre" },
      translationRu: "к сожалению",
      explanationRu: "К сожалению. В начале — инверсия: Dessverre kan eg ikkje kome. В середине — после глагола и перед ikkje.",
      commonMistakeRu: "«Dessverre eg kan ikkje» — нужен V2.",
      examples: [{ no: "Dessverre kan eg ikkje kome i kveld.", ru: "К сожалению, я не смогу прийти сегодня вечером." }] }, [
      [["Dessverre eg kan ikkje kome.", "V2: Dessverre kan eg …", "word_order"], ["Dessverre kan eg ikkje kome.", null, null], ["Dessverre kan eg ikkje kjem.", "После kan — инфинитив: kome.", "form"], ["Dessverre kan eg kome ikkje.", "ikkje перед инфинитивом.", "word_order"]],
      [["Butikken er dessverre stengd.", null, null], ["Butikken dessverre er stengd.", "Наречие после глагола.", "word_order"], ["Butikken er dessverre stengd, så vi er glade.", "«К сожалению» и «рады» противоречат друг другу.", "meaning"], ["Butikken er dessverres stengd.", "Наречие не изменяется.", "form"]],
      [["Vi dessverre har ikkje tid.", "Наречие после глагола.", "word_order"], ["Vi har dessverre ikkje tid.", null, null], ["Vi har dessverre ikkje tid, heldigvis.", "dessverre и heldigvis противоречат друг другу.", "meaning"], ["Vi har ikkje dessverre tid.", "dessverre перед ikkje.", "word_order"]]]),
    W("nynorsk", "B1", "konjunksjon", "medan", {
      forms: { form: "medan" },
      translationRu: "пока, в то время как; а (контраст)",
      explanationRu: "Medan — «пока, в то время как» и «а, тогда как». Нюнорск: medan (букмол mens). В придаточном прямой порядок, ikkje перед глаголом.",
      commonMistakeRu: "После medan не нужна инверсия.",
      examples: [{ no: "Ho ringde medan eg laga mat.", ru: "Она позвонила, пока я готовил." }] }, [
      [["Ho ringde medan eg laga mat.", null, null], ["Ho ringde medan laga eg mat.", "В придаточном прямой порядок.", "word_order"], ["Ho ringde medan eg lage mat.", "Нужно прошедшее: laga.", "form"], ["Ho ringde medan eg sov og var vaken.", "Нельзя одновременно спать и бодрствовать.", "meaning"]],
      [["Han likar kaffi, medan likar ho te.", "В придаточном прямой порядок.", "word_order"], ["Han likar kaffi, medan ho likar te.", null, null], ["Han likar kaffi, medan ho likar kaffi.", "medan задаёт контраст, а его нет.", "meaning"], ["Han likar kaffi, medan ho like te.", "В настоящем — likar.", "form"]],
      [["Nokon kom inn medan vi var ikkje heime.", "В придаточном ikkje перед глаголом.", "word_order"], ["Nokon kom inn medan vi ikkje er heime.", "Нужно прошедшее: var.", "form"], ["Nokon kom inn medan vi ikkje var heime.", null, null], ["Nokon kom inn medan ikkje vi var heime.", "Порядок: medan vi ikkje var.", "word_order"]]]),
    /* Nynorsk B2 */
    W("nynorsk", "B2", "substantiv", "føresetnad", { gender: "m",
      forms: { "ubestemt eintal": "ein føresetnad", "bestemt eintal": "føresetnaden", "ubestemt fleirtal": "føresetnader", "bestemt fleirtal": "føresetnadene" },
      translationRu: "предпосылка, условие",
      explanationRu: "Условие, необходимое для чего-то: ein føresetnad for. Нюнорск: føresetnad (букмол forutsetning).",
      commonMistakeRu: "«føresetnad til» — правильно for.",
      examples: [{ no: "God helse er ein føresetnad for eit langt liv.", ru: "Хорошее здоровье — условие долгой жизни." }] }, [
      [["God helse er ein føresetnad til eit langt liv.", "Условие для — for.", "preposition"], ["God helse er ein føresetnad for eit langt liv.", null, null], ["God helse er eit føresetnad for eit langt liv.", "Мужской род: ein føresetnad.", "agreement"], ["God helse er ein føresetnaden for eit langt liv.", "После ein — неопределённая форма.", "form"]],
      [["Det finst fleire føresetnader for suksess.", null, null], ["Det finst fleire føresetnadene for suksess.", "После fleire — неопределённая форма.", "form"], ["Det finst fleire føresetnad for suksess.", "Мн. ч.: føresetnader.", "form"], ["Det fleire føresetnader finst for suksess.", "Глагол на втором месте.", "word_order"]],
      [["Avtalen byggjer visse føresetnader på.", "Предлог перед дополнением.", "word_order"], ["Avtalen byggjer til visse føresetnader.", "byggje på — основываться на.", "preposition"], ["Avtalen byggjer på visse føresetnader.", null, null], ["Avtalen byggjer på visse føresetnad.", "После visse — мн. ч.", "form"]]]),
    W("nynorsk", "B2", "verb", "understreke", {
      forms: { infinitiv: "å understreke", presens: "understrekar", preteritum: "understreka", perfektum: "har understreka", imperativ: "understrek!" },
      translationRu: "подчёркивать",
      explanationRu: "Подчеркнуть — буквально и «особо отметить». В нюнорске a-глагол: understrekar – understreka. Дополнение без предлога.",
      commonMistakeRu: "«understreke om» — предлог не нужен.",
      examples: [{ no: "Ho understreka at saka var viktig.", ru: "Она подчеркнула, что дело важное." }] }, [
      [["Ho understreka at saka var viktig.", null, null], ["Ho understreka om at saka var viktig.", "Без предлога.", "preposition"], ["Ho understreka at var saka viktig.", "В придаточном прямой порядок.", "word_order"], ["Ho understrek at saka var viktig.", "Прошедшее: understreka.", "form"]],
      [["Rapporten understrekar på behovet for endring.", "Без предлога.", "preposition"], ["Rapporten understreke behovet for endring.", "В настоящем — understrekar.", "form"], ["Rapporten understrekar behovet for endring.", null, null], ["Rapporten behovet for endring understrekar.", "Глагол на втором месте.", "word_order"]],
      [["Eg vil understrekar at ingen har gjort noko gale.", "После vil — инфинитив.", "form"], ["Eg vil understreke at ingen har noko gale gjort.", "Порядок: har gjort noko gale.", "word_order"], ["Eg vil understreke om at ingen har gjort noko gale.", "Без предлога.", "preposition"], ["Eg vil understreke at ingen har gjort noko gale.", null, null]]]),
    W("nynorsk", "B2", "adjektiv", "omfattande", {
      forms: { "hankjønn/hokjønn": "omfattande", inkjekjønn: "omfattande", "fleirtal/bunden": "omfattande", komparativ: "meir omfattande", superlativ: "mest omfattande" },
      translationRu: "обширный, масштабный",
      explanationRu: "Обширный, масштабный. Нюнорск: -ande (букмол -ende). Не изменяется.",
      commonMistakeRu: "Добавляют окончания — форма всегда одна.",
      examples: [{ no: "Regjeringa la fram ein omfattande plan.", ru: "Правительство представило масштабный план." }] }, [
      [["Regjeringa la fram ein omfattande plan.", null, null], ["Regjeringa la fram ein omfattandet plan.", "Слово не изменяется.", "form"], ["Regjeringa la fram eit omfattande plan.", "plan — ein plan.", "agreement"], ["Regjeringa fram la ein omfattande plan.", "Порядок: la fram.", "word_order"]],
      [["Skadane var omfattandee.", "Слово не изменяется.", "form"], ["Skadane var omfattande.", null, null], ["Skadane omfattande var.", "Глагол на втором месте.", "word_order"], ["Skadane var omfattande, men nesten ingen.", "Противоречие по смыслу.", "meaning"]],
      [["Det krevst omfattande endring.", "Нужно мн. ч.: endringar.", "form"], ["Det omfattande endringar krevst.", "Глагол на втором месте.", "word_order"], ["Det krevst omfattande endringar i går.", "krevst не сочетается с «вчера».", "meaning"], ["Det krevst omfattande endringar.", null, null]]]),
    W("nynorsk", "B2", "adverb", "derimot", { subtype: "andre",
      forms: { form: "derimot" },
      translationRu: "зато, напротив",
      explanationRu: "Напротив, зато — для контраста с предыдущим: Eg likar kaffi. Ho likar derimot te. Обычно после глагола; в начале — инверсия.",
      commonMistakeRu: "«Derimot ho likar te» — нужен V2: Derimot likar ho te.",
      examples: [{ no: "Eg likar kaffi. Ho likar derimot te.", ru: "Я люблю кофе. А она — чай." }] }, [
      [["Derimot ho likar te.", "V2: Derimot likar ho te.", "word_order"], ["Ho likar derimot te.", null, null], ["Ho likar derimot te, akkurat som han.", "derimot (напротив) не сочетается с «так же, как он».", "meaning"], ["Ho likar derimots te.", "Наречие не изменяется.", "form"]],
      [["Derimot vêret var fint.", "V2: Derimot var vêret fint.", "word_order"], ["Derimot var vêret fin.", "vêret — средний род: fint.", "agreement"], ["Derimot var vêret fint.", null, null], ["Derimot var vêret fint, akkurat som i går.", "derimot задаёт контраст, а здесь «так же, как вчера».", "meaning"]],
      [["Bussen var sein. Toget kom derimot i tide, og det var òg seint.", "Противоречие: «вовремя» и «тоже опоздал».", "meaning"], ["Bussen var sein. Toget kom derimot på tide.", "Вовремя — i tide.", "preposition"], ["Bussen var sein. Toget kome derimot i tide.", "Прошедшее: kom.", "form"], ["Bussen var sein. Toget kom derimot i tide.", null, null]]]),
    W("nynorsk", "B2", "preposisjon", "ifølgje", {
      forms: { form: "ifølgje" },
      translationRu: "согласно, по данным",
      explanationRu: "Согласно, по данным: ifølgje politiet. Нюнорск: ifølgje (букмол ifølge). Пишется слитно.",
      commonMistakeRu: "Лишний предлог: «ifølgje med».",
      examples: [{ no: "Ifølgje politiet var ingen skadde.", ru: "По данным полиции, никто не пострадал." }] }, [
      [["Ifølgje politiet ingen var skadde.", "V2: Ifølgje politiet var ingen …", "word_order"], ["Ifølgje politiet var ingen skadde.", null, null], ["Ifølgje med politiet var ingen skadde.", "Лишний предлог.", "preposition"], ["Ifølgje politiet var ingen skadde, men mange var skadde.", "Противоречие по смыслу.", "meaning"]],
      [["Ifølgje lova må du ha forsikring.", null, null], ["Ifølgje lova du må ha forsikring.", "V2: Ifølgje lova må du …", "word_order"], ["Ifølgje til lova må du ha forsikring.", "Лишний предлог.", "preposition"], ["Ifølgje lova må du har forsikring.", "После må — инфинитив.", "form"]],
      [["Prisane steig ifølgje rapporten på fem prosent.", "Насколько — med.", "preposition"], ["Prisane ifølgje rapporten steig med fem prosent.", "Глагол на втором месте.", "word_order"], ["Prisane steig ifølgje rapporten med fem prosent.", null, null], ["Prisane stig ifølgje rapporten med fem prosent i fjor.", "i fjor — прошедшее: steig.", "form"]]])
  ];

  /* ---------------- вывод Strilamål из нюнорска ---------------- */
  var SKIP_E = { ikkje: 1, berre: 1, heile: 1, mykje: 1, store: 1, alle: 1, mange: 1, gamle: 1, nye: 1, gode: 1, fine: 1, eldre: 1, kjære: 1, dere: 1, meir: 1, ofte: 1, inne: 1, ute: 1, heime: 1, nokre: 1, desse: 1, same: 1, gale: 1, seine: 1 };
  function aInf(text) {
    return String(text)
      .replace(/(^|[\s«(])(å|skal|kan|vil|må|bør|skulle|kunne|ville|måtte) (\p{L}{3,}?)e(?=$|[\s.,!?;:»)])/gu, function (m, pre, a, stem) { var w = stem + "e"; return SKIP_E[w.toLowerCase()] ? m : pre + a + " " + stem + "a"; })
      .replace(/(^|[^\p{L}])vi(?![\p{L}])/gu, "$1me").replace(/(^|[^\p{L}])Vi(?![\p{L}])/gu, "$1Me");
  }
  function verbA(word) { return /e$/.test(word) ? word.replace(/e$/, "a") : word; }
  var STRIL_NOTE = " Стрильская версия: инфинитив на -a, «me» вместо «vi», остальное по нюнорску. Не проверено носителем.";
  function strilSyn(g) {
    var isV = g.pos === "verb";
    var c = JSON.parse(JSON.stringify(g));
    c.variant = "stril"; c.verified = false;
    if (isV) { c.headword = verbA(c.headword); c.synonyms.forEach(function (s) { s.word = verbA(s.word); }); }
    c.nuanceRu = g.nuanceRu + STRIL_NOTE;
    c.findTasks.forEach(function (f) {
      f.sentence = aInf(f.sentence);
      var toks = f.sentence.toLowerCase().split(/[^\p{L}]+/u);
      if (toks.indexOf(f.targetToken.toLowerCase()) < 0 && toks.indexOf(verbA(f.targetToken).toLowerCase()) >= 0) f.targetToken = verbA(f.targetToken);
    });
    return c;
  }
  function strilExpr(e) {
    var c = JSON.parse(JSON.stringify(e));
    c.variant = "stril"; c.verified = false; delete c.id;
    c.expression = aInf(c.expression);
    c.usageRu = e.usageRu + STRIL_NOTE;
    c.examples.forEach(function (x) { x.no = aInf(x.no); });
    c.gaps.forEach(function (gp) {
      var before = gp.sentence;
      gp.sentence = aInf(gp.sentence);
      gp.accepted = gp.accepted.map(aInf);
      if (/(^|\s)(å|skal|kan|vil|må|bør) ____/.test(before)) {
        gp.accepted.slice().forEach(function (a) { var parts = a.split(" "); if (parts[0].length >= 4 && /e$/.test(parts[0]) && !SKIP_E[parts[0]]) { parts[0] = verbA(parts[0]); gp.accepted.push(parts.join(" ")); } });
      }
    });
    return c;
  }
  function strilWord(w) {
    var c = JSON.parse(JSON.stringify(w));
    c.variant = "stril"; c.verified = false; delete c.id;
    if (w.pos === "verb") { c.lemma = verbA(w.lemma); c.standardForm = "å " + w.lemma + " (nynorsk)"; if (c.forms.infinitiv) c.forms.infinitiv = "å " + c.lemma; }
    else c.standardForm = (c.forms["ubestemt eintal"] || w.lemma) + " (nynorsk)";
    c.explanationRu = w.explanationRu + STRIL_NOTE;
    c.examples.forEach(function (x) { x.no = aInf(x.no); });
    c.cards = c.cards.map(function (card) { return card.map(function (o) { return [aInf(o[0]), o[1] === null ? null : aInf(o[1]), o[2]]; }); });
    return c;
  }

  root.NT_STRIL = { aInf: aInf, verbA: verbA, note: STRIL_NOTE, word: strilWord };

  /* дописываем в общий контент */
  syn.forEach(function (g) { C2.synonyms.push(g); });
  expr.forEach(function (e) { C1.expressions.push(e); });
  words.forEach(function (w) { C1.words.push(w); });

  var have = {};
  C2.synonyms.forEach(function (g) { if (g.variant === "stril") have[g.level + "|" + (g.pos === "verb" ? verbA(g.headword) : g.headword)] = 1; });
  C2.synonyms.filter(function (g) { return g.variant === "nynorsk"; }).forEach(function (g) {
    var k = g.level + "|" + (g.pos === "verb" ? verbA(g.headword) : g.headword);
    if (!have[k]) { have[k] = 1; C2.synonyms.push(strilSyn(g)); }
  });
  var haveE = {};
  C1.expressions.forEach(function (e) { if (e.variant === "stril") haveE[e.level + "|" + aInf(e.expression)] = 1; });
  C1.expressions.filter(function (e) { return e.variant === "nynorsk"; }).forEach(function (e) {
    var k = e.level + "|" + aInf(e.expression);
    if (!haveE[k]) { haveE[k] = 1; C1.expressions.push(strilExpr(e)); }
  });
  var haveW = {};
  C1.words.forEach(function (w) { if (w.variant === "stril") haveW[w.level + "|" + w.pos + "|" + w.translationRu] = 1; });
  C1.words.filter(function (w) { return w.variant === "nynorsk"; }).forEach(function (w) {
    var k = w.level + "|" + w.pos + "|" + w.translationRu;
    if (!haveW[k]) { haveW[k] = 1; C1.words.push(strilWord(w)); }
  });
})(typeof window !== "undefined" ? window : globalThis);

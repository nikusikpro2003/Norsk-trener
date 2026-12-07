/* Norsk Trener, этап 3 — контент модулей Luketekst, Verb и Ting.
 * Все тексты и предложения оригинальные. Bokmål и Nynorsk написаны вручную,
 * Strilamål выводится из нюнорска (NT_STRIL из content3.js), все стрильские записи verified:false.
 * Картинки Ting пока — эмодзи (заглушка из SPEC-3 §4.3), файлов изображений ещё нет. */
(function (root) {
  var D = root.NT_STRIL;

  /* ================= Luketekst ================= */
  var LK = function (id, v, l, kind, topic, titleRu, paragraphs, answers, distractors, translationRu) {
    return { id: id, variant: v, level: l, kind: kind, topic: topic, titleRu: titleRu, paragraphs: paragraphs, answers: answers, distractors: distractors, translationRu: translationRu };
  };
  var luke = [
    LK("luke-prep-a1", "bokmal", "A1", "sentences", "preposisjoner", "Предлоги i / på / til / med",
      ["Jeg bor {{1}} Oslo.", "Vi spiser middag {{2}} kjøkkenet.", "Hun tar bussen {{3}} jobben.", "Han snakker {{4}} sjefen.", "Boka ligger {{5}} bordet."],
      ["i", "på", "til", "med", "på"], ["av"],
      "Я живу в Осло. Мы ужинаем на кухне. Она едет на работу на автобусе. Он говорит с начальником. Книга лежит на столе."),
    LK("luke-ida-a1", "bokmal", "A1", "story", "preteritum", "История: день Иды (прошедшее время)",
      ["I går {{1}} Ida opp klokka sju. Hun {{2}} brød og {{3}} kaffe. Så {{4}} hun til butikken. Der {{5}} hun en gammel venn."],
      ["sto", "spiste", "drakk", "gikk", "møtte"], ["sov"],
      "Вчера Ида встала в семь. Она съела хлеба и выпила кофе. Потом пошла в магазин. Там она встретила старого друга."),
    LK("luke-konj-a2", "bokmal", "A2", "sentences", "konjunksjoner", "Союзы og / men / fordi / når / at",
      ["Jeg ble hjemme i går {{1}} jeg var syk.", "Hun vil komme, {{2}} hun har ikke tid.", "{{3}} jeg kommer hjem, lager jeg middag.", "Han sa {{4}} han var trøtt.", "Vi spiste pizza {{5}} drakk brus."],
      ["fordi", "men", "når", "at", "og"], ["derfor"],
      "Вчера я остался дома, потому что был болен. Она хочет прийти, но у неё нет времени. Когда я прихожу домой, я готовлю ужин. Он сказал, что устал. Мы ели пиццу и пили газировку."),
    LK("luke-maria-a2", "bokmal", "A2", "story", "preteritum", "История: Мария в Норвегии",
      ["Da Maria {{1}} til Norge, {{2}} hun ikke et ord norsk. Hun {{3}} på norskkurs hver dag og {{4}} mange nye venner. Etter et år {{5}} hun jobb på en kafé."],
      ["kom", "kunne", "gikk", "fikk", "fikk"], ["sov"],
      "Когда Мария приехала в Норвегию, она не знала ни слова по-норвежски. Она каждый день ходила на курс норвежского и нашла много новых друзей. Через год она получила работу в кафе."),
    LK("luke-konn-b1", "bokmal", "B1", "sentences", "konnektorer", "Связки selv om / derfor / likevel / dessuten / ettersom",
      ["{{1}} det regnet, gikk vi på tur.", "Bussen var forsinket. {{2}} kom jeg for sent.", "Han var syk, men han gikk {{3}} på jobb.", "Leiligheten er stor. {{4}} ligger den sentralt.", "{{5}} du er her, kan du hjelpe meg."],
      ["selv om", "derfor", "likevel", "dessuten", "ettersom"], ["uten"],
      "Хотя шёл дождь, мы пошли в поход. Автобус опоздал, поэтому я пришёл поздно. Он был болен, но всё равно пошёл на работу. Квартира большая. Кроме того, она в центре. Раз ты здесь, можешь мне помочь."),
    LK("luke-ali-b1", "bokmal", "B1", "story", "perfektum", "История: Али (preteritum и perfektum)",
      ["Siden Ali {{1}} til Norge, har han lært mye. Han {{2}} norsk i to år, og nå {{3}} han nesten alt. I fjor {{4}} han en jobb som sykepleier. Han sier at han aldri {{5}} så mye."],
      ["kom", "har studert", "forstår", "fikk", "har jobbet"], ["kommer"],
      "С тех пор как Али приехал в Норвегию, он многому научился. Он учит норвежский два года и теперь понимает почти всё. В прошлом году он получил работу медбратом. Он говорит, что никогда так много не работал."),
    LK("luke-uttr-b2", "bokmal", "B2", "sentences", "faste uttrykk", "Выражения i lys av / på sikt / ifølge / til tross for / når det gjelder",
      ["{{1}} situasjonen må vi tenke nytt.", "Endringen vil {{2}} gi lavere priser.", "{{3}} politiet var ingen skadet.", "{{4}} regnet gjennomførte vi arrangementet.", "{{5}} lønn, er vi fornøyde."],
      ["i lys av", "på sikt", "ifølge", "til tross for", "når det gjelder"], ["i stedet for"],
      "В свете ситуации нужно мыслить по-новому. В перспективе изменение снизит цены. По данным полиции, никто не пострадал. Несмотря на дождь, мы провели мероприятие. Что касается зарплаты, мы довольны."),
    LK("luke-hjemmekontor-b2", "bokmal", "B2", "story", "debatt", "Мини-эссе: домашний офис",
      ["Etter pandemien har mange bedrifter {{1}} hjemmekontor. Noen ansatte {{2}} at de jobber mer effektivt hjemme, mens andre {{3}} kollegene sine. Forskere {{4}} saken nøye. På sikt vil det trolig {{5}} en blanding av kontor og hjemmekontor."],
      ["innført", "hevder", "savner", "gransker", "bli"], ["forsvunnet"],
      "После пандемии многие компании ввели удалённую работу. Одни сотрудники утверждают, что дома работают эффективнее, другие скучают по коллегам. Исследователи тщательно изучают вопрос. В перспективе, вероятно, будет смесь офиса и дома."),

    LK("luke-prep-a1", "nynorsk", "A1", "sentences", "preposisjonar", "Предлоги i / på / til / med",
      ["Eg bur {{1}} Oslo.", "Vi et middag {{2}} kjøkenet.", "Ho tek bussen {{3}} jobben.", "Han snakkar {{4}} sjefen.", "Boka ligg {{5}} bordet."],
      ["i", "på", "til", "med", "på"], ["av"],
      "Я живу в Осло. Мы ужинаем на кухне. Она едет на работу на автобусе. Он говорит с начальником. Книга лежит на столе."),
    LK("luke-ida-a1", "nynorsk", "A1", "story", "preteritum", "История: день Иды (прошедшее время)",
      ["I går {{1}} Ida opp klokka sju. Ho {{2}} brød og {{3}} kaffi. Så {{4}} ho til butikken. Der {{5}} ho ein gammal ven."],
      ["stod", "åt", "drakk", "gjekk", "møtte"], ["sov"],
      "Вчера Ида встала в семь. Она съела хлеба и выпила кофе. Потом пошла в магазин. Там она встретила старого друга."),
    LK("luke-konj-a2", "nynorsk", "A2", "sentences", "konjunksjonar", "Союзы og / men / fordi / når / at",
      ["Eg vart heime i går {{1}} eg var sjuk.", "Ho vil kome, {{2}} ho har ikkje tid.", "{{3}} eg kjem heim, lagar eg middag.", "Han sa {{4}} han var trøytt.", "Vi åt pizza {{5}} drakk brus."],
      ["fordi", "men", "når", "at", "og"], ["difor"],
      "Вчера я остался дома, потому что был болен. Она хочет прийти, но у неё нет времени. Когда я прихожу домой, я готовлю ужин. Он сказал, что устал. Мы ели пиццу и пили газировку."),
    LK("luke-maria-a2", "nynorsk", "A2", "story", "preteritum", "История: Мария в Норвегии",
      ["Då Maria {{1}} til Noreg, {{2}} ho ikkje eit ord norsk. Ho {{3}} på norskkurs kvar dag og {{4}} mange nye vener. Etter eit år {{5}} ho jobb på ein kafé."],
      ["kom", "kunne", "gjekk", "fekk", "fekk"], ["sov"],
      "Когда Мария приехала в Норвегию, она не знала ни слова по-норвежски. Она каждый день ходила на курс норвежского и нашла много новых друзей. Через год она получила работу в кафе."),
    LK("luke-konn-b1", "nynorsk", "B1", "sentences", "konnektorar", "Связки sjølv om / difor / likevel / dessutan / sidan",
      ["{{1}} det regna, gjekk vi på tur.", "Bussen var forseinka. {{2}} kom eg for seint.", "Han var sjuk, men han gjekk {{3}} på jobb.", "Leilegheita er stor. {{4}} ligg ho sentralt.", "{{5}} du er her, kan du hjelpe meg."],
      ["sjølv om", "difor", "likevel", "dessutan", "sidan"], ["utan"],
      "Хотя шёл дождь, мы пошли в поход. Автобус опоздал, поэтому я пришёл поздно. Он был болен, но всё равно пошёл на работу. Квартира большая. Кроме того, она в центре. Раз ты здесь, можешь мне помочь."),
    LK("luke-ali-b1", "nynorsk", "B1", "story", "perfektum", "История: Али (preteritum и perfektum)",
      ["Sidan Ali {{1}} til Noreg, har han lært mykje. Han {{2}} norsk i to år, og no {{3}} han nesten alt. I fjor {{4}} han ein jobb som sjukepleiar. Han seier at han aldri {{5}} så mykje."],
      ["kom", "har studert", "forstår", "fekk", "har jobba"], ["kjem"],
      "С тех пор как Али приехал в Норвегию, он многому научился. Он учит норвежский два года и теперь понимает почти всё. В прошлом году он получил работу медбратом. Он говорит, что никогда так много не работал."),
    LK("luke-uttr-b2", "nynorsk", "B2", "sentences", "faste uttrykk", "Выражения i lys av / på sikt / ifølgje / trass i / når det gjeld",
      ["{{1}} situasjonen må vi tenkje nytt.", "Endringa vil {{2}} gi lågare prisar.", "{{3}} politiet var ingen skadde.", "{{4}} regnet gjennomførte vi arrangementet.", "{{5}} løn, er vi nøgde."],
      ["i lys av", "på sikt", "ifølgje", "trass i", "når det gjeld"], ["i staden for"],
      "В свете ситуации нужно мыслить по-новому. В перспективе изменение снизит цены. По данным полиции, никто не пострадал. Несмотря на дождь, мы провели мероприятие. Что касается зарплаты, мы довольны."),
    LK("luke-heimekontor-b2", "nynorsk", "B2", "story", "debatt", "Мини-эссе: домашний офис",
      ["Etter pandemien har mange bedrifter {{1}} heimekontor. Nokre tilsette {{2}} at dei jobbar meir effektivt heime, medan andre {{3}} kollegaene sine. Forskarar {{4}} saka nøye. På sikt vil det truleg {{5}} ei blanding av kontor og heimekontor."],
      ["innført", "hevdar", "saknar", "granskar", "bli"], ["forsvunne"],
      "После пандемии многие компании ввели удалённую работу. Одни сотрудники утверждают, что дома работают эффективнее, другие скучают по коллегам. Исследователи тщательно изучают вопрос. В перспективе, вероятно, будет смесь офиса и дома.")
  ];

  /* ================= Verb ================= */
  /* VB(вариант, уровень, тип, класс, инфинитив, presens, preteritum, perfektum, перевод, закономерность, [[предложение, время, маркер] ×4]) */
  var VB = function (v, l, type, wc, inf, pres, pret, perf, tr, pattern, sents) {
    return { variant: v, level: l, type: type, weakClass: wc, forms: { infinitiv: inf, presens: pres, preteritum: pret, perfektum: perf }, translationRu: tr, patternRu: pattern, sentences: sents };
  };
  var P = "presens", T = "preteritum", F = "perfektum", U = "futurum";
  var verbs = [
    /* Bokmål A1 */
    VB("bokmal", "A1", "irregular", null, "være", "er", "var", "har vært", "быть", "неправильный: er — var — har vært",
      [["Jeg ___ trøtt nå.", P, "nå"], ["I går ___ det kaldt.", T, "i går"], ["Vi ___ i Norge siden 2020.", F, "siden 2020"], ["I morgen skal jeg ___ hjemme.", U, "i morgen … skal"]]),
    VB("bokmal", "A1", "irregular", null, "ha", "har", "hadde", "har hatt", "иметь", "неправильный: har — hadde — har hatt",
      [["Jeg ___ alltid en paraply i sekken.", P, "alltid"], ["I fjor ___ vi en hund.", T, "i fjor"], ["Vi ___ denne bilen siden 2019.", F, "siden 2019"], ["I morgen skal vi ___ fest.", U, "i morgen … skal"]]),
    VB("bokmal", "A1", "strong", null, "gå", "går", "gikk", "har gått", "идти", "сильный: gå — gikk — har gått",
      [["Hun ___ på jobb hver dag.", P, "hver dag"], ["I går ___ vi en lang tur.", T, "i går"], ["Han ___ på kurs hver uke siden august.", F, "siden august"], ["I kveld skal jeg ___ på kino.", U, "i kveld … skal"]]),
    VB("bokmal", "A1", "strong", null, "komme", "kommer", "kom", "har kommet", "приходить, приезжать", "сильный: komme — kom — har kommet",
      [["Bussen ___ alltid for sent.", P, "alltid"], ["Han ___ til Norge i fjor.", T, "i fjor"], ["Det ___ mange turister hittil i år.", F, "hittil i år"], ["Jeg skal ___ klokka fem i morgen.", U, "i morgen … skal"]]),
    VB("bokmal", "A1", "strong", null, "se", "ser", "så", "har sett", "видеть, смотреть", "сильный: se — så — har sett",
      [["Jeg ___ en elg der borte nå!", P, "nå"], ["I går ___ vi en film.", T, "i går"], ["Jeg ___ tre filmer hittil i år.", F, "hittil i år"], ["I morgen skal vi ___ på huset.", U, "i morgen … skal"]]),
    VB("bokmal", "A1", "strong", null, "ta", "tar", "tok", "har tatt", "брать; ехать (на транспорте)", "сильный: ta — tok — har tatt",
      [["Jeg ___ bussen hver morgen.", P, "hver morgen"], ["I morges ___ jeg toget.", T, "i morges"], ["Hun ___ medisinen siden mandag.", F, "siden mandag"], ["I morgen skal vi ___ ferja.", U, "i morgen … skal"]]),
    VB("bokmal", "A1", "strong", null, "drikke", "drikker", "drakk", "har drukket", "пить", "сильный: i → a → u (drikke — drakk — drukket)",
      [["Jeg ___ alltid kaffe om morgenen.", P, "alltid"], ["I morges ___ jeg te.", T, "i morges"], ["Hun ___ fire kopper kaffe hittil i dag.", F, "hittil i dag"], ["I kveld skal vi ___ vin.", U, "i kveld … skal"]]),
    VB("bokmal", "A1", "weak", 1, "snakke", "snakker", "snakket/snakka", "har snakket/har snakka", "говорить", "слабый, 1-й класс: -et (или -a) в прошедшем",
      [["Vi ___ norsk hjemme nå.", P, "nå"], ["I går ___ jeg med sjefen.", T, "i går"], ["Vi ___ om dette siden i fjor.", F, "siden i fjor"], ["I morgen skal jeg ___ med legen.", U, "i morgen … skal"]]),
    VB("bokmal", "A1", "weak", 2, "spise", "spiser", "spiste", "har spist", "есть", "слабый, 2-й класс: -te в прошедшем",
      [["Barna ___ frokost hver dag klokka sju.", P, "hver dag"], ["I går ___ vi pizza.", T, "i går"], ["Jeg ___ fisk tre ganger hittil denne uka.", F, "hittil denne uka"], ["I kveld skal vi ___ ute.", U, "i kveld … skal"]]),
    VB("bokmal", "A1", "weak", 4, "bo", "bor", "bodde", "har bodd", "жить (где-то)", "слабый, 4-й класс: -dde в прошедшем",
      [["Jeg ___ i Bergen nå.", P, "nå"], ["I fjor ___ vi i Oslo.", T, "i fjor"], ["Hun ___ i Norge siden 2018.", F, "siden 2018"], ["Neste år skal vi ___ i Tromsø.", U, "neste år … skal"]]),
    /* Bokmål A2 */
    VB("bokmal", "A2", "strong", null, "skrive", "skriver", "skrev/skreiv", "har skrevet", "писать", "сильный: i → e/ei → e (skrive — skrev — skrevet)",
      [["Hun ___ alltid dagbok om kvelden.", P, "alltid"], ["I går ___ jeg en e-post til sjefen.", T, "i går"], ["Jeg ___ fem søknader hittil denne måneden.", F, "hittil denne måneden"], ["I morgen skal jeg ___ under kontrakten.", U, "i morgen … skal"]]),
    VB("bokmal", "A2", "strong", null, "finne", "finner", "fant", "har funnet", "находить", "сильный: i → a → u (finne — fant — funnet)",
      [["Jeg ___ aldri nøklene mine.", P, "aldri (обычно)"], ["I går ___ hun en lommebok på bussen.", T, "i går"], ["Vi ___ tre feil hittil i dag.", F, "hittil i dag"], ["Neste uke skal vi ___ en ny leilighet.", U, "neste uke … skal"]]),
    VB("bokmal", "A2", "strong", null, "sitte", "sitter", "satt", "har sittet", "сидеть", "сильный: i → a → i (sitte — satt — sittet)",
      [["Hun ___ ved vinduet nå.", P, "nå"], ["I går ___ vi på kafé i to timer.", T, "i går"], ["Han ___ foran PC-en siden klokka åtte.", F, "siden klokka åtte"], ["I morgen skal jeg ___ ved siden av deg.", U, "i morgen … skal"]]),
    VB("bokmal", "A2", "strong", null, "hjelpe", "hjelper", "hjalp", "har hjulpet", "помогать", "сильный: e → a → u (hjelpe — hjalp — hjulpet)",
      [["Hun ___ alltid naboen med handlingen.", P, "alltid"], ["I fjor ___ han oss med flyttingen.", T, "i fjor"], ["Kommunen ___ mange familier hittil i år.", F, "hittil i år"], ["I morgen skal jeg ___ deg med leksene.", U, "i morgen … skal"]]),
    VB("bokmal", "A2", "weak", 3, "prøve", "prøver", "prøvde", "har prøvd", "пробовать, пытаться", "слабый, 3-й класс: -de в прошедшем",
      [["Jeg ___ å trene hver uke nå.", P, "nå, hver uke"], ["I går ___ hun en ny oppskrift.", T, "i går"], ["Vi ___ å ringe deg siden i morges.", F, "siden i morges"], ["Neste gang skal jeg ___ igjen.", U, "neste gang … skal"]]),
    /* Bokmål B1 */
    VB("bokmal", "B1", "weak", 2, "bestemme", "bestemmer", "bestemte", "har bestemt", "решать", "слабый, 2-й класс: -te",
      [["Det er alltid sjefen som ___.", P, "alltid"], ["I fjor ___ vi oss for å flytte.", T, "i fjor"], ["Nå ___ jeg meg: jeg søker jobben!", F, "nå (результат решения)"], ["I morgen skal vi ___ hvem som får prisen.", U, "i morgen … skal"]]),
    VB("bokmal", "B1", "irregular", null, "velge", "velger", "valgte", "har valgt", "выбирать", "неправильный: e → a (velge — valgte — valgt)",
      [["Jeg ___ alltid vindusplass på flyet.", P, "alltid"], ["I fjor ___ hun å studere medisin.", T, "i fjor"], ["Nå ___ jeg: jeg tar den røde.", F, "nå (результат выбора)"], ["Neste år skal vi ___ ny leder.", U, "neste år … skal"]]),
    VB("bokmal", "B1", "strong", null, "forstå", "forstår", "forsto/forstod", "har forstått", "понимать", "сильный: forstå — forsto — forstått",
      [["Jeg ___ ikke alltid dialektene.", P, "alltid"], ["I går ___ jeg endelig oppgaven.", T, "i går"], ["Nå ___ jeg hvordan systemet virker.", F, "nå (результат)"], ["Etter kurset skal du ___ mye mer.", U, "etter kurset … skal"]]),
    VB("bokmal", "B1", "irregular", null, "bli", "blir", "ble/blei", "har blitt", "становиться", "неправильный: blir — ble — har blitt",
      [["Det ___ alltid mørkt tidlig om vinteren.", P, "alltid"], ["I fjor ___ hun sjef.", T, "i fjor"], ["Byen ___ mye større siden 2010.", F, "siden 2010"], ["I morgen skal det ___ sol.", U, "i morgen … skal"]]),
    /* Bokmål B2 */
    VB("bokmal", "B2", "weak", 4, "oppnå", "oppnår", "oppnådde", "har oppnådd", "достигать", "слабый, 4-й класс: -dde",
      [["Laget ___ alltid gode resultater.", P, "alltid"], ["I fjor ___ bedriften rekordomsetning.", T, "i fjor"], ["Vi ___ mye siden prosjektet startet.", F, "siden prosjektet startet"], ["Neste år skal vi ___ enda mer.", U, "neste år … skal"]]),
    VB("bokmal", "B2", "strong", null, "forsvinne", "forsvinner", "forsvant", "har forsvunnet", "исчезать", "сильный: i → a → u (forsvinne — forsvant — forsvunnet)",
      [["Snøen ___ alltid i april.", P, "alltid"], ["I går ___ katten vår.", T, "i går"], ["Mange arbeidsplasser ___ siden 1990.", F, "siden 1990"], ["Problemet vil ikke ___ av seg selv.", U, "vil"]]),
    VB("bokmal", "B2", "strong", null, "påstå", "påstår", "påsto/påstod", "har påstått", "утверждать", "сильный: påstå — påsto — påstått",
      [["Han ___ alltid at han har rett.", P, "alltid"], ["I fjor ___ hun at hun var uskyldig.", T, "i fjor"], ["Forskerne ___ dette siden 1990-tallet.", F, "siden 1990-tallet"], ["I morgen skal advokaten ___ det motsatte.", U, "i morgen … skal"]]),
    VB("bokmal", "B2", "weak", 2, "gjennomføre", "gjennomfører", "gjennomførte", "har gjennomført", "проводить, осуществлять", "слабый, 2-й класс: -te",
      [["Skolen ___ alltid en prøve i desember.", P, "alltid"], ["I fjor ___ vi tre store prosjekter.", T, "i fjor"], ["Vi ___ to undersøkelser hittil i år.", F, "hittil i år"], ["Neste uke skal vi ___ planen.", U, "neste uke … skal"]]),

    /* Nynorsk A1 */
    VB("nynorsk", "A1", "irregular", null, "vere", "er", "var", "har vore", "быть", "неправильный: er — var — har vore",
      [["Eg ___ trøytt no.", P, "no"], ["I går ___ det kaldt.", T, "i går"], ["Vi ___ i Noreg sidan 2020.", F, "sidan 2020"], ["I morgon skal eg ___ heime.", U, "i morgon … skal"]]),
    VB("nynorsk", "A1", "irregular", null, "ha", "har", "hadde", "har hatt", "иметь", "неправильный: har — hadde — har hatt",
      [["Eg ___ alltid ein paraply i sekken.", P, "alltid"], ["I fjor ___ vi ein hund.", T, "i fjor"], ["Vi ___ denne bilen sidan 2019.", F, "sidan 2019"], ["I morgon skal vi ___ fest.", U, "i morgon … skal"]]),
    VB("nynorsk", "A1", "strong", null, "gå", "går", "gjekk", "har gått", "идти", "сильный: gå — gjekk — har gått",
      [["Ho ___ på jobb kvar dag.", P, "kvar dag"], ["I går ___ vi ein lang tur.", T, "i går"], ["Han ___ på kurs kvar veke sidan august.", F, "sidan august"], ["I kveld skal eg ___ på kino.", U, "i kveld … skal"]]),
    VB("nynorsk", "A1", "strong", null, "kome", "kjem", "kom", "har kome", "приходить, приезжать", "сильный: kome — kjem — kom — kome",
      [["Bussen ___ alltid for seint.", P, "alltid"], ["Han ___ til Noreg i fjor.", T, "i fjor"], ["Det ___ mange turistar hittil i år.", F, "hittil i år"], ["Eg skal ___ klokka fem i morgon.", U, "i morgon … skal"]]),
    VB("nynorsk", "A1", "strong", null, "sjå", "ser", "såg", "har sett", "видеть, смотреть", "сильный: sjå — ser — såg — sett",
      [["Eg ___ ein elg der borte no!", P, "no"], ["I går ___ vi ein film.", T, "i går"], ["Eg ___ tre filmar hittil i år.", F, "hittil i år"], ["I morgon skal vi ___ på huset.", U, "i morgon … skal"]]),
    VB("nynorsk", "A1", "strong", null, "drikke", "drikk", "drakk", "har drukke", "пить", "сильный: i → a → u (drikk — drakk — drukke)",
      [["Eg ___ alltid kaffi om morgonen.", P, "alltid"], ["I går kveld ___ eg te.", T, "i går kveld"], ["Ho ___ fire koppar kaffi hittil i dag.", F, "hittil i dag"], ["I kveld skal vi ___ vin.", U, "i kveld … skal"]]),
    VB("nynorsk", "A1", "weak", null, "snakke", "snakkar", "snakka", "har snakka", "говорить", "слабый a-глагол: -ar — -a — -a",
      [["Vi ___ norsk heime no.", P, "no"], ["I går ___ eg med sjefen.", T, "i går"], ["Vi ___ om dette sidan i fjor.", F, "sidan i fjor"], ["I morgon skal eg ___ med legen.", U, "i morgon … skal"]]),
    VB("nynorsk", "A1", "weak", null, "bu", "bur", "budde", "har budd", "жить (где-то)", "слабый: bur — budde — budd",
      [["Eg ___ i Bergen no.", P, "no"], ["I fjor ___ vi i Oslo.", T, "i fjor"], ["Ho ___ i Noreg sidan 2018.", F, "sidan 2018"], ["Neste år skal vi ___ i Tromsø.", U, "neste år … skal"]]),
    /* Nynorsk A2 */
    VB("nynorsk", "A2", "strong", null, "skrive", "skriv", "skreiv", "har skrive", "писать", "сильный: skriv — skreiv — skrive",
      [["Ho ___ alltid dagbok om kvelden.", P, "alltid"], ["I går ___ eg ein e-post til sjefen.", T, "i går"], ["Eg ___ fem søknader hittil denne månaden.", F, "hittil denne månaden"], ["I morgon skal eg ___ under kontrakten.", U, "i morgon … skal"]]),
    VB("nynorsk", "A2", "strong", null, "finne", "finn", "fann", "har funne", "находить", "сильный: finn — fann — funne",
      [["Eg ___ aldri nøklane mine.", P, "aldri (обычно)"], ["I går ___ ho ei lommebok på bussen.", T, "i går"], ["Vi ___ tre feil hittil i dag.", F, "hittil i dag"], ["Neste veke skal vi ___ ei ny leilegheit.", U, "neste veke … skal"]]),
    VB("nynorsk", "A2", "strong", null, "sitje", "sit", "sat", "har sete", "сидеть", "сильный: sit — sat — sete",
      [["Ho ___ ved vindauget no.", P, "no"], ["I går ___ vi på kafé i to timar.", T, "i går"], ["Han ___ framfor PC-en sidan klokka åtte.", F, "sidan klokka åtte"], ["I morgon skal eg ___ ved sida av deg.", U, "i morgon … skal"]]),
    VB("nynorsk", "A2", "strong", null, "hjelpe", "hjelper", "hjelpte/hjalp", "har hjelpt/har hjulpe", "помогать", "в нюнорске есть слабые и сильные формы: hjelpte / hjalp",
      [["Ho ___ alltid naboen med handlinga.", P, "alltid"], ["I fjor ___ han oss med flyttinga.", T, "i fjor"], ["Kommunen ___ mange familiar hittil i år.", F, "hittil i år"], ["I morgon skal eg ___ deg med leksene.", U, "i morgon … skal"]]),
    /* Nynorsk B1 */
    VB("nynorsk", "B1", "weak", null, "bestemme", "bestemmer", "bestemte", "har bestemt", "решать", "слабый e-глагол: -er — -te — -t",
      [["Det er alltid sjefen som ___.", P, "alltid"], ["I fjor ___ vi oss for å flytte.", T, "i fjor"], ["No ___ eg meg: eg søkjer jobben!", F, "no (результат решения)"], ["I morgon skal vi ___ kven som får prisen.", U, "i morgon … skal"]]),
    VB("nynorsk", "B1", "irregular", null, "velje", "vel", "valde", "har valt", "выбирать", "неправильный: vel — valde — valt",
      [["Eg ___ alltid vindaugsplass på flyet.", P, "alltid"], ["I fjor ___ ho å studere medisin.", T, "i fjor"], ["No ___ eg: eg tek den raude.", F, "no (результат выбора)"], ["Neste år skal vi ___ ny leiar.", U, "neste år … skal"]]),
    VB("nynorsk", "B1", "strong", null, "forstå", "forstår", "forstod", "har forstått", "понимать", "сильный: forstod — forstått",
      [["Eg ___ ikkje alltid dialektane.", P, "alltid"], ["I går ___ eg endeleg oppgåva.", T, "i går"], ["No ___ eg korleis systemet verkar.", F, "no (результат)"], ["Etter kurset skal du ___ mykje meir.", U, "etter kurset … skal"]]),
    VB("nynorsk", "B1", "irregular", null, "bli", "blir", "vart/blei", "har vorte/har blitt", "становиться", "неправильный: blir — vart/blei — vorte/blitt",
      [["Det ___ alltid mørkt tidleg om vinteren.", P, "alltid"], ["I fjor ___ ho sjef.", T, "i fjor"], ["Byen ___ mykje større sidan 2010.", F, "sidan 2010"], ["I morgon skal det ___ sol.", U, "i morgon … skal"]]),
    /* Nynorsk B2 */
    VB("nynorsk", "B2", "weak", null, "oppnå", "oppnår", "oppnådde", "har oppnådd", "достигать", "слабый: oppnådde — oppnådd",
      [["Laget ___ alltid gode resultat.", P, "alltid"], ["I fjor ___ bedrifta rekordomsetnad.", T, "i fjor"], ["Vi ___ mykje sidan prosjektet starta.", F, "sidan prosjektet starta"], ["Neste år skal vi ___ endå meir.", U, "neste år … skal"]]),
    VB("nynorsk", "B2", "strong", null, "forsvinne", "forsvinn", "forsvann", "har forsvunne", "исчезать", "сильный: forsvinn — forsvann — forsvunne",
      [["Snøen ___ alltid i april.", P, "alltid"], ["I går ___ katten vår.", T, "i går"], ["Mange arbeidsplassar ___ sidan 1990.", F, "sidan 1990"], ["Problemet vil ikkje ___ av seg sjølv.", U, "vil"]]),
    VB("nynorsk", "B2", "strong", null, "påstå", "påstår", "påstod", "har påstått", "утверждать", "сильный: påstod — påstått",
      [["Han ___ alltid at han har rett.", P, "alltid"], ["I fjor ___ ho at ho var uskuldig.", T, "i fjor"], ["Forskarane ___ dette sidan 1990-talet.", F, "sidan 1990-talet"], ["I morgon skal advokaten ___ det motsette.", U, "i morgon … skal"]]),
    VB("nynorsk", "B2", "weak", null, "gjennomføre", "gjennomfører", "gjennomførte", "har gjennomført", "проводить, осуществлять", "слабый e-глагол: -er — -te — -t",
      [["Skulen ___ alltid ei prøve i desember.", P, "alltid"], ["I fjor ___ vi tre store prosjekt.", T, "i fjor"], ["Vi ___ to undersøkingar hittil i år.", F, "hittil i år"], ["Neste veke skal vi ___ planen.", U, "neste veke … skal"]])
  ];

  /* ================= Ting ================= */
  var tingTopics = [
    ["transport", "🚌", "Транспорт", "Transport"], ["mat", "🍞", "Еда", "Mat"], ["frukt", "🍎", "Фрукты и овощи", "Frukt og grønnsaker"],
    ["drikke", "☕", "Напитки", "Drikke"], ["klaer", "👗", "Одежда", "Klær"], ["kropp", "✋", "Тело", "Kroppen"], ["hjemme", "🏠", "Дом и комнаты", "Hjemme"],
    ["mobler", "🪑", "Мебель", "Møbler"], ["kjokken", "🍽️", "Кухня и посуда", "På kjøkkenet"], ["familie", "👪", "Семья", "Familie"],
    ["yrker", "🧑‍⚕️", "Профессии", "Yrker"], ["dyr", "🐕", "Животные", "Dyr"], ["vaer", "🌦️", "Погода и времена года", "Vær og årstider"],
    ["byen", "🏙️", "Город и здания", "I byen"], ["butikken", "🛒", "Покупки", "I butikken"], ["helse", "💊", "Здоровье и аптека", "Helse"],
    ["sport", "⚽", "Спорт и отдых", "Sport og fritid"], ["natur", "🌲", "Природа", "Naturen"], ["jobb", "📦", "Работа и склад", "På jobben"], ["badet", "🛁", "Ванная и гигиена", "På badet"]
  ].map(function (t, i) { return { id: t[0], icon: t[1], titleRu: t[2], titleNo: t[3], order: i + 1 }; });

  /* TI(тема, эмодзи, перевод, "bokmål: артикль слово|bestemt|ubestemt flertall|bestemt flertall", "nynorsk: …", [предложение nb, ключ формы], [предложение nn, ключ формы])
   * Для глаголов: "å sykle|sykler|syklet". Ключи: ue, be, uf, bf; для глаголов inf, pres, pret. Варианты через «/». */
  var TI = function (topic, emoji, ru, nb, nn, snb, snn) { return [topic, emoji, ru, nb, nn, snb, snn]; };
  var rows = [
    TI("transport", "🚌", "автобус", "en buss|bussen|busser|bussene", "ein buss|bussen|bussar|bussane", ["Jeg tar ___ til jobb hver dag.", "be"], ["Eg tek ___ til jobb kvar dag.", "be"]),
    TI("transport", "🚆", "поезд", "et tog|toget|tog|togene", "eit tog|toget|tog|toga", ["Det går to ___ til Bergen hver time.", "uf"], ["Det går to ___ til Bergen kvar time.", "uf"]),
    TI("transport", "⛵", "лодка", "en båt|båten|båter|båtene", "ein båt|båten|båtar|båtane", ["Vi tar ___ over fjorden.", "be"], ["Vi tek ___ over fjorden.", "be"]),
    TI("transport", "✈️", "самолёт", "et fly|flyet|fly|flyene", "eit fly|flyet|fly|flya", ["___ til Tromsø er forsinket.", "be"], ["___ til Tromsø er forseinka.", "be"]),
    TI("transport", "🚲", "велосипед", "en sykkel|sykkelen|sykler|syklene", "ein sykkel|sykkelen|syklar|syklane", ["Han har tre ___ i garasjen.", "uf"], ["Han har tre ___ i garasjen.", "uf"]),
    TI("transport", "🚋", "трамвай", "en trikk|trikken|trikker|trikkene", "ein trikk|trikken|trikkar|trikkane", ["___ stopper ved Nationaltheatret.", "be"], ["___ stoppar ved Nationaltheatret.", "be"]),
    TI("mat", "🍞", "хлеб", "et brød|brødet|brød|brødene", "eit brød|brødet|brød|brøda", ["Kan du kjøpe to ___?", "uf"], ["Kan du kjøpe to ___?", "uf"]),
    TI("mat", "🧀", "сыр", "en ost|osten|oster|ostene", "ein ost|osten|ostar|ostane", ["___ ligger i kjøleskapet.", "be"], ["___ ligg i kjøleskapet.", "be"]),
    TI("mat", "🥚", "яйцо", "et egg|egget|egg|eggene", "eit egg|egget|egg|egga", ["Jeg spiser to ___ til frokost.", "uf"], ["Eg et to ___ til frukost.", "uf"]),
    TI("mat", "🐟", "рыба", "en fisk|fisken|fisker|fiskene", "ein fisk|fisken|fiskar|fiskane", ["___ er fersk i dag.", "be"], ["___ er fersk i dag.", "be"]),
    TI("mat", "🍲", "суп", "en/ei suppe|suppen/suppa|supper|suppene", "ei suppe|suppa|supper|suppene", ["___ er for varm!", "be"], ["___ er for varm!", "be"]),
    TI("mat", "🌭", "сосиска", "en/ei pølse|pølsen/pølsa|pølser|pølsene", "ei pølse|pølsa|pølser|pølsene", ["Barna vil ha ___ med lompe.", "uf"], ["Borna vil ha ___ med lompe.", "uf"]),
    TI("frukt", "🍎", "яблоко", "et eple|eplet|epler|eplene", "eit eple|eplet|eple|epla", ["Jeg spiser et ___ hver dag.", "ue"], ["Eg et eit ___ kvar dag.", "ue"]),
    TI("frukt", "🍌", "банан", "en banan|bananen|bananer|bananene", "ein banan|bananen|bananar|bananane", ["___ er gule.", "bf"], ["___ er gule.", "bf"]),
    TI("frukt", "🍊", "апельсин", "en appelsin|appelsinen|appelsiner|appelsinene", "ein appelsin|appelsinen|appelsinar|appelsinane", ["Kan du skrelle ___?", "be"], ["Kan du skrelle ___?", "be"]),
    TI("frukt", "🥔", "картофель", "en potet|poteten|poteter|potetene", "ein potet|poteten|poteter|potetene", ["Vi koker ___ til middag.", "bf"], ["Vi kokar ___ til middag.", "bf"]),
    TI("frukt", "🥕", "морковь", "en gulrot|gulroten|gulrøtter|gulrøttene", "ei gulrot|gulrota|gulrøter|gulrøtene", ["Kaninen liker ___.", "uf"], ["Kaninen likar ___.", "uf"]),
    TI("frukt", "🍅", "помидор", "en tomat|tomaten|tomater|tomatene", "ein tomat|tomaten|tomatar|tomatane", ["Jeg kjøper fire ___.", "uf"], ["Eg kjøper fire ___.", "uf"]),
    TI("drikke", "☕", "кофе", "en kaffe|kaffen", "ein kaffi|kaffien", ["___ er for sterk.", "be"], ["___ er for sterk.", "be"]),
    TI("drikke", "🍵", "чай", "en te|teen", "ein te|teen", ["Vil du ha ___ eller kaffe?", "ue"], ["Vil du ha ___ eller kaffi?", "ue"]),
    TI("drikke", "🥛", "молоко", "en/ei melk|melken/melka", "ei mjølk|mjølka", ["___ står i kjøleskapet.", "be"], ["___ står i kjøleskapet.", "be"]),
    TI("drikke", "💧", "вода", "et vann|vannet", "eit vatn|vatnet", ["Kan jeg få et glass ___?", "ue"], ["Kan eg få eit glas ___?", "ue"]),
    TI("drikke", "🧃", "сок", "en juice|juicen", "ein juice|juicen", ["Barna drikker ___ til frokost.", "ue"], ["Borna drikk ___ til frukost.", "ue"]),
    TI("drikke", "🥤", "газировка", "en brus|brusen", "ein brus|brusen", ["___ er altfor søt.", "be"], ["___ er altfor søt.", "be"]),
    TI("klaer", "🧥", "куртка", "en/ei jakke|jakken/jakka|jakker|jakkene", "ei jakke|jakka|jakker|jakkene", ["___ henger i gangen.", "be"], ["___ heng i gangen.", "be"]),
    TI("klaer", "👖", "брюки", "en/ei bukse|buksen/buksa|bukser|buksene", "ei bukse|buksa|bukser|buksene", ["Jeg trenger nye ___.", "uf"], ["Eg treng nye ___.", "uf"]),
    TI("klaer", "👟", "ботинок, кроссовок", "en sko|skoen|sko|skoene", "ein sko|skoen|sko|skoa", ["Ta av deg ___ inne!", "bf"], ["Ta av deg ___ inne!", "bf"]),
    TI("klaer", "👗", "платье", "en kjole|kjolen|kjoler|kjolene", "ein kjole|kjolen|kjolar|kjolane", ["Hun har på seg en rød ___.", "ue"], ["Ho har på seg ein raud ___.", "ue"]),
    TI("klaer", "🧣", "шарф", "et skjerf|skjerfet|skjerf|skjerfene", "eit skjerf|skjerfet|skjerf|skjerfa", ["Det er kaldt, ta på deg ___!", "be"], ["Det er kaldt, ta på deg ___!", "be"]),
    TI("klaer", "👔", "рубашка", "en/ei skjorte|skjorten/skjorta|skjorter|skjortene", "ei skjorte|skjorta|skjorter|skjortene", ["Han vasker ___.", "be"], ["Han vaskar ___.", "be"]),
    TI("kropp", "✋", "рука (кисть)", "en/ei hånd|hånden/hånda|hender|hendene", "ei hand|handa|hender|hendene", ["Vask ___ før maten!", "bf"], ["Vask ___ før maten!", "bf"]),
    TI("kropp", "🦶", "нога (ступня)", "en fot|foten|føtter|føttene", "ein fot|foten|føter|føtene", ["Jeg har vondt i ___.", "be"], ["Eg har vondt i ___.", "be"]),
    TI("kropp", "👁️", "глаз", "et øye|øyet|øyne|øynene", "eit auge|auget|auge|auga", ["Hun har blå ___.", "uf"], ["Ho har blå ___.", "uf"]),
    TI("kropp", "👂", "ухо", "et øre|øret|ører|ørene", "eit øyre|øyret|øyre|øyra", ["Hunden har store ___.", "uf"], ["Hunden har store ___.", "uf"]),
    TI("kropp", "💪", "рука (от плеча)", "en arm|armen|armer|armene", "ein arm|armen|armar|armane", ["Han brakk ___ på ski.", "be"], ["Han braut ___ på ski.", "be"]),
    TI("kropp", "👃", "нос", "en/ei nese|nesen/nesa|neser|nesene", "ei nase|nasa|naser|nasene", ["___ min er rød av kulda.", "be"], ["___ mi er raud av kulda.", "be"]),
    TI("hjemme", "🪟", "окно", "et vindu|vinduet|vinduer|vinduene", "eit vindauge|vindauget|vindauge|vindauga", ["Kan du åpne ___?", "be"], ["Kan du opne ___?", "be"]),
    TI("hjemme", "🚪", "дверь", "en/ei dør|døren/døra|dører|dørene", "ei dør|døra|dører|dørene", ["Husk å låse ___!", "be"], ["Hugs å låse ___!", "be"]),
    TI("hjemme", "🏠", "дом", "et hus|huset|hus|husene", "eit hus|huset|hus|husa", ["De bor i et stort ___.", "ue"], ["Dei bur i eit stort ___.", "ue"]),
    TI("hjemme", "🔑", "ключ", "en nøkkel|nøkkelen|nøkler|nøklene", "ein nøkkel|nøkkelen|nøklar|nøklane", ["Jeg finner ikke ___ mine.", "bf"], ["Eg finn ikkje ___ mine.", "bf"]),
    TI("hjemme", "🛁", "ванная", "et bad|badet|bad|badene", "eit bad|badet|bad|bada", ["___ er ledig nå.", "be"], ["___ er ledig no.", "be"]),
    TI("hjemme", "🏡", "сад", "en hage|hagen|hager|hagene", "ein hage|hagen|hagar|hagane", ["Barna leker i ___.", "be"], ["Borna leikar i ___.", "be"]),
    TI("mobler", "🪑", "стул", "en stol|stolen|stoler|stolene", "ein stol|stolen|stolar|stolane", ["Sett deg på ___!", "be"], ["Set deg på ___!", "be"]),
    TI("mobler", "🛏️", "кровать", "en/ei seng|sengen/senga|senger|sengene", "ei seng|senga|senger|sengene", ["___ er for kort for meg.", "be"], ["___ er for kort for meg.", "be"]),
    TI("mobler", "🖼️", "картина", "et bilde|bildet|bilder|bildene", "eit bilete|biletet|bilete|bileta", ["Det henger et ___ over sofaen.", "ue"], ["Det heng eit ___ over sofaen.", "ue"]),
    TI("mobler", "💡", "лампа", "en/ei lampe|lampen/lampa|lamper|lampene", "ei lampe|lampa|lamper|lampene", ["Slå på ___, det er mørkt.", "be"], ["Slå på ___, det er mørkt.", "be"]),
    TI("mobler", "🪞", "зеркало", "et speil|speilet|speil|speilene", "ein spegel|spegelen|speglar|speglane", ["Hun ser seg i ___.", "be"], ["Ho ser seg i ___.", "be"]),
    TI("mobler", "⏰", "часы", "en/ei klokke|klokken/klokka|klokker|klokkene", "ei klokke|klokka|klokker|klokkene", ["___ på veggen går for fort.", "be"], ["___ på veggen går for fort.", "be"]),
    TI("kjokken", "🔪", "нож", "en kniv|kniven|kniver|knivene", "ein kniv|kniven|knivar|knivane", ["Pass på, ___ er skarp!", "be"], ["Pass på, ___ er skarp!", "be"]),
    TI("kjokken", "🥄", "ложка", "en/ei skje|skjeen/skjea|skjeer|skjeene", "ei skei|skeia|skeier|skeiene", ["Jeg trenger en ___ til suppen.", "ue"], ["Eg treng ei ___ til suppa.", "ue"]),
    TI("kjokken", "🍽️", "тарелка", "en tallerken|tallerkenen|tallerkener|tallerkenene", "ein tallerk|tallerken|tallerkar|tallerkane", ["Sett fire ___ på bordet.", "uf"], ["Set fire ___ på bordet.", "uf"]),
    TI("kjokken", "🍾", "бутылка", "en/ei flaske|flasken/flaska|flasker|flaskene", "ei flaske|flaska|flasker|flaskene", ["Kan du åpne ___?", "be"], ["Kan du opne ___?", "be"]),
    TI("kjokken", "☕", "чашка", "en kopp|koppen|kopper|koppene", "ein kopp|koppen|koppar|koppane", ["Vil du ha en ___ kaffe?", "ue"], ["Vil du ha ein ___ kaffi?", "ue"]),
    TI("kjokken", "🍷", "бокал, стакан", "et glass|glasset|glass|glassene", "eit glas|glaset|glas|glasa", ["Hun fyller ___ med vann.", "be"], ["Ho fyller ___ med vatn.", "be"]),
    TI("familie", "👩", "мама", "en/ei mor|moren/mora|mødre|mødrene", "ei mor|mora|mødrer|mødrene", ["___ min heter Anna.", "be"], ["___ mi heiter Anna.", "be"]),
    TI("familie", "👨", "папа", "en far|faren|fedre|fedrene", "ein far|faren|fedrar|fedrane", ["___ hans jobber som lege.", "be"], ["___ hans jobbar som lege.", "be"]),
    TI("familie", "👦", "брат", "en bror|broren|brødre|brødrene", "ein bror|broren|brør|brørne", ["Jeg har to ___.", "uf"], ["Eg har to ___.", "uf"]),
    TI("familie", "👧", "сестра", "en/ei søster|søsteren/søstera|søstre|søstrene", "ei syster|systera|systrer|systrene", ["Hun har en ___ og en bror.", "ue"], ["Ho har ei ___ og ein bror.", "ue"]),
    TI("familie", "👶", "младенец", "en baby|babyen|babyer|babyene", "ein baby|babyen|babyar|babyane", ["___ sover nå.", "be"], ["___ søv no.", "be"]),
    TI("familie", "👵", "бабушка", "en/ei bestemor|bestemoren/bestemora|bestemødre|bestemødrene", "ei bestemor|bestemora|bestemødrer|bestemødrene", ["Vi besøker ___ i helgen.", "be"], ["Vi besøkjer ___ i helga.", "be"]),
    TI("yrker", "🧑‍⚕️", "врач", "en lege|legen|leger|legene", "ein lege|legen|legar|legane", ["___ sier at jeg må hvile.", "be"], ["___ seier at eg må kvile.", "be"]),
    TI("yrker", "🧑‍🏫", "учитель", "en lærer|læreren|lærere|lærerne", "ein lærar|læraren|lærarar|lærarane", ["Hun jobber som ___.", "ue"], ["Ho jobbar som ___.", "ue"]),
    TI("yrker", "🧑‍🍳", "повар", "en kokk|kokken|kokker|kokkene", "ein kokk|kokken|kokkar|kokkane", ["___ lager maten på restauranten.", "be"], ["___ lagar maten på restauranten.", "be"]),
    TI("yrker", "👮", "полицейский", "en politibetjent|politibetjenten|politibetjenter|politibetjentene", "ein politibetjent|politibetjenten|politibetjentar|politibetjentane", ["To ___ kom til stedet.", "uf"], ["To ___ kom til staden.", "uf"]),
    TI("yrker", "🧑‍🚒", "пожарный", "en brannmann|brannmannen|brannmenn|brannmennene", "ein brannmann|brannmannen|brannmenn|brannmennene", ["___ slukket brannen.", "bf"], ["___ sløkte brannen.", "bf"]),
    TI("yrker", "🧑‍🌾", "фермер", "en bonde|bonden|bønder|bøndene", "ein bonde|bonden|bønder|bøndene", ["___ har mange kyr.", "be"], ["___ har mange kyr.", "be"]),
    TI("dyr", "🐕", "собака", "en hund|hunden|hunder|hundene", "ein hund|hunden|hundar|hundane", ["Jeg går tur med ___.", "be"], ["Eg går tur med ___.", "be"]),
    TI("dyr", "🐈", "кошка", "en katt|katten|katter|kattene", "ein katt|katten|kattar|kattane", ["___ sover i sofaen.", "be"], ["___ søv i sofaen.", "be"]),
    TI("dyr", "🐄", "корова", "en/ei ku|kuen/kua|kyr|kyrne", "ei ku|kua|kyr|kyrne", ["Bonden har tjue ___.", "uf"], ["Bonden har tjue ___.", "uf"]),
    TI("dyr", "🐎", "лошадь", "en hest|hesten|hester|hestene", "ein hest|hesten|hestar|hestane", ["Hun rir på ___.", "be"], ["Ho rir på ___.", "be"]),
    TI("dyr", "🐑", "овца", "en sau|sauen|sauer|sauene", "ein sau|sauen|sauer|sauene", ["Det er mange ___ på fjellet.", "uf"], ["Det er mange ___ på fjellet.", "uf"]),
    TI("dyr", "🐦", "птица", "en fugl|fuglen|fugler|fuglene", "ein fugl|fuglen|fuglar|fuglane", ["___ synger i treet.", "bf"], ["___ syng i treet.", "bf"]),
    TI("vaer", "☀️", "солнце", "en/ei sol|solen/sola|soler|solene", "ei sol|sola|soler|solene", ["___ skinner i dag.", "be"], ["___ skin i dag.", "be"]),
    TI("vaer", "🌧️", "дождь", "et regn|regnet", "eit regn|regnet", ["Vi ble våte av ___.", "be"], ["Vi vart våte av ___.", "be"]),
    TI("vaer", "❄️", "снег", "en snø|snøen", "ein snø|snøen", ["Barna leker i ___.", "be"], ["Borna leikar i ___.", "be"]),
    TI("vaer", "💨", "ветер", "en vind|vinden|vinder|vindene", "ein vind|vinden|vindar|vindane", ["___ er sterk ved kysten.", "be"], ["___ er sterk ved kysten.", "be"]),
    TI("vaer", "☁️", "облако", "en sky|skyen|skyer|skyene", "ei sky|skya|skyer|skyene", ["Det er mange mørke ___ på himmelen.", "uf"], ["Det er mange mørke ___ på himmelen.", "uf"]),
    TI("vaer", "🌈", "радуга", "en regnbue|regnbuen|regnbuer|regnbuene", "ein regnboge|regnbogen|regnbogar|regnbogane", ["Se, en ___!", "ue"], ["Sjå, ein ___!", "ue"]),
    TI("byen", "🏥", "больница", "et sykehus|sykehuset|sykehus|sykehusene", "eit sjukehus|sjukehuset|sjukehus|sjukehusa", ["Hun jobber på ___.", "be"], ["Ho jobbar på ___.", "be"]),
    TI("byen", "🏫", "школа", "en skole|skolen|skoler|skolene", "ein skule|skulen|skular|skulane", ["___ ligger ved parken.", "be"], ["___ ligg ved parken.", "be"]),
    TI("byen", "🏦", "банк", "en bank|banken|banker|bankene", "ein bank|banken|bankar|bankane", ["Jeg må gå i ___.", "be"], ["Eg må gå i ___.", "be"]),
    TI("byen", "⛪", "церковь", "en/ei kirke|kirken/kirka|kirker|kirkene", "ei kyrkje|kyrkja|kyrkjer|kyrkjene", ["___ er fra 1200-tallet.", "be"], ["___ er frå 1200-talet.", "be"]),
    TI("byen", "🏪", "магазин", "en butikk|butikken|butikker|butikkene", "ein butikk|butikken|butikkar|butikkane", ["Det er to ___ i gata.", "uf"], ["Det er to ___ i gata.", "uf"]),
    TI("byen", "🚉", "станция, вокзал", "en stasjon|stasjonen|stasjoner|stasjonene", "ein stasjon|stasjonen|stasjonar|stasjonane", ["Toget står på ___.", "be"], ["Toget står på ___.", "be"]),
    TI("butikken", "🛒", "тележка для покупок", "en/ei handlevogn|handlevognen/handlevogna|handlevogner|handlevognene", "ei handlevogn|handlevogna|handlevogner|handlevognene", ["Ta ___ ved døra.", "be"], ["Ta ___ ved døra.", "be"]),
    TI("butikken", "🛍️", "пакет", "en pose|posen|poser|posene", "ein pose|posen|posar|posane", ["Trenger du en ___?", "ue"], ["Treng du ein ___?", "ue"]),
    TI("butikken", "👛", "кошелёк", "en/ei lommebok|lommeboken/lommeboka|lommebøker|lommebøkene", "ei lommebok|lommeboka|lommebøker|lommebøkene", ["Jeg har glemt ___.", "be"], ["Eg har gløymt ___.", "be"]),
    TI("butikken", "💳", "карта (банковская)", "et kort|kortet|kort|kortene", "eit kort|kortet|kort|korta", ["Kan jeg betale med ___?", "ue"], ["Kan eg betale med ___?", "ue"]),
    TI("butikken", "🧾", "чек", "en kvittering|kvitteringen|kvitteringer|kvitteringene", "ei kvittering|kvitteringa|kvitteringar|kvitteringane", ["Vil du ha ___?", "be"], ["Vil du ha ___?", "be"]),
    TI("butikken", "🏷️", "ценник", "en prislapp|prislappen|prislapper|prislappene", "ein prislapp|prislappen|prislappar|prislappane", ["___ viser feil pris.", "be"], ["___ viser feil pris.", "be"]),
    TI("helse", "💊", "таблетка", "en tablett|tabletten|tabletter|tablettene", "ein tablett|tabletten|tablettar|tablettane", ["Ta to ___ om dagen.", "uf"], ["Ta to ___ om dagen.", "uf"]),
    TI("helse", "🩹", "пластырь", "et plaster|plasteret|plaster|plastrene", "eit plaster|plasteret|plaster|plastera", ["Hun satte et ___ på kneet.", "ue"], ["Ho sette eit ___ på kneet.", "ue"]),
    TI("helse", "🌡️", "термометр", "et termometer|termometeret|termometre|termometrene", "eit termometer|termometeret|termometer|termometra", ["___ viser 39 grader.", "be"], ["___ viser 39 grader.", "be"]),
    TI("helse", "💉", "шприц, укол", "en/ei sprøyte|sprøyten/sprøyta|sprøyter|sprøytene", "ei sprøyte|sprøyta|sprøyter|sprøytene", ["Legen gir ham en ___.", "ue"], ["Legen gir han ei ___.", "ue"]),
    TI("helse", "🦷", "зуб", "en tann|tannen|tenner|tennene", "ei tann|tanna|tenner|tennene", ["Husk å pusse ___!", "bf"], ["Hugs å pusse ___!", "bf"]),
    TI("helse", "🩼", "костыль", "en/ei krykke|krykken/krykka|krykker|krykkene", "ei krykkje|krykkja|krykkjer|krykkjene", ["Han går med ___ etter ulykken.", "uf"], ["Han går med ___ etter ulukka.", "uf"]),
    TI("sport", "🎿", "лыжа", "en ski|skien|ski|skiene", "ein ski|skien|ski|skiene", ["Jeg må smøre ___.", "bf"], ["Eg må smørje ___.", "bf"]),
    TI("sport", "⚽", "футбольный мяч", "en fotball|fotballen|fotballer|fotballene", "ein fotball|fotballen|fotballar|fotballane", ["Gutten sparker ___.", "be"], ["Guten sparkar ___.", "be"]),
    TI("sport", "⛺", "палатка", "et telt|teltet|telt|teltene", "eit telt|teltet|telt|telta", ["Vi sover i ___.", "be"], ["Vi søv i ___.", "be"]),
    TI("sport", "🚴", "кататься на велосипеде", "å sykle|sykler|syklet", "å sykle|syklar|sykla", ["Hun ___ til jobben hver dag.", "pres"], ["Ho ___ til jobben kvar dag.", "pres"]),
    TI("sport", "🏊", "плавать", "å svømme|svømmer|svømte", "å symje|sym|sumde", ["I går ___ vi i sjøen.", "pret"], ["I går ___ vi i sjøen.", "pret"]),
    TI("sport", "🎒", "рюкзак", "en ryggsekk|ryggsekken|ryggsekker|ryggsekkene", "ein ryggsekk|ryggsekken|ryggsekkar|ryggsekkane", ["Pakk ___!", "be"], ["Pakk ___!", "be"]),
    TI("natur", "⛰️", "гора", "et fjell|fjellet|fjell|fjellene", "eit fjell|fjellet|fjell|fjella", ["Vi går tur på ___.", "be"], ["Vi går tur på ___.", "be"]),
    TI("natur", "🌲", "лес", "en skog|skogen|skoger|skogene", "ein skog|skogen|skogar|skogane", ["Det er mange elger i ___.", "be"], ["Det er mange elgar i ___.", "be"]),
    TI("natur", "🏖️", "пляж", "en/ei strand|stranden/stranda|strender|strendene", "ei strand|stranda|strender|strendene", ["Barna bader ved ___.", "be"], ["Borna badar ved ___.", "be"]),
    TI("natur", "🌳", "дерево", "et tre|treet|trær|trærne", "eit tre|treet|tre|trea", ["Det står tre store ___ i hagen.", "uf"], ["Det står tre store ___ i hagen.", "uf"]),
    TI("natur", "🌸", "цветок", "en blomst|blomsten|blomster|blomstene", "ein blome|blomen|blomar|blomane", ["Hun plukker ___.", "uf"], ["Ho plukkar ___.", "uf"]),
    TI("natur", "🏞️", "озеро", "en innsjø|innsjøen|innsjøer|innsjøene", "ein innsjø|innsjøen|innsjøar|innsjøane", ["___ er kald om våren.", "be"], ["___ er kald om våren.", "be"]),
    TI("jobb", "⛑️", "каска", "en hjelm|hjelmen|hjelmer|hjelmene", "ein hjelm|hjelmen|hjelmar|hjelmane", ["Bruk ___ på lageret!", "be"], ["Bruk ___ på lageret!", "be"]),
    TI("jobb", "🧤", "перчатка", "en hanske|hansken|hansker|hanskene", "ein hanske|hansken|hanskar|hanskane", ["Ta på deg ___!", "bf"], ["Ta på deg ___!", "bf"]),
    TI("jobb", "📦", "коробка", "en/ei eske|esken/eska|esker|eskene", "ei eske|eska|esker|eskene", ["Han bærer tre ___.", "uf"], ["Han ber tre ___.", "uf"]),
    TI("jobb", "🚚", "грузовик", "en lastebil|lastebilen|lastebiler|lastebilene", "ein lastebil|lastebilen|lastebilar|lastebilane", ["___ kommer klokka seks.", "be"], ["___ kjem klokka seks.", "be"]),
    TI("jobb", "🧰", "инструменты", "et verktøy|verktøyet|verktøy|verktøyene", "eit verktøy|verktøyet|verktøy|verktøya", ["Vi trenger nytt ___.", "ue"], ["Vi treng nytt ___.", "ue"]),
    TI("jobb", "🪜", "лестница-стремянка", "en stige|stigen|stiger|stigene", "ein stige|stigen|stigar|stigane", ["Hold ___ for meg!", "be"], ["Hald ___ for meg!", "be"]),
    TI("badet", "🪥", "зубная щётка", "en tannbørste|tannbørsten|tannbørster|tannbørstene", "ein tannbørste|tannbørsten|tannbørstar|tannbørstane", ["Jeg trenger en ny ___.", "ue"], ["Eg treng ein ny ___.", "ue"]),
    TI("badet", "🧼", "мыло", "en/ei såpe|såpen/såpa|såper|såpene", "ei såpe|såpa|såper|såpene", ["Vask hendene med ___!", "ue"], ["Vask hendene med ___!", "ue"]),
    TI("badet", "🚿", "душ", "en dusj|dusjen|dusjer|dusjene", "ein dusj|dusjen|dusjar|dusjane", ["___ er kald i dag.", "be"], ["___ er kald i dag.", "be"]),
    TI("badet", "🚽", "туалет", "et toalett|toalettet|toaletter|toalettene", "eit toalett|toalettet|toalett|toaletta", ["___ er opptatt.", "be"], ["___ er oppteke.", "be"]),
    TI("badet", "🧽", "губка", "en svamp|svampen|svamper|svampene", "ein svamp|svampen|svampar|svampane", ["Hun vasker bilen med en ___.", "ue"], ["Ho vaskar bilen med ein ___.", "ue"]),
    TI("badet", "🪒", "бритва", "en barberhøvel|barberhøvelen|barberhøvler|barberhøvlene", "ein barberhøvel|barberhøvelen|barberhøvlar|barberhøvlane", ["Han kjøpte en ny ___.", "ue"], ["Han kjøpte ein ny ___.", "ue"])
  ];
  var FORM_HINT = { ue: "неопределённая форма, ед. ч.", be: "определённая форма, ед. ч.", uf: "неопределённая форма, мн. ч.", bf: "определённая форма, мн. ч.", inf: "инфинитив", pres: "настоящее время (presens)", pret: "прошедшее время (preteritum)" };
  var GENERIC = { bokmal: { n: "Hvor er ___?", v: "Jeg liker å ___." }, nynorsk: { n: "Kvar er ___?", v: "Eg likar å ___." } };
  var SLUG = function (s) { return String(s).toLowerCase().replace(/å/g, "aa").replace(/æ/g, "ae").replace(/ø/g, "oe").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""); };
  function parseTing(variant, row, spec, sent) {
    var parts = spec.split("|"), first = parts[0].split(" "), isVerb = first[0] === "å";
    var word = first.slice(1).join(" "), item = { variant: variant, level: "A1", topicId: row[0], emoji: row[1], translationRu: row[2], image: null };
    var alt = function (s) { return (s || "").split("/").filter(Boolean); };
    if (isVerb) {
      item.pos = "verb"; item.word = word;
      item.forms = { infinitiv: [word], presens: alt(parts[1]), preteritum: alt(parts[2]) };
    } else {
      item.pos = "substantiv"; item.word = word; item.article = first[0].split("/");
      item.forms = { bestemtEntall: alt(parts[1]) };
      if (parts[2]) item.forms.ubestemtFlertall = alt(parts[2]);
      if (parts[3]) item.forms.bestemtFlertall = alt(parts[3]);
    }
    item.id = "ting-" + row[0] + "-" + SLUG(word);
    var ans = function (key) {
      return { ue: [word], be: item.forms.bestemtEntall, uf: item.forms.ubestemtFlertall, bf: item.forms.bestemtFlertall, inf: [word], pres: item.forms.presens, pret: item.forms.preteritum }[key] || [word];
    };
    item.sentences = [
      { id: item.id + "-s1", text: sent[0], answer: ans(sent[1]).slice(), formHintRu: FORM_HINT[sent[1]] },
      isVerb ? { id: item.id + "-s2", text: GENERIC[variant].v, answer: [word], formHintRu: FORM_HINT.inf }
        : { id: item.id + "-s2", text: GENERIC[variant].n, answer: item.forms.bestemtEntall.slice(), formHintRu: FORM_HINT.be }
    ];
    return item;
  }
  var ting = [];
  rows.forEach(function (r) { ting.push(parseTing("bokmal", r, r[3], r[5])); ting.push(parseTing("nynorsk", r, r[4], r[6])); });

  /* ================= Strilamål из нюнорска ================= */
  function strilLuke(t) {
    var c = JSON.parse(JSON.stringify(t)); c.variant = "stril"; c.verified = false;
    c.paragraphs = c.paragraphs.map(D.aInf);
    c.titleRu = t.titleRu + " (стрильский, не проверено)";
    return c;
  }
  function strilVerb(v) {
    var c = JSON.parse(JSON.stringify(v)); c.variant = "stril"; c.verified = false;
    c.forms.infinitiv = D.verbA(c.forms.infinitiv);
    c.patternRu = (v.patternRu || "") + ". Инфинитив на -a. Не проверено носителем.";
    c.sentences = c.sentences.map(function (s) { return [D.aInf(s[0]), s[1], s[2]]; });
    return c;
  }
  function strilTing(t) {
    var c = JSON.parse(JSON.stringify(t)); c.variant = "stril"; c.verified = false;
    if (c.pos === "verb") { c.word = D.verbA(c.word); c.forms.infinitiv = [c.word]; }
    c.sentences.forEach(function (s) {
      var before = s.text; s.text = D.aInf(s.text);
      if (c.pos === "verb" && /å ___/.test(before)) s.answer = s.answer.map(D.verbA);
    });
    return c;
  }
  luke.filter(function (t) { return t.variant === "nynorsk"; }).forEach(function (t) { luke.push(strilLuke(t)); });
  verbs.filter(function (v) { return v.variant === "nynorsk"; }).forEach(function (v) { verbs.push(strilVerb(v)); });
  ting.filter(function (t) { return t.variant === "nynorsk"; }).forEach(function (t) { ting.push(strilTing(t)); });

  root.NT_CONTENT3 = { luke: luke, verbs: verbs, tingTopics: tingTopics, ting: ting };
})(typeof window !== "undefined" ? window : globalThis);

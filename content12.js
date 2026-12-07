/* Norsk Trener — партия для Mix (SPEC-7 шаг 7): слова Ord на нюнорске A1–A2 и предметы Ting A2 на нюнорске.
 * Отчёт coverage показывал нехватку: в нюнорске было по 5 слов Ord на уровень и ни одного предмета Ting на A2.
 * Все предложения оригинальные. Strilamål выводится из нюнорска теми же правилами (NT_STRIL), verified: false.
 * Загружается после content3.js и content4.js. */
(function (root) {
  var C1 = root.NT_CONTENT, C3 = root.NT_CONTENT3, D = root.NT_STRIL;
  var W = function (level, pos, lemma, extra, cards) { return Object.assign({ variant: "nynorsk", level: level, pos: pos, lemma: lemma, cards: cards }, extra); };
  var N = function (ue, be, uf, bf) { return { "ubestemt entall": ue, "bestemt entall": be, "ubestemt flertall": uf, "bestemt flertall": bf }; };
  var VF = function (inf, pres, pret, perf, imp) { return { infinitiv: "å " + inf, presens: pres, preteritum: pret, perfektum: perf, imperativ: imp }; };
  var A = function (mf, n, fl, komp, sup) { return { "m/f": mf, n: n, "flertall/bestemt": fl, komparativ: komp, superlativ: sup }; };

  var words = [
    /* ===================== NYNORSK A1 ===================== */
    W("A1", "substantiv", "mann", { gender: "m", forms: N("ein mann", "mannen", "menn", "mennene"), translationRu: "мужчина; муж",
      explanationRu: "Мужчина; также «муж»: mannen min — мой муж. Множественное число неправильное: menn, mennene.",
      commonMistakeRu: "«mannar» — правильно menn.",
      examples: [{ no: "Mannen min heiter Per.", ru: "Моего мужа зовут Пер." }] }, [
      [["Mannen min heiter Per.", null, null], ["Mann min heiter Per.", "С min — определённая форма: mannen min.", "form"], ["Mannen min Per heiter.", "Глагол на втором месте: Mannen min heiter Per.", "word_order"], ["Mannen mi heiter Per.", "mann — мужской род: mannen min.", "agreement"]],
      [["Det står to mannar ved døra.", "Мн. ч. неправильное: menn.", "form"], ["Det står to menn ved døra.", null, null], ["Det står to mennene ved døra.", "После числа — неопределённая форма.", "form"], ["Det to menn står ved døra.", "Глагол на втором месте: Det står …", "word_order"]],
      [["Ho er gift med ein snill mann.", null, null], ["Ho er gift med ei snill mann.", "mann — мужской род: ein mann.", "agreement"], ["Ho er gift på ein snill mann.", "Замужем за кем-то — gift med.", "preposition"], ["Ho er gift med ein snill mannen.", "После ein — неопределённая форма.", "form"]]]),
    W("A1", "substantiv", "kvinne", { gender: "f", forms: N("ei kvinne", "kvinna", "kvinner", "kvinnene"), translationRu: "женщина",
      explanationRu: "Женщина. Женский род: ei kvinne, kvinna. В разговоре часто dame.",
      commonMistakeRu: "Букмольское «kvinnen» — в нюнорске kvinna.",
      examples: [{ no: "Kvinna ved sida av meg er lærar.", ru: "Женщина рядом со мной — учительница." }] }, [
      [["Kvinna ved døra er lærar.", null, null], ["Kvinnen ved døra er lærar.", "В нюнорске определённая форма — kvinna.", "form"], ["Kvinna ved døra lærar er.", "Глагол на втором месте: … er lærar.", "word_order"], ["Kvinna ved døra er lærarar.", "Одна женщина — lærar.", "agreement"]],
      [["Det jobbar mange kvinner her.", null, null], ["Det jobbar mange kvinna her.", "После mange — kvinner.", "form"], ["Det mange kvinner jobbar her.", "Глагол на втором месте: Det jobbar …", "word_order"], ["Det jobbar mange kvinner på her.", "Предлог не нужен: her.", "preposition"]],
      [["Ho er ei sterk kvinne.", null, null], ["Ho er ein sterk kvinne.", "kvinne — женский род: ei.", "agreement"], ["Ho er ei sterke kvinne.", "Ед. ч.: ei sterk kvinne.", "agreement"], ["Han er ei sterk kvinne.", "О женщине — ho.", "meaning"]]]),
    W("A1", "substantiv", "barn", { gender: "n", forms: N("eit barn", "barnet", "born / barn", "borna / barna"), translationRu: "ребёнок",
      explanationRu: "Ребёнок. Средний род: eit barn. Во множественном числе в нюнорске можно born (borna) и barn (barna).",
      commonMistakeRu: "«barner» — множественное число без -er: born / barn.",
      examples: [{ no: "Dei har tre born.", ru: "У них трое детей." }] }, [
      [["Barnet søv no.", null, null], ["Barnet søv i går.", "i går — прошедшее: sov.", "meaning"], ["Barnet no søv.", "Глагол на втором месте: Barnet søv no.", "word_order"], ["Barn søv no.", "Конкретный ребёнок — barnet.", "form"]],
      [["Dei har tre barner.", "Мн. ч.: born или barn.", "form"], ["Dei har tre born.", null, null], ["Dei har tre borna.", "После числа — неопределённая форма.", "form"], ["Tre born dei har.", "V2: Tre born har dei.", "word_order"]],
      [["Borna leikar i hagen.", null, null], ["Borna leikar på hagen.", "В саду — i hagen.", "preposition"], ["Borna i hagen leikar.", "Глагол на втором месте: Borna leikar i hagen.", "word_order"], ["Borna leikar i kjøleskapet.", "В холодильнике не играют.", "meaning"]]]),
    W("A1", "substantiv", "bok", { gender: "f", forms: N("ei bok", "boka", "bøker", "bøkene"), translationRu: "книга",
      explanationRu: "Книга. Женский род: ei bok, boka. Мн. ч. с изменением гласной: bøker, bøkene.",
      commonMistakeRu: "«boker» — правильно bøker.",
      examples: [{ no: "Eg les ei god bok.", ru: "Я читаю хорошую книгу." }] }, [
      [["Eg les ei god bok.", null, null], ["Eg les ein god bok.", "bok — женский род: ei bok.", "agreement"], ["Eg ei god bok les.", "Глагол на втором месте: Eg les …", "word_order"], ["Eg et ei god bok.", "Книгу читают, а не едят.", "meaning"]],
      [["Boka ligg på bordet.", null, null], ["Boken ligg på bordet.", "В нюнорске — boka.", "form"], ["Boka ligg i bordet.", "На столе — på bordet.", "preposition"], ["Boka på bordet ligg.", "Глагол на втором месте: Boka ligg …", "word_order"]],
      [["Vi har mange bøker heime.", null, null], ["Vi har mange boker heime.", "Мн. ч.: bøker.", "form"], ["Vi har mange bøkene heime.", "После mange — неопределённая форма.", "form"], ["Heime vi har mange bøker.", "V2: Heime har vi …", "word_order"]]]),
    W("A1", "substantiv", "dag", { gender: "m", forms: N("ein dag", "dagen", "dagar", "dagane"), translationRu: "день",
      explanationRu: "День. Мужской род, мн. ч. в нюнорске — dagar, dagane. I dag — сегодня, kvar dag — каждый день.",
      commonMistakeRu: "Букмольское «dager» — в нюнорске dagar.",
      examples: [{ no: "Eg trenar kvar dag.", ru: "Я тренируюсь каждый день." }] }, [
      [["Eg trenar kvar dag.", null, null], ["Eg trenar kvar dagen.", "После kvar — неопределённая форма.", "form"], ["Kvar dag eg trenar.", "V2: Kvar dag trenar eg.", "word_order"], ["Eg trenar kvar dagar.", "После kvar — ед. ч.", "form"]],
      [["Vi var der i tre dagar.", null, null], ["Vi var der i tre dager.", "В нюнорске — dagar.", "form"], ["Vi var der på tre dagar.", "Срок — i tre dagar.", "preposition"], ["I tre dagar vi var der.", "V2: I tre dagar var vi der.", "word_order"]],
      [["Dagane er lange om sommaren.", null, null], ["Dagene er lange om sommaren.", "В нюнорске — dagane.", "form"], ["Dagane er lang om sommaren.", "Мн. ч.: lange.", "agreement"], ["Dagane er lange om natta.", "Дни не бывают ночью.", "meaning"]]]),
    W("A1", "substantiv", "skule", { gender: "m", forms: N("ein skule", "skulen", "skular", "skulane"), translationRu: "школа",
      explanationRu: "Школа (в букмоле skole). Gå på skulen — ходить в школу, учиться в школе.",
      commonMistakeRu: "Букмольское «skole» — в нюнорске skule.",
      examples: [{ no: "Borna går på skulen.", ru: "Дети ходят в школу." }] }, [
      [["Borna går på skulen.", null, null], ["Borna går i skulen.", "Ходить в школу — gå på skulen.", "preposition"], ["Borna på skulen går.", "Глагол на втором месте: Borna går …", "word_order"], ["Borna går på skolen.", "В нюнорске — skulen.", "form"]],
      [["Det er to skular i bygda.", null, null], ["Det er to skuler i bygda.", "Мужской род: skular.", "form"], ["Det er to skulane i bygda.", "После числа — неопределённая форма.", "form"], ["I bygda det er to skular.", "V2: I bygda er det …", "word_order"]],
      [["Skulen byrjar klokka åtte.", null, null], ["Skule byrjar klokka åtte.", "Конкретная школа — skulen.", "form"], ["Skulen byrjar på klokka åtte.", "Без предлога: klokka åtte.", "preposition"], ["Skulen klokka åtte byrjar.", "Глагол на втором месте.", "word_order"]]]),
    W("A1", "substantiv", "by", { gender: "m", forms: N("ein by", "byen", "byar", "byane"), translationRu: "город",
      explanationRu: "Город. Мужской род, мн. ч. byar, byane. I byen — в городе; inn til byen — в центр.",
      commonMistakeRu: "Букмольское «byer» — в нюнорске byar.",
      examples: [{ no: "Bergen er ein fin by.", ru: "Берген — красивый город." }] }, [
      [["Bergen er ein fin by.", null, null], ["Bergen er eit fint by.", "by — мужской род: ein fin by.", "agreement"], ["Bergen ein fin by er.", "Глагол на втором месте.", "word_order"], ["Bergen er ein fin byen.", "После ein — неопределённая форма.", "form"]],
      [["Vi bur i byen.", null, null], ["Vi bur på byen.", "В городе — i byen.", "preposition"], ["I byen vi bur.", "V2: I byen bur vi.", "word_order"], ["Vi bur i by.", "Здесь — i byen.", "form"]],
      [["Dei har vore i mange byar.", null, null], ["Dei har vore i mange byer.", "В нюнорске — byar.", "form"], ["Dei har vore i mange byane.", "После mange — неопределённая форма.", "form"], ["Dei har vore i mange byar i morgon.", "«Были» не сочетается с «завтра».", "meaning"]]]),
    W("A1", "substantiv", "hund", { gender: "m", forms: N("ein hund", "hunden", "hundar", "hundane"), translationRu: "собака",
      explanationRu: "Собака. Мужской род, мн. ч. hundar, hundane. Gå tur med hunden — гулять с собакой.",
      commonMistakeRu: "Букмольское «hunder» — в нюнорске hundar.",
      examples: [{ no: "Eg går tur med hunden kvar kveld.", ru: "Я гуляю с собакой каждый вечер." }] }, [
      [["Eg går tur med hunden.", null, null], ["Eg går tur på hunden.", "Гулять с собакой — med.", "preposition"], ["Eg tur går med hunden.", "Глагол на втором месте: Eg går tur …", "word_order"], ["Eg går tur med hund.", "Свою собаку — hunden.", "form"]],
      [["Naboen har to hundar.", null, null], ["Naboen har to hunder.", "В нюнорске — hundar.", "form"], ["Naboen har to hundane.", "После числа — неопределённая форма.", "form"], ["Naboen to hundar har.", "Глагол на втором месте.", "word_order"]],
      [["Hunden et maten sin.", null, null], ["Hunden les maten sin.", "Еду не читают.", "meaning"], ["Hunden et maten hans.", "Свою еду — sin.", "agreement"], ["Maten sin hunden et.", "Порядок: Hunden et maten sin.", "word_order"]]]),
    W("A1", "verb", "ete", { forms: VF("ete", "et", "åt", "har ete", "et!"), translationRu: "есть, кушать",
      explanationRu: "Есть, кушать. Сильный глагол: et — åt — har ete (в букмоле spiser/spiste). Ete frukost / middag — завтракать / обедать.",
      commonMistakeRu: "Букмольские формы «spiser, spiste» в нюнорском тексте.",
      examples: [{ no: "Vi et middag klokka fem.", ru: "Мы обедаем в пять." }] }, [
      [["Vi et middag klokka fem.", null, null], ["Vi ete middag klokka fem.", "В настоящем — et.", "form"], ["Vi middag et klokka fem.", "Глагол на втором месте.", "word_order"], ["Vi et middag på klokka fem.", "Без предлога: klokka fem.", "preposition"]],
      [["I går åt vi pizza.", null, null], ["I går et vi pizza.", "i går — прошедшее: åt.", "form"], ["I går vi åt pizza.", "V2: I går åt vi.", "word_order"], ["I går åt vi ei bok.", "Книгу не едят.", "meaning"]],
      [["Har du ete frukost?", null, null], ["Har du åt frukost?", "После har — ete.", "form"], ["Du har ete frukost?", "В вопросе: Har du ete …?", "word_order"], ["Har du ete frukost i morgon?", "Перфект не сочетается с «завтра».", "meaning"]]]),
    W("A1", "verb", "lese", { forms: VF("lese", "les", "las", "har lese", "les!"), translationRu: "читать",
      explanationRu: "Читать. Сильный глагол: les — las — har lese. Lese avis — читать газету, lese til eksamen — готовиться к экзамену.",
      commonMistakeRu: "Букмольские «leser, leste» — в нюнорске les, las.",
      examples: [{ no: "Eg les ei bok kvar kveld.", ru: "Я читаю книгу каждый вечер." }] }, [
      [["Eg les avisa kvar morgon.", null, null], ["Eg leser avisa kvar morgon.", "В нюнорске — les.", "form"], ["Kvar morgon eg les avisa.", "V2: Kvar morgon les eg …", "word_order"], ["Eg les kaffien kvar morgon.", "Кофе не читают.", "meaning"]],
      [["I går las ho heile boka.", null, null], ["I går les ho heile boka.", "i går — прошедшее: las.", "form"], ["I går ho las heile boka.", "V2: I går las ho.", "word_order"], ["I går las ho heile boken.", "В нюнорске — boka.", "form"]],
      [["Har du lese boka?", null, null], ["Har du las boka?", "После har — lese.", "form"], ["Har du lese på boka?", "Предлог не нужен.", "preposition"], ["Du har lese boka?", "В вопросе: Har du lese …?", "word_order"]]]),
    W("A1", "verb", "kjøpe", { forms: VF("kjøpe", "kjøper", "kjøpte", "har kjøpt", "kjøp!"), translationRu: "покупать",
      explanationRu: "Покупать. Слабый e-глагол: kjøper — kjøpte — har kjøpt. Kjøpe noko til nokon — купить что-то кому-то.",
      commonMistakeRu: "«kjøpa» в настоящем — правильно kjøper.",
      examples: [{ no: "Eg kjøper mjølk på butikken.", ru: "Я покупаю молоко в магазине." }] }, [
      [["Eg kjøper mjølk på butikken.", null, null], ["Eg kjøpe mjølk på butikken.", "В настоящем — kjøper.", "form"], ["Eg kjøper mjølk i butikken.", "В магазине — på butikken.", "preposition"], ["Eg mjølk kjøper på butikken.", "Глагол на втором месте.", "word_order"]],
      [["I går kjøpte vi ein ny sofa.", null, null], ["I går kjøper vi ein ny sofa.", "i går — прошедшее: kjøpte.", "form"], ["I går vi kjøpte ein ny sofa.", "V2: I går kjøpte vi.", "word_order"], ["I går kjøpte vi ei ny sofa.", "sofa — мужской род: ein ny sofa.", "agreement"]],
      [["Kva har du kjøpt?", null, null], ["Kva har du kjøpte?", "После har — kjøpt.", "form"], ["Kva du har kjøpt?", "В вопросе: Kva har du kjøpt?", "word_order"], ["Kven har du kjøpt?", "Покупают что-то: kva.", "meaning"]]]),
    W("A1", "verb", "sove", { forms: VF("sove", "søv", "sov", "har sove", "sov!"), translationRu: "спать",
      explanationRu: "Спать. Сильный глагол: søv — sov — har sove (в букмоле sover, sov, har sovet). Sov godt! — Спокойной ночи!",
      commonMistakeRu: "Букмольское «sover» — в нюнорске søv.",
      examples: [{ no: "Babyen søv no.", ru: "Малыш сейчас спит." }] }, [
      [["Babyen søv no.", null, null], ["Babyen sover no.", "В нюнорске — søv.", "form"], ["No babyen søv.", "V2: No søv babyen.", "word_order"], ["Babyen søv i går.", "i går требует прошедшего: sov.", "meaning"]],
      [["I natt sov eg dårleg.", null, null], ["I natt søv eg dårleg.", "Прошлая ночь — sov.", "form"], ["I natt eg sov dårleg.", "V2: I natt sov eg.", "word_order"], ["I natt sov eg dårlege.", "Наречие: dårleg.", "agreement"]],
      [["Har du sove godt?", null, null], ["Har du sov godt?", "После har — sove.", "form"], ["Du har sove godt?", "В вопросе: Har du sove …?", "word_order"], ["Har du sove godt i morgon?", "Перфект не сочетается с «завтра».", "meaning"]]]),
    W("A1", "verb", "skrive", { forms: VF("skrive", "skriv", "skreiv", "har skrive", "skriv!"), translationRu: "писать",
      explanationRu: "Писать. Сильный глагол: skriv — skreiv — har skrive. Skrive til nokon — написать кому-то.",
      commonMistakeRu: "Букмольские «skriver, skrev» — в нюнорске skriv, skreiv.",
      examples: [{ no: "Eg skriv ei melding til mamma.", ru: "Я пишу сообщение маме." }] }, [
      [["Eg skriv ei melding.", null, null], ["Eg skriver ei melding.", "В нюнорске — skriv.", "form"], ["Eg ei melding skriv.", "Глагол на втором месте.", "word_order"], ["Eg skriv ein melding.", "melding — женский род: ei melding.", "agreement"]],
      [["I går skreiv ho eit brev.", null, null], ["I går skriv ho eit brev.", "i går — прошедшее: skreiv.", "form"], ["I går ho skreiv eit brev.", "V2: I går skreiv ho.", "word_order"], ["I går skreiv ho ein brev.", "brev — средний род: eit brev.", "agreement"]],
      [["Har du skrive til læraren?", null, null], ["Har du skreiv til læraren?", "После har — skrive.", "form"], ["Har du skrive på læraren?", "Написать кому-то — til.", "preposition"], ["Du har skrive til læraren?", "В вопросе: Har du skrive …?", "word_order"]]]),
    W("A1", "adjektiv", "stor", { forms: A("stor", "stort", "store", "større", "størst"), translationRu: "большой",
      explanationRu: "Большой. Средний род — stort, мн. ч. и определённая форма — store. Сравнение неправильное: større, størst.",
      commonMistakeRu: "«storare» — правильно større.",
      examples: [{ no: "Dei bur i eit stort hus.", ru: "Они живут в большом доме." }] }, [
      [["Dei bur i eit stort hus.", null, null], ["Dei bur i eit stor hus.", "hus — средний род: stort.", "agreement"], ["Dei bur i eit store hus.", "Ед. ч. неопр.: stort.", "agreement"], ["Dei i eit stort hus bur.", "Глагол на втором месте.", "word_order"]],
      [["Byen er større enn bygda.", null, null], ["Byen er storare enn bygda.", "Сравнительная степень: større.", "form"], ["Byen er større som bygda.", "«Чем» — enn.", "preposition"], ["Byen større er enn bygda.", "Глагол на втором месте.", "word_order"]],
      [["Dei store borna går på skulen.", null, null], ["Dei stor borna går på skulen.", "После dei — store.", "agreement"], ["Dei store borna går i skulen.", "Ходить в школу — på skulen.", "preposition"], ["Dei store borna på skulen går.", "Глагол на втором месте.", "word_order"]]]),
    W("A1", "adjektiv", "liten", { forms: A("liten / lita", "lite", "små", "mindre", "minst"), translationRu: "маленький",
      explanationRu: "Маленький. Мужской род — liten, женский — lita, средний — lite, мн. ч. — små. Определённая форма: den vesle / den litle.",
      commonMistakeRu: "«litne» во мн. ч. — правильно små.",
      examples: [{ no: "Vi har ein liten hund.", ru: "У нас маленькая собака." }] }, [
      [["Vi har ein liten hund.", null, null], ["Vi har ein lite hund.", "Мужской род: liten.", "agreement"], ["Vi har ein liten hundar.", "Одна собака — hund.", "form"], ["Vi ein liten hund har.", "Глагол на втором месте.", "word_order"]],
      [["Ho bur i ei lita leilegheit.", null, null], ["Ho bur i ei liten leilegheit.", "Женский род: lita.", "agreement"], ["Ho bur på ei lita leilegheit.", "В квартире — i.", "preposition"], ["Ho i ei lita leilegheit bur.", "Глагол на втором месте.", "word_order"]],
      [["Borna er små.", null, null], ["Borna er litne.", "Мн. ч.: små.", "agreement"], ["Borna små er.", "Глагол на втором месте.", "word_order"], ["Borna er små i går.", "«Есть» не сочетается с «вчера».", "meaning"]]]),
    W("A1", "adjektiv", "fin", { forms: A("fin", "fint", "fine", "finare", "finast"), translationRu: "красивый; хороший",
      explanationRu: "Красивый, хороший, приятный: fint vêr — хорошая погода. Сравнение в нюнорске: finare, finast.",
      commonMistakeRu: "Букмольское «finere» — в нюнорске finare.",
      examples: [{ no: "Det er fint vêr i dag.", ru: "Сегодня хорошая погода." }] }, [
      [["Det er fint vêr i dag.", null, null], ["Det er fin vêr i dag.", "vêr — средний род: fint.", "agreement"], ["Det fint vêr er i dag.", "Глагол на втором месте.", "word_order"], ["Det er fint vêr i går.", "«Есть» не сочетается с «вчера».", "meaning"]],
      [["Ho har ein fin kjole.", null, null], ["Ho har ein fint kjole.", "kjole — мужской род: fin.", "agreement"], ["Ho har ein fine kjole.", "Ед. ч.: fin.", "agreement"], ["Ho ein fin kjole har.", "Глагол на втором месте.", "word_order"]],
      [["Denne jakka er finare.", null, null], ["Denne jakka er finere.", "В нюнорске — finare.", "form"], ["Denne jakka finare er.", "Глагол на втором месте.", "word_order"], ["Denne jakka er meir finare.", "Двойное сравнение: просто finare.", "form"]]]),
    W("A1", "adverb", "ikkje", { forms: { grunnform: "ikkje" }, translationRu: "не",
      explanationRu: "Отрицание «не» (в букмоле ikke). В главном предложении стоит после глагола: Eg kjem ikkje. В придаточном — перед глаголом: … fordi eg ikkje har tid.",
      commonMistakeRu: "Букмольское «ikke» и отрицание перед глаголом в главном предложении: «Eg ikkje kjem».",
      examples: [{ no: "Eg et ikkje kjøt.", ru: "Я не ем мясо." }] }, [
      [["Eg et ikkje kjøt.", null, null], ["Eg ikkje et kjøt.", "В главном предложении ikkje после глагола.", "word_order"], ["Eg et ikke kjøt.", "В нюнорске — ikkje.", "form"], ["Eg et ikkje mjølk.", "Молоко пьют: drikk ikkje mjølk.", "meaning"]],
      [["Ho kjem ikkje i dag, fordi ho er sjuk.", null, null], ["Ho ikkje kjem i dag, fordi ho er sjuk.", "ikkje после глагола: kjem ikkje.", "word_order"], ["Ho kjem ikkje i dag, fordi ho er frisk.", "Не приходит, потому что здорова — нелогично.", "meaning"], ["Ho kjem ikkje på dag, fordi ho er sjuk.", "Сегодня — i dag.", "preposition"]],
      [["Eg veit at han ikkje har tid.", null, null], ["Eg veit at han har ikkje tid.", "В придаточном ikkje перед глаголом.", "word_order"], ["Eg veit at han ikkje har tida.", "Иметь время — ha tid.", "form"], ["Eg veit at han ikkje har tid i går.", "har не сочетается с «вчера».", "meaning"]]]),
    W("A1", "adverb", "kvar", { forms: { grunnform: "kvar" }, translationRu: "где; куда",
      explanationRu: "Вопросительное «где / куда» (в букмоле hvor). Kvar bur du? Также kvar = «каждый»: kvar dag. После kvar глагол идёт сразу: Kvar er …?",
      commonMistakeRu: "Порядок как в русском: «Kvar du bur?» — правильно Kvar bur du?",
      examples: [{ no: "Kvar er toalettet?", ru: "Где туалет?" }] }, [
      [["Kvar bur du?", null, null], ["Kvar du bur?", "После вопросительного слова — глагол: Kvar bur du?", "word_order"], ["Kven bur du?", "Нужно «где» — kvar.", "meaning"], ["Kvar bor du?", "В нюнорске — bur.", "form"]],
      [["Kvar er nøklane mine?", null, null], ["Kvar nøklane mine er?", "Глагол сразу после kvar.", "word_order"], ["Kvar er nøklane min?", "Мн. ч.: mine.", "agreement"], ["Kva er nøklane mine?", "Где — kvar, а не kva (что).", "meaning"]],
      [["Kvar skal de reise i sommar?", null, null], ["Kvar de skal reise i sommar?", "Глагол сразу после kvar.", "word_order"], ["Kvar skal de reiser i sommar?", "После skal — инфинитив: reise.", "form"], ["Kvar skal de reise på sommar?", "Этим летом — i sommar.", "preposition"]]]),
    W("A1", "pronomen", "eg", { forms: { subjekt: "eg", objekt: "meg", possessiv: "min / mi / mitt / mine" }, translationRu: "я",
      explanationRu: "«Я» (в букмоле jeg). Объектная форма — meg: Han ser meg. Притяжательное — min, mi, mitt, mine.",
      commonMistakeRu: "Букмольское «jeg» или «eg» в позиции дополнения вместо meg.",
      examples: [{ no: "Eg heiter Olga.", ru: "Меня зовут Ольга." }] }, [
      [["Eg heiter Olga.", null, null], ["Jeg heiter Olga.", "В нюнорске — eg.", "form"], ["Meg heiter Olga.", "Подлежащее — eg.", "form"], ["Heiter eg Olga.", "Это порядок вопроса; утверждение: Eg heiter Olga.", "word_order"]],
      [["Kan du hjelpe meg?", null, null], ["Kan du hjelpe eg?", "Дополнение — meg.", "form"], ["Kan du meg hjelpe?", "Порядок: Kan du hjelpe meg?", "word_order"], ["Kan du hjelpe meg i går?", "Просьба не сочетается с «вчера».", "meaning"]],
      [["I morgon reiser eg til Bergen.", null, null], ["I morgon eg reiser til Bergen.", "V2: I morgon reiser eg.", "word_order"], ["I morgon reiser eg på Bergen.", "В город — til Bergen.", "preposition"], ["I morgon reiser meg til Bergen.", "Подлежащее — eg.", "form"]]]),
    W("A1", "preposisjon", "med", { forms: { grunnform: "med" }, translationRu: "с",
      explanationRu: "Предлог «с»: med venene mine (с друзьями), med buss (на автобусе), snakke med nokon (говорить с кем-то).",
      commonMistakeRu: "«snakke til nokon» вместо snakke med nokon.",
      examples: [{ no: "Eg reiser med buss.", ru: "Я еду на автобусе." }] }, [
      [["Eg reiser til jobb med buss.", null, null], ["Eg reiser til jobb på buss.", "На автобусе — med buss.", "preposition"], ["Eg til jobb reiser med buss.", "Глагол на втором месте.", "word_order"], ["Eg reiser til jobb med bussar.", "med buss — ед. ч. без артикля.", "form"]],
      [["Ho snakkar med naboen.", null, null], ["Ho snakkar til naboen.", "Разговаривать с кем-то — med.", "preposition"], ["Ho med naboen snakkar.", "Глагол на втором месте.", "word_order"], ["Ho snakkar med kaffien.", "С кофе не разговаривают.", "meaning"]],
      [["Vil du ha kaffi med mjølk?", null, null], ["Vil du ha kaffi av mjølk?", "Кофе с молоком — med.", "preposition"], ["Du vil ha kaffi med mjølk?", "В вопросе: Vil du ha …?", "word_order"], ["Vil du ha kaffi med mjølka?", "С молоком вообще — med mjølk.", "form"]]]),

    /* ===================== NYNORSK A2 ===================== */
    W("A2", "substantiv", "helg", { gender: "f", forms: N("ei helg", "helga", "helger", "helgene"), translationRu: "выходные",
      explanationRu: "Выходные (суббота и воскресенье). Женский род: ei helg, helga. I helga — в эти выходные, i helgene — по выходным. God helg! — Хороших выходных!",
      commonMistakeRu: "Букмольское «helgen» — в нюнорске helga.",
      examples: [{ no: "Kva skal du gjere i helga?", ru: "Что будешь делать в выходные?" }] }, [
      [["Kva skal du gjere i helga?", null, null], ["Kva skal du gjere på helga?", "В выходные — i helga.", "preposition"], ["Kva du skal gjere i helga?", "В вопросе: Kva skal du …?", "word_order"], ["Kva skal du gjere i helgen?", "В нюнорске — helga.", "form"]],
      [["I helgene jobbar ho på kafé.", null, null], ["I helgene ho jobbar på kafé.", "V2: I helgene jobbar ho.", "word_order"], ["I helgane jobbar ho på kafé.", "Женский род: helgene.", "form"], ["I helgene jobbar ho på kafé i går.", "Привычка не сочетается с «вчера».", "meaning"]],
      [["Vi hadde ei fin helg på hytta.", null, null], ["Vi hadde ein fin helg på hytta.", "helg — женский род: ei fin helg.", "agreement"], ["Vi hadde ei fin helg i hytta.", "На даче — på hytta.", "preposition"], ["Vi hadde ei fine helg på hytta.", "Ед. ч.: fin.", "agreement"]]]),
    W("A2", "substantiv", "venn", { gender: "m", forms: N("ein venn", "venen", "vener", "venene"), translationRu: "друг",
      explanationRu: "Друг. В нюнорске одна n в формах: venen, vener, venene (в букмоле vennen, venner).",
      commonMistakeRu: "Букмольское «venner» — в нюнорске vener.",
      examples: [{ no: "Eg skal møte vener i kveld.", ru: "Вечером встречаюсь с друзьями." }] }, [
      [["Eg skal møte vener i kveld.", null, null], ["Eg skal møte venner i kveld.", "В нюнорске — vener.", "form"], ["Eg skal møter vener i kveld.", "После skal — инфинитив: møte.", "form"], ["I kveld eg skal møte vener.", "V2: I kveld skal eg …", "word_order"]],
      [["Han er min beste venn.", null, null], ["Han er min beste vener.", "Один друг — venn.", "form"], ["Han er mi beste venn.", "venn — мужской род: min.", "agreement"], ["Han min beste venn er.", "Глагол на втором месте.", "word_order"]],
      [["Venene mine bur i Oslo.", null, null], ["Vennene mine bur i Oslo.", "В нюнорске — venene.", "form"], ["Venene mine bur på Oslo.", "В городе — i Oslo.", "preposition"], ["Venene mine i Oslo bur.", "Глагол на втором месте.", "word_order"]]]),
    W("A2", "substantiv", "lege", { gender: "m", forms: N("ein lege", "legen", "legar", "legane"), translationRu: "врач",
      explanationRu: "Врач. Gå til legen — пойти к врачу; ha time hos legen — быть записанным к врачу. Мн. ч.: legar, legane.",
      commonMistakeRu: "«gå på legen» — правильно gå til legen.",
      examples: [{ no: "Eg må gå til legen i morgon.", ru: "Мне завтра нужно к врачу." }] }, [
      [["Eg må gå til legen.", null, null], ["Eg må gå på legen.", "К врачу — til legen.", "preposition"], ["Eg må går til legen.", "После må — инфинитив: gå.", "form"], ["Eg må til legen gå.", "Порядок: Eg må gå til legen.", "word_order"]],
      [["Ho har time hos legen klokka ti.", null, null], ["Ho har time til legen klokka ti.", "Приём у врача — hos legen.", "preposition"], ["Ho har time hos lege klokka ti.", "У своего врача — legen.", "form"], ["Klokka ti ho har time hos legen.", "V2: Klokka ti har ho …", "word_order"]],
      [["Det jobbar fem legar på senteret.", null, null], ["Det jobbar fem leger på senteret.", "В нюнорске — legar.", "form"], ["Det jobbar fem legane på senteret.", "После числа — неопределённая форма.", "form"], ["Det fem legar jobbar på senteret.", "Глагол на втором месте.", "word_order"]]]),
    W("A2", "substantiv", "leilegheit", { gender: "f", forms: N("ei leilegheit", "leilegheita", "leilegheiter", "leilegheitene"), translationRu: "квартира",
      explanationRu: "Квартира (в букмоле leilighet). Женский род: ei leilegheit, leilegheita. Leige ei leilegheit — снимать квартиру.",
      commonMistakeRu: "Букмольское написание «leilighet».",
      examples: [{ no: "Vi leiger ei leilegheit i sentrum.", ru: "Мы снимаем квартиру в центре." }] }, [
      [["Vi leiger ei leilegheit i sentrum.", null, null], ["Vi leiger ein leilegheit i sentrum.", "Женский род: ei leilegheit.", "agreement"], ["Vi leiger ei leilighet i sentrum.", "В нюнорске — leilegheit.", "form"], ["Vi ei leilegheit leiger i sentrum.", "Глагол на втором месте.", "word_order"]],
      [["Leilegheita har tre rom.", null, null], ["Leilegheiten har tre rom.", "Женский род: leilegheita.", "form"], ["Leilegheita har tre romma.", "После числа — неопределённая форма: rom.", "form"], ["Leilegheita tre rom har.", "Глагол на втором месте.", "word_order"]],
      [["Det er få ledige leilegheiter i byen.", null, null], ["Det er få ledige leilegheitar i byen.", "Женский род: leilegheiter.", "form"], ["Det er få ledig leilegheiter i byen.", "Мн. ч.: ledige.", "agreement"], ["Det få ledige leilegheiter er i byen.", "Глагол на втором месте.", "word_order"]]]),
    W("A2", "substantiv", "spørsmål", { gender: "n", forms: N("eit spørsmål", "spørsmålet", "spørsmål", "spørsmåla"), translationRu: "вопрос",
      explanationRu: "Вопрос. Средний род, мн. ч. без окончания: spørsmål, определённая — spørsmåla. Stille eit spørsmål — задать вопрос.",
      commonMistakeRu: "«spørsmåler» — мн. ч. без окончания.",
      examples: [{ no: "Kan eg stille eit spørsmål?", ru: "Можно задать вопрос?" }] }, [
      [["Kan eg stille eit spørsmål?", null, null], ["Kan eg stille ein spørsmål?", "Средний род: eit spørsmål.", "agreement"], ["Eg kan stille eit spørsmål?", "В вопросе: Kan eg …?", "word_order"], ["Kan eg stille eit spørsmålet?", "После eit — неопределённая форма.", "form"]],
      [["Eg har to spørsmål.", null, null], ["Eg har to spørsmåler.", "Мн. ч. без окончания: spørsmål.", "form"], ["Eg har to spørsmåla.", "После числа — неопределённая форма.", "form"], ["To spørsmål eg har.", "V2: To spørsmål har eg.", "word_order"]],
      [["Ho svarte på alle spørsmåla.", null, null], ["Ho svarte til alle spørsmåla.", "Отвечать на — svare på.", "preposition"], ["Ho svarte på alle spørsmålene.", "В нюнорске — spørsmåla.", "form"], ["Ho på alle spørsmåla svarte.", "Глагол на втором месте.", "word_order"]]]),
    W("A2", "substantiv", "kveld", { gender: "m", forms: N("ein kveld", "kvelden", "kveldar", "kveldane"), translationRu: "вечер",
      explanationRu: "Вечер. I kveld — сегодня вечером, om kvelden — по вечерам, i går kveld — вчера вечером. Мн. ч.: kveldar.",
      commonMistakeRu: "«på kvelden» вместо om kvelden (по вечерам).",
      examples: [{ no: "Om kvelden ser vi film.", ru: "По вечерам мы смотрим фильм." }] }, [
      [["Om kvelden ser vi film.", null, null], ["Om kvelden vi ser film.", "V2: Om kvelden ser vi.", "word_order"], ["På kvelden ser vi film kvar dag.", "По вечерам — om kvelden.", "preposition"], ["Om kvelden ser vi film i går.", "Привычка не сочетается с «вчера».", "meaning"]],
      [["Kva gjer du i kveld?", null, null], ["Kva gjer du på kveld?", "Сегодня вечером — i kveld.", "preposition"], ["Kva du gjer i kveld?", "В вопросе: Kva gjer du …?", "word_order"], ["Kva gjer du i kvelden?", "Устойчиво: i kveld.", "form"]],
      [["Vi har hatt mange fine kveldar.", null, null], ["Vi har hatt mange fine kvelder.", "В нюнорске — kveldar.", "form"], ["Vi har hatt mange fin kveldar.", "Мн. ч.: fine.", "agreement"], ["Vi har hatt mange fine kveldar i morgon.", "Перфект не сочетается с «завтра».", "meaning"]]]),
    W("A2", "substantiv", "time", { gender: "m", forms: N("ein time", "timen", "timar", "timane"), translationRu: "час; урок; приём (у врача)",
      explanationRu: "1) Час: ein time. 2) Урок: norsktimen. 3) Запись на приём: ha time hos tannlegen. Мн. ч.: timar.",
      commonMistakeRu: "«ein time hos» и «klokka» путают: klokka — время по часам, time — длительность.",
      examples: [{ no: "Eg har time hos legen i morgon.", ru: "Завтра у меня приём у врача." }] }, [
      [["Turen tok to timar.", null, null], ["Turen tok to timer.", "В нюнорске — timar.", "form"], ["Turen tok to timane.", "После числа — неопределённая форма.", "form"], ["Turen to timar tok.", "Глагол на втором месте.", "word_order"]],
      [["Eg har time hos tannlegen.", null, null], ["Eg har time til tannlegen.", "Приём у кого-то — hos.", "preposition"], ["Eg har timen hos tannlegen.", "Устойчиво: ha time hos.", "form"], ["Eg time har hos tannlegen.", "Глагол на втором месте.", "word_order"]],
      [["Norsktimen byrjar klokka ni.", null, null], ["Norsktimen byrjar på klokka ni.", "Без предлога: klokka ni.", "preposition"], ["Norsktimen klokka ni byrjar.", "Глагол на втором месте.", "word_order"], ["Norsktimen byrjar klokka ni i går.", "Настоящее не сочетается с «вчера».", "meaning"]]]),
    W("A2", "substantiv", "butikk", { gender: "m", forms: N("ein butikk", "butikken", "butikkar", "butikkane"), translationRu: "магазин",
      explanationRu: "Магазин. På butikken — в магазине, gå på butikken — сходить в магазин. Мн. ч.: butikkar.",
      commonMistakeRu: "«i butikken» обычно говорят på butikken.",
      examples: [{ no: "Eg går på butikken etter jobb.", ru: "После работы зайду в магазин." }] }, [
      [["Eg går på butikken etter jobb.", null, null], ["Eg går til butikk etter jobb.", "Устойчиво: gå på butikken.", "form"], ["Etter jobb eg går på butikken.", "V2: Etter jobb går eg …", "word_order"], ["Eg går på butikken etter jobb i går.", "Настоящее не сочетается с «вчера».", "meaning"]],
      [["Butikken stengjer klokka ti.", null, null], ["Butikk stengjer klokka ti.", "Конкретный магазин — butikken.", "form"], ["Butikken stengjer på klokka ti.", "Без предлога: klokka ti.", "preposition"], ["Butikken klokka ti stengjer.", "Глагол на втором месте.", "word_order"]],
      [["Det er mange butikkar i sentrum.", null, null], ["Det er mange butikker i sentrum.", "В нюнорске — butikkar.", "form"], ["Det er mange butikkane i sentrum.", "После mange — неопределённая форма.", "form"], ["I sentrum det er mange butikkar.", "V2: I sentrum er det …", "word_order"]]]),
    W("A2", "verb", "byrje", { forms: VF("byrje", "byrjar", "byrja", "har byrja", "byrj!"), translationRu: "начинать(ся)",
      explanationRu: "Начинать(ся) (в букмоле begynne). a-глагол: byrjar — byrja — har byrja. Byrje å + инфинитив — начать делать что-то.",
      commonMistakeRu: "Букмольское «begynner» в нюнорском тексте.",
      examples: [{ no: "Filmen byrjar klokka åtte.", ru: "Фильм начинается в восемь." }] }, [
      [["Filmen byrjar klokka åtte.", null, null], ["Filmen byrjer klokka åtte.", "a-глагол: byrjar.", "form"], ["Filmen klokka åtte byrjar.", "Глагол на втором месте.", "word_order"], ["Filmen byrjar på klokka åtte.", "Без предлога.", "preposition"]],
      [["I fjor byrja ho på norskkurs.", null, null], ["I fjor byrjar ho på norskkurs.", "i fjor — прошедшее: byrja.", "form"], ["I fjor ho byrja på norskkurs.", "V2: I fjor byrja ho.", "word_order"], ["I fjor byrja ho i norskkurs.", "Начать курс — byrje på.", "preposition"]],
      [["Det har byrja å regne.", null, null], ["Det har byrjar å regne.", "После har — byrja.", "form"], ["Det byrja har å regne.", "Порядок: Det har byrja …", "word_order"], ["Det har byrja å regne i morgon.", "Перфект не сочетается с «завтра».", "meaning"]]]),
    W("A2", "verb", "gløyme", { forms: VF("gløyme", "gløymer", "gløymde", "har gløymt", "gløym!"), translationRu: "забывать",
      explanationRu: "Забывать (в букмоле glemme). e-глагол: gløymer — gløymde — har gløymt. Ikkje gløym! — Не забудь!",
      commonMistakeRu: "Букмольское «glemmer» в нюнорском тексте.",
      examples: [{ no: "Eg har gløymt nøklane.", ru: "Я забыл ключи." }] }, [
      [["Eg har gløymt nøklane mine.", null, null], ["Eg har gløymde nøklane mine.", "После har — gløymt.", "form"], ["Eg har gløymt nøklane min.", "Мн. ч.: mine.", "agreement"], ["Eg gløymt har nøklane mine.", "Порядок: Eg har gløymt …", "word_order"]],
      [["I går gløymde han lommeboka.", null, null], ["I går gløymer han lommeboka.", "i går — прошедшее: gløymde.", "form"], ["I går han gløymde lommeboka.", "V2: I går gløymde han.", "word_order"], ["I går gløymde han lommeboken.", "В нюнорске — lommeboka.", "form"]],
      [["Ikkje gløym å ringje mamma!", null, null], ["Ikkje gløymer å ringje mamma!", "Повелительное: gløym!", "form"], ["Gløym ikkje å ringje mamma i går!", "Просьба не сочетается с «вчера».", "meaning"], ["Ikkje gløym til ringje mamma!", "Перед инфинитивом — å.", "preposition"]]]),
    W("A2", "verb", "hugse", { forms: VF("hugse", "hugsar", "hugsa", "har hugsa", "hugs!"), translationRu: "помнить",
      explanationRu: "Помнить (в букмоле huske). a-глагол: hugsar — hugsa — har hugsa. Hugsar du …? — Ты помнишь …?",
      commonMistakeRu: "Букмольское «husker» в нюнорском тексте.",
      examples: [{ no: "Hugsar du kva ho heiter?", ru: "Ты помнишь, как её зовут?" }] }, [
      [["Hugsar du kva ho heiter?", null, null], ["Du hugsar kva ho heiter?", "В вопросе глагол первым: Hugsar du …?", "word_order"], ["Hugser du kva ho heiter?", "a-глагол: hugsar.", "form"], ["Hugsar du kven ho heiter?", "Как зовут — kva ho heiter.", "meaning"]],
      [["Eg hugsa ikkje namnet hans.", null, null], ["Eg ikkje hugsa namnet hans.", "ikkje после глагола.", "word_order"], ["Eg hugsa ikkje namnet sitt.", "Имя другого человека — hans.", "agreement"], ["Eg hugsa ikkje namnet hans i morgon.", "Прошедшее не сочетается с «завтра».", "meaning"]],
      [["Har du hugsa billettane?", null, null], ["Har du hugsar billettane?", "После har — hugsa.", "form"], ["Har du hugsa billettene?", "В нюнорске — billettane.", "form"], ["Du har hugsa billettane?", "В вопросе: Har du …?", "word_order"]]]),
    W("A2", "verb", "vente", { forms: VF("vente", "ventar", "venta", "har venta", "vent!"), translationRu: "ждать",
      explanationRu: "Ждать. a-глагол: ventar — venta — har venta. Vente på nokon — ждать кого-то (обязательно på).",
      commonMistakeRu: "«vente nokon» без på; букмольское «venter».",
      examples: [{ no: "Eg ventar på bussen.", ru: "Я жду автобус." }] }, [
      [["Eg ventar på bussen.", null, null], ["Eg ventar bussen.", "Ждать кого-то — vente på.", "preposition"], ["Eg venter på bussen.", "a-глагол: ventar.", "form"], ["Eg på bussen ventar.", "Глагол на втором месте.", "word_order"]],
      [["Vi venta i ein time.", null, null], ["Vi ventar i ein time i går.", "i går — прошедшее: venta.", "form"], ["Vi venta på ein time.", "Длительность — i ein time.", "preposition"], ["Vi i ein time venta.", "Глагол на втором месте.", "word_order"]],
      [["Kor lenge har du venta?", null, null], ["Kor lenge har du ventar?", "После har — venta.", "form"], ["Kor lenge du har venta?", "В вопросе: Kor lenge har du …?", "word_order"], ["Kor lang har du venta?", "Как долго — kor lenge.", "meaning"]]]),
    W("A2", "verb", "tenkje", { forms: VF("tenkje", "tenkjer", "tenkte", "har tenkt", "tenk!"), translationRu: "думать",
      explanationRu: "Думать (в букмоле tenke). tenkjer — tenkte — har tenkt. Tenkje på — думать о; ha tenkt å — собираться.",
      commonMistakeRu: "«tenkje om» вместо tenkje på.",
      examples: [{ no: "Eg tenkjer på deg.", ru: "Я думаю о тебе." }] }, [
      [["Eg tenkjer på deg.", null, null], ["Eg tenkjer om deg.", "Думать о ком-то — tenkje på.", "preposition"], ["Eg tenker på deg.", "В нюнорске — tenkjer.", "form"], ["Eg på deg tenkjer.", "Глагол на втором месте.", "word_order"]],
      [["Eg har tenkt å flytte.", null, null], ["Eg har tenkte å flytte.", "После har — tenkt.", "form"], ["Eg tenkt har å flytte.", "Порядок: Eg har tenkt …", "word_order"], ["Eg har tenkt til flytte.", "Перед инфинитивом — å.", "preposition"]],
      [["I går tenkte eg mykje på jobben.", null, null], ["I går tenkjer eg mykje på jobben.", "i går — прошедшее: tenkte.", "form"], ["I går eg tenkte mykje på jobben.", "V2: I går tenkte eg.", "word_order"], ["I går tenkte eg mange på jobben.", "Неисчисляемое: mykje.", "agreement"]]]),
    W("A2", "adjektiv", "sjuk", { forms: A("sjuk", "sjukt", "sjuke", "sjukare", "sjukast"), translationRu: "больной",
      explanationRu: "Больной (в букмоле syk). Vere sjuk — болеть; sjukemeld — на больничном. Мн. ч.: sjuke.",
      commonMistakeRu: "Букмольское «syk».",
      examples: [{ no: "Eg er sjuk i dag.", ru: "Я сегодня болею." }] }, [
      [["Eg er sjuk i dag.", null, null], ["Eg er syk i dag.", "В нюнорске — sjuk.", "form"], ["Eg sjuk er i dag.", "Глагол на втором месте.", "word_order"], ["Eg er sjuk på dag.", "Сегодня — i dag.", "preposition"]],
      [["Borna er sjuke.", null, null], ["Borna er sjuk.", "Мн. ч.: sjuke.", "agreement"], ["Borna sjuke er.", "Глагол на втором месте.", "word_order"], ["Borna er sjuke, så dei går på skulen.", "Больные не идут в школу — нелогично.", "meaning"]],
      [["Ho var sjuk heile veka.", null, null], ["Ho var sjukt heile veka.", "О женщине: sjuk.", "agreement"], ["Ho var sjuk heile veken.", "В нюнорске — veka.", "form"], ["Ho heile veka var sjuk.", "Глагол на втором месте.", "word_order"]]]),
    W("A2", "adjektiv", "billeg", { forms: A("billeg", "billeg", "billege", "billegare", "billegast"), translationRu: "дешёвый",
      explanationRu: "Дешёвый (в букмоле billig). Прилагательные на -eg не получают -t в среднем роде: eit billeg hotell.",
      commonMistakeRu: "«billegt» — в среднем роде без -t: billeg.",
      examples: [{ no: "Maten her er billeg.", ru: "Еда здесь дешёвая." }] }, [
      [["Vi fann eit billeg hotell.", null, null], ["Vi fann eit billegt hotell.", "На -eg без -t: billeg.", "agreement"], ["Vi fann eit billig hotell.", "В нюнорске — billeg.", "form"], ["Vi eit billeg hotell fann.", "Глагол на втором месте.", "word_order"]],
      [["Skoa var billege.", null, null], ["Skoa var billeg.", "Мн. ч.: billege.", "agreement"], ["Skoa billege var.", "Глагол на втором месте.", "word_order"], ["Skoa var billege, men dei kosta mykje.", "Дешёвые, но стоили дорого — противоречие.", "meaning"]],
      [["Denne jakka er billegare.", null, null], ["Denne jakka er meir billegare.", "Двойное сравнение: просто billegare.", "form"], ["Denne jakka er billigere.", "В нюнорске — billegare.", "form"], ["Denne jakka billegare er.", "Глагол на втором месте.", "word_order"]]]),
    W("A2", "adjektiv", "trøytt", { forms: A("trøytt", "trøytt", "trøytte", "trøyttare", "trøyttast"), translationRu: "уставший",
      explanationRu: "Уставший; сонный (в букмоле trøtt). Vere trøytt av noko — устать от чего-то. Мн. ч.: trøytte.",
      commonMistakeRu: "Букмольское «trøtt».",
      examples: [{ no: "Eg er så trøytt etter jobben.", ru: "Я так устал после работы." }] }, [
      [["Eg er trøytt etter jobben.", null, null], ["Eg er trøtt etter jobben.", "В нюнорске — trøytt.", "form"], ["Eg trøytt er etter jobben.", "Глагол на втором месте.", "word_order"], ["Eg er trøytt etter jobben, så eg spring ein maraton.", "Устал — и бежит марафон? Нелогично.", "meaning"]],
      [["Borna er trøytte i kveld.", null, null], ["Borna er trøytt i kveld.", "Мн. ч.: trøytte.", "agreement"], ["Borna er trøytte på kveld.", "Сегодня вечером — i kveld.", "preposition"], ["I kveld borna er trøytte.", "V2: I kveld er borna …", "word_order"]],
      [["Ho er trøytt av støyen.", null, null], ["Ho er trøytt på støyen.", "Устать от — trøytt av.", "preposition"], ["Ho er trøytte av støyen.", "Ед. ч.: trøytt.", "agreement"], ["Ho trøytt er av støyen.", "Глагол на втором месте.", "word_order"]]]),
    W("A2", "konjunksjon", "fordi", { forms: { grunnform: "fordi" }, translationRu: "потому что",
      explanationRu: "«Потому что». После fordi — порядок придаточного: ikkje перед глаголом: … fordi eg ikkje har tid.",
      commonMistakeRu: "«fordi eg har ikkje tid» — в придаточном ikkje перед глаголом.",
      examples: [{ no: "Eg blir heime fordi eg er sjuk.", ru: "Я остаюсь дома, потому что болею." }] }, [
      [["Eg blir heime fordi eg er sjuk.", null, null], ["Eg blir heime fordi er eg sjuk.", "После fordi — прямой порядок: eg er.", "word_order"], ["Eg blir heime fordi eg er frisk.", "Остаётся дома, потому что здоров — нелогично.", "meaning"], ["Eg blir heime fordi eg er sjuke.", "Ед. ч.: sjuk.", "agreement"]],
      [["Ho kom for seint fordi bussen ikkje kom.", null, null], ["Ho kom for seint fordi bussen kom ikkje.", "В придаточном ikkje перед глаголом.", "word_order"], ["Ho kom for sein fordi bussen ikkje kom.", "Наречие: for seint.", "agreement"], ["Ho kom for seint fordi bussen var tidleg.", "Опоздала, потому что автобус был рано? Нелогично.", "meaning"]],
      [["Vi tok taxi fordi det regna.", null, null], ["Vi tok taxi fordi regna det.", "После fordi — det regna.", "word_order"], ["Vi tok taxi fordi det regnar i morgon.", "Нелогичное время.", "meaning"], ["Vi tok taxi fordi det regna på heile dagen.", "Без предлога: heile dagen.", "preposition"]]]),
    W("A2", "adverb", "alltid", { forms: { grunnform: "alltid" }, translationRu: "всегда",
      explanationRu: "Всегда. В главном предложении после глагола: Ho kjem alltid for seint. В начале предложения — инверсия: Alltid …",
      commonMistakeRu: "«Ho alltid kjem» — alltid ставится после глагола.",
      examples: [{ no: "Han et alltid frukost.", ru: "Он всегда завтракает." }] }, [
      [["Han et alltid frukost.", null, null], ["Han alltid et frukost.", "alltid после глагола.", "word_order"], ["Han et alltid frukost i går.", "Привычка не сочетается с «вчера».", "meaning"], ["Han ete alltid frukost.", "В настоящем — et.", "form"]],
      [["Ho kjem alltid for seint.", null, null], ["Ho alltid kjem for seint.", "alltid после глагола.", "word_order"], ["Ho kjem alltid for sein.", "Наречие: for seint.", "agreement"], ["Ho kjem alltid i seint.", "Опаздывать — kome for seint.", "preposition"]],
      [["Eg har alltid budd i Bergen.", null, null], ["Eg alltid har budd i Bergen.", "alltid после har.", "word_order"], ["Eg har alltid budde i Bergen.", "После har — budd.", "form"], ["Eg har alltid budd på Bergen.", "В городе — i.", "preposition"]]]),
    W("A2", "adverb", "aldri", { forms: { grunnform: "aldri" }, translationRu: "никогда",
      explanationRu: "Никогда. Как ikkje: после глагола в главном предложении (Eg drikk aldri kaffi), перед глаголом в придаточном (… at han aldri kjem).",
      commonMistakeRu: "Двойное отрицание: «ikkje aldri» — достаточно aldri.",
      examples: [{ no: "Eg har aldri vore i Tromsø.", ru: "Я никогда не был в Тромсё." }] }, [
      [["Eg har aldri vore i Tromsø.", null, null], ["Eg aldri har vore i Tromsø.", "aldri после har.", "word_order"], ["Eg har ikkje aldri vore i Tromsø.", "Двойное отрицание: только aldri.", "meaning"], ["Eg har aldri vore på Tromsø.", "В городе — i.", "preposition"]],
      [["Han drikk aldri kaffi.", null, null], ["Han aldri drikk kaffi.", "aldri после глагола.", "word_order"], ["Han drikker aldri kaffi.", "В нюнорске — drikk.", "form"], ["Han drikk aldri kaffi kvar morgon.", "«Никогда» и «каждое утро» противоречат друг другу.", "meaning"]],
      [["Ho seier at ho aldri et kjøt.", null, null], ["Ho seier at ho et aldri kjøt.", "В придаточном aldri перед глаголом.", "word_order"], ["Ho seier at ho aldri ete kjøt.", "В настоящем — et.", "form"], ["Ho seier at ho aldri et kjøtet kvar dag.", "«Никогда» и «каждый день» — противоречие.", "meaning"]]]),
    W("A2", "preposisjon", "mellom", { forms: { grunnform: "mellom" }, translationRu: "между",
      explanationRu: "Между (в букмоле mellom тоже). Mellom to hus — между двумя домами, mellom klokka to og fire — с двух до четырёх.",
      commonMistakeRu: "«mellom … med» — правильно mellom … og.",
      examples: [{ no: "Butikken ligg mellom banken og posten.", ru: "Магазин находится между банком и почтой." }] }, [
      [["Butikken ligg mellom banken og posten.", null, null], ["Butikken ligg mellom banken med posten.", "mellom … og.", "preposition"], ["Butikken mellom banken og posten ligg.", "Глагол на втором месте.", "word_order"], ["Butikken ligg mellom banken og posten i går.", "Настоящее не сочетается с «вчера».", "meaning"]],
      [["Eg er heime mellom to og fire.", null, null], ["Eg er heime mellom to til fire.", "mellom … og.", "preposition"], ["Eg heime er mellom to og fire.", "Глагол на втором месте.", "word_order"], ["Eg er heime mellom to og to.", "Промежуток «между двумя и двумя» бессмыслен.", "meaning"]],
      [["Det er ikkje noko mellom oss.", null, null], ["Det er ikkje noko mellom vi.", "После предлога — oss.", "form"], ["Det ikkje er noko mellom oss.", "Порядок: Det er ikkje …", "word_order"], ["Det er ikkje noko mellom huset.", "«Между» нужны двое: mellom huset og garasjen.", "meaning"]]])
  ];

  /* ---------------- Ting A2 на нюнорске (те же предметы, что в букмоле A2) ---------------- */
  var SLUG = function (s) { return String(s).toLowerCase().replace(/å/g, "aa").replace(/æ/g, "ae").replace(/ø/g, "oe").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""); };
  var HINT = { ue: "неопределённая форма, ед. ч.", be: "определённая форма, ед. ч.", uf: "неопределённая форма, мн. ч.", bf: "определённая форма, мн. ч." };
  /* TN(тема, эмодзи, перевод, "артикль слово|bestemt|ubestemt flertall|bestemt flertall", [предложение, ключ], [предложение, ключ]) */
  function TN(topic, emoji, ru, spec, s1, s2) {
    var p = spec.split("|"), first = p[0].split(" "), word = first.slice(1).join(" ");
    var alt = function (s) { return (s || "").split("/").filter(Boolean); };
    var item = { variant: "nynorsk", level: "A2", topicId: topic, emoji: emoji, translationRu: ru, image: null, pos: "substantiv", word: word, article: first[0].split("/"),
      forms: { bestemtEntall: alt(p[1]) } };
    if (p[2]) item.forms.ubestemtFlertall = alt(p[2]);
    if (p[3]) item.forms.bestemtFlertall = alt(p[3]);
    item.id = "ting-" + topic + "-" + SLUG(word);
    var ans = function (k) { return ({ ue: [word], be: item.forms.bestemtEntall, uf: item.forms.ubestemtFlertall, bf: item.forms.bestemtFlertall }[k] || [word]).slice(); };
    item.sentences = [s1, s2].map(function (s, i) { return { id: item.id + "-s" + (i + 1), text: s[0], answer: ans(s[1]), formHintRu: HINT[s[1]] }; });
    return item;
  }
  var ting = [
    TN("kjokken", "🍳", "сковорода", "ei stekepanne|stekepanna|stekepanner|stekepannene", ["Egga ligg i ___.", "be"], ["Vi har tre ___ på kjøkkenet.", "uf"]),
    TN("mat", "🥦", "овощ; овощи", "ei grønsak|grønsaka|grønsaker|grønsakene", ["Borna et ikkje ___.", "uf"], ["Vi vaskar ___ før middag.", "bf"]),
    TN("klaer", "🧥", "пальто", "ei kåpe|kåpa|kåper|kåpene", ["___ hennar heng i gangen.", "be"], ["Ho har to varme ___.", "uf"]),
    TN("byen", "🛗", "лифт", "ein heis|heisen|heisar|heisane", ["Vi tek ___ opp til femte etasje.", "be"], ["Bygget har tre ___.", "uf"]),
    TN("hjemme", "🏠", "частный дом (на одну семью)", "ein einebustad|einebustaden|einebustader|einebustadene", ["Dei bur i ein stor ___.", "ue"], ["Det ligg mange ___ i denne gata.", "uf"]),
    TN("vaer", "🌫️", "туман", "ei tåke|tåka", ["___ ligg over fjorden i dag.", "be"], ["Det er mykje ___ om hausten.", "ue"]),
    TN("vaer", "⚡", "молния", "eit lyn|lynet|lyn|lyna", ["___ slo ned i treet.", "be"], ["Vi såg mange ___ i natt.", "uf"]),
    TN("natur", "🌊", "волна", "ei bølgje|bølgja|bølgjer|bølgjene", ["___ var høge i dag.", "bf"], ["Ei stor ___ kom mot båten.", "ue"]),
    TN("transport", "⛴️", "паром", "ei ferje|ferja|ferjer|ferjene", ["Vi tek ___ over fjorden.", "be"], ["Det går to ___ kvar time.", "uf"]),
    TN("byen", "🚦", "перекрёсток со светофором", "eit lyskryss|lyskrysset|lyskryss|lyskryssa", ["Ta til venstre i ___.", "be"], ["Det er tre ___ på vegen.", "uf"]),
    TN("natur", "🔥", "костёр", "eit bål|bålet|bål|båla", ["Vi sit rundt ___ og grillar.", "be"], ["Det er forbode å tenne ___ i skogen om sommaren.", "ue"]),
    TN("klaer", "🧤", "варежка", "ein vott|votten|vottar|vottane", ["Eg har mista ein ___.", "ue"], ["Ta på deg ___, det er kaldt!", "bf"]),
    TN("butikken", "🎁", "подарок", "ein presang|presangen|presangar|presangane", ["Kven er ___ til?", "be"], ["Ho fekk mange ___ på bursdagen.", "uf"]),
    TN("klaer", "💍", "украшение", "eit smykke|smykket|smykke|smykka", ["Ho har på seg eit fint ___.", "ue"], ["Alle ___ ligg i skuffa.", "bf"])
  ];

  /* ---------------- дописываем и выводим Strilamål ---------------- */
  words.forEach(function (w) { C1.words.push(w); C1.words.push(D.word(w)); });
  ting.forEach(function (t) {
    C3.ting.push(t);
    var c = JSON.parse(JSON.stringify(t)); c.variant = "stril"; c.verified = false;
    c.sentences.forEach(function (s) { s.text = D.aInf(s.text); });
    C3.ting.push(c);
  });
})(typeof window !== "undefined" ? window : globalThis);

/* Norsk Trener — учебный контент.
 * Формат компактный: варианты ChoiceCard записаны как [текст, whyWrongRu|null, errorType|null];
 * правильный вариант — тот, у которого whyWrongRu === null.
 * expandContent() в logic.js разворачивает это в схему WordEntry / ExpressionEntry из ТЗ (§7)
 * и validateContent() проверяет правила из ТЗ.
 * Формы Bokmål/Nynorsk сверены по ordbokene.no (Bokmålsordboka / Nynorskordboka).
 * Strilamål: все записи verified:false — TODO: проверить у носителя.
 */
(function (root) {
  var words = [
    /* ===================== BOKMÅL A1 ===================== */
    { variant: "bokmal", level: "A1", pos: "substantiv", lemma: "bil", gender: "m",
      forms: { "ubestemt entall": "en bil", "bestemt entall": "bilen", "ubestemt flertall": "biler", "bestemt flertall": "bilene" },
      translationRu: "машина, автомобиль",
      explanationRu: "Обычное слово для легковой машины. Род мужской: en bil. Без артикля говорят в устойчивых сочетаниях: kjøre bil — водить машину, ta bil — поехать на машине. Когда речь о конкретной машине, нужна определённая форма: bilen.",
      commonMistakeRu: "Русскоговорящие часто забывают определённую форму: «Bil står ute» вместо «Bilen står ute».",
      examples: [{ no: "Bilen er ny.", ru: "Машина новая." }, { no: "Jeg kjører bil til jobben.", ru: "Я езжу на работу на машине." }],
      cards: [
        [["Vi har et ny bil.", "bil — слово мужского рода: en bil, а не et bil.", "agreement"], ["Vi har en ny bil.", null, null], ["Vi har en nytt bil.", "С en-словом прилагательное без -t: en ny bil.", "agreement"], ["Vi har en ny bilen.", "После en нужна неопределённая форма: en ny bil.", "form"]],
        [["Bil står ute.", "Речь о конкретной машине — нужна форма bilen.", "form"], ["Bilen ute står.", "Глагол должен стоять на втором месте: Bilen står ute.", "word_order"], ["Bilen står ute.", null, null], ["Bilen spiser ute.", "Машина не может есть — слово по смыслу не подходит.", "meaning"]],
        [["Til jobben jeg kjører bil.", "Правило V2: Til jobben kjører jeg bil.", "word_order"], ["Jeg drikker bil til jobben.", "Машину не пьют: kjøre bil — ездить на машине.", "meaning"], ["Jeg kjører bil i jobben.", "Куда — til jobben, а не i jobben.", "preposition"], ["Jeg kjører bil til jobben.", null, null]]
      ] },
    { variant: "bokmal", level: "A1", pos: "substantiv", lemma: "jente", gender: "f",
      forms: { "ubestemt entall": "en/ei jente", "bestemt entall": "jenta", "ubestemt flertall": "jenter", "bestemt flertall": "jentene" },
      translationRu: "девочка, девушка",
      explanationRu: "Девочка или молодая девушка. В букмоле род женский, но можно говорить и en jente, и ei jente — оба варианта правильные. Определённая форма почти всегда jenta. О взрослой женщине чаще говорят kvinne или dame.",
      commonMistakeRu: "Путают местоимения: о девочке говорят hun, а не han.",
      examples: [{ no: "Jenta heter Sara.", ru: "Девочку зовут Сара." }, { no: "Vi har to jenter.", ru: "У нас две дочки." }],
      cards: [
        [["Jente heter Sara.", "Говорим о конкретной девочке — нужна форма jenta.", "form"], ["Jenta heter Sara.", null, null], ["Jenta Sara heter.", "Глагол на втором месте: Jenta heter Sara.", "word_order"], ["Jenta er åtte år gammelt.", "С en/ei-словом: gammel, без -t.", "agreement"]],
        [["Hun er et glad jente.", "jente — не et-слово: en (ei) jente.", "agreement"], ["Hun er en glade jente.", "В неопределённой форме ед. ч.: en glad jente.", "agreement"], ["Han er en glad jente.", "jente — девочка, поэтому hun, а не han.", "meaning"], ["Hun er en glad jente.", null, null]],
        [["Vi har to jente.", "После числа нужно мн. ч.: to jenter.", "form"], ["Vi har to jentene.", "После числа — неопределённая форма: to jenter.", "form"], ["To jenter vi har.", "Глагол на втором месте: To jenter har vi.", "word_order"], ["Vi har to jenter.", null, null]]
      ] },
    { variant: "bokmal", level: "A1", pos: "substantiv", lemma: "hus", gender: "n",
      forms: { "ubestemt entall": "et hus", "bestemt entall": "huset", "ubestemt flertall": "hus", "bestemt flertall": "husene" },
      translationRu: "дом",
      explanationRu: "Дом как здание. Средний род: et hus. Во множественном числе окончания нет: ett hus — to hus. «Дома» (где?) — hjemme, «домой» (куда?) — hjem, а не hus.",
      commonMistakeRu: "Говорят «mange huser» по аналогии с biler. Правильно: mange hus.",
      examples: [{ no: "Huset er stort.", ru: "Дом большой." }, { no: "De bor i et gammelt hus.", ru: "Они живут в старом доме." }],
      cards: [
        [["Huset er stort.", null, null], ["Huset er stor.", "huset — средний род: stort с -t.", "agreement"], ["Hus er stort.", "Конкретный дом — huset.", "form"], ["Huset stort er.", "Глагол на втором месте: Huset er stort.", "word_order"]],
        [["De bor i en gammelt hus.", "hus — средний род: et hus.", "agreement"], ["De bor på et gammelt hus.", "Живут в доме — i et hus.", "preposition"], ["De bor i et gammelt huset.", "После et — неопределённая форма: et gammelt hus.", "form"], ["De bor i et gammelt hus.", null, null]],
        [["I Norge mange hus er røde.", "V2: I Norge er mange hus røde.", "word_order"], ["I Norge er mange hus røde.", null, null], ["I Norge er mange huser røde.", "Мн. ч. от hus — hus, без -er.", "form"], ["I Norge er mange hus rødt.", "Во мн. ч. прилагательное с -e: røde.", "agreement"]]
      ] },
    { variant: "bokmal", level: "A1", pos: "substantiv", lemma: "butikk", gender: "m",
      forms: { "ubestemt entall": "en butikk", "bestemt entall": "butikken", "ubestemt flertall": "butikker", "bestemt flertall": "butikkene" },
      translationRu: "магазин",
      explanationRu: "Любой магазин. Про продуктовый часто говорят просто butikken: Jeg går på butikken — я иду в магазин (с предлогом på). Супермаркет — dagligvarebutikk.",
      commonMistakeRu: "Окончание мн. ч. по-датски: «butikkerne». В норвежском — butikkene.",
      examples: [{ no: "Butikken åpner klokka ni.", ru: "Магазин открывается в девять." }, { no: "Jeg går på butikken.", ru: "Я иду в магазин." }],
      cards: [
        [["Butikk åpner klokka ni.", "Конкретный магазин — butikken.", "form"], ["Klokka ni butikken åpner.", "V2: Klokka ni åpner butikken.", "word_order"], ["Butikken spiser klokka ni.", "Магазин не ест — по смыслу нужно åpner.", "meaning"], ["Butikken åpner klokka ni.", null, null]],
        [["Det er et butikk ved stasjonen.", "butikk — мужской род: en butikk.", "agreement"], ["Det er en butikk ved stasjonen.", null, null], ["Det er en butikken ved stasjonen.", "После en — неопределённая форма: en butikk.", "form"], ["Ved stasjonen det er en butikk.", "V2: Ved stasjonen er det en butikk.", "word_order"]],
        [["Butikkene er stengt på søndag.", null, null], ["Butikkene er stengt i søndag.", "С днями недели — på: på søndag.", "preposition"], ["Butikkene stengt er på søndag.", "Глагол на втором месте: Butikkene er stengt.", "word_order"], ["Butikkerne er stengt på søndag.", "Это датская форма. По-норвежски: butikkene.", "form"]]
      ] },
    { variant: "bokmal", level: "A1", pos: "substantiv", lemma: "dag", gender: "m",
      forms: { "ubestemt entall": "en dag", "bestemt entall": "dagen", "ubestemt flertall": "dager", "bestemt flertall": "dagene" },
      translationRu: "день",
      explanationRu: "День. Устойчивые сочетания: i dag — сегодня, hver dag — каждый день, God dag! — Добрый день! В i dag артикля и окончания нет.",
      commonMistakeRu: "С притяжательным после существительного нужна определённая форма: dagen din, а не «dag din».",
      examples: [{ no: "Hvordan var dagen din?", ru: "Как прошёл твой день?" }, { no: "Vi har fri i dag.", ru: "Сегодня у нас выходной." }],
      cards: [
        [["Hvordan var dag din?", "Перед din нужна определённая форма: dagen din.", "form"], ["Hvordan dagen din var?", "В вопросе глагол сразу после вопросительного слова: Hvordan var dagen din?", "word_order"], ["Hvordan var dagen din?", null, null], ["Hvordan var dagen ditt?", "dag — мужской род: dagen din, а не ditt.", "agreement"]],
        [["Jeg jobber fem dag i uka.", "После числа — мн. ч.: fem dager.", "form"], ["Jeg fem dager jobber i uka.", "Глагол на втором месте: Jeg jobber fem dager.", "word_order"], ["Jeg jobber fem dager i uka.", null, null], ["Jeg jobber fem dagene i uka.", "После числа — неопределённая форма: fem dager.", "form"]],
        [["Vi har fri på dag.", "«Сегодня» — i dag.", "preposition"], ["Vi har fri i dagen.", "Сочетание неизменное: i dag.", "form"], ["I dag vi har fri.", "V2: I dag har vi fri.", "word_order"], ["Vi har fri i dag.", null, null]]
      ] },
    { variant: "bokmal", level: "A1", pos: "verb", lemma: "snakke",
      forms: { infinitiv: "å snakke", presens: "snakker", preteritum: "snakket", perfektum: "har snakket", imperativ: "snakk!" },
      translationRu: "говорить, разговаривать",
      explanationRu: "Говорить как процесс: на каком-то языке, с кем-то, о чём-то. snakke med noen — говорить с кем-то, snakke om noe — говорить о чём-то. Если передаёшь чьи-то слова, нужно si (сказать), а если рассказываешь историю — fortelle.",
      commonMistakeRu: "«snakke på det» вместо snakke om det. О чём-то — всегда om.",
      examples: [{ no: "Snakker du norsk?", ru: "Ты говоришь по-норвежски?" }, { no: "I går snakket jeg med sjefen.", ru: "Вчера я говорил с начальником." }],
      cards: [
        [["I går snakker jeg med sjefen.", "Вчера — значит прошедшее время: snakket.", "form"], ["I går jeg snakket med sjefen.", "V2: I går snakket jeg.", "word_order"], ["I går snakket jeg med kaffen.", "С кофе не разговаривают.", "meaning"], ["I går snakket jeg med sjefen.", null, null]],
        [["Snakker du norsk?", null, null], ["Snakk du norsk?", "В вопросе нужен presens: Snakker du?", "form"], ["Norsk du snakker?", "В вопросе глагол первым: Snakker du norsk?", "word_order"], ["Snakker du kaffe?", "Говорят на языке, а не на кофе.", "meaning"]],
        [["Vi har snakker om det.", "После har — причастие: har snakket.", "form"], ["Vi har snakket om det.", null, null], ["Vi snakket har om det.", "Порядок: Vi har snakket.", "word_order"], ["Vi har snakket på det.", "О чём-то — snakke om.", "preposition"]]
      ] },
    { variant: "bokmal", level: "A1", pos: "verb", lemma: "spise",
      forms: { infinitiv: "å spise", presens: "spiser", preteritum: "spiste", perfektum: "har spist", imperativ: "spis!" },
      translationRu: "есть, кушать",
      explanationRu: "Есть еду. spise frokost / lunsj / middag — завтракать, обедать, ужинать. Напитки не «едят»: для них drikke.",
      commonMistakeRu: "«spise kaffe». Кофе и воду пьют: drikke kaffe.",
      examples: [{ no: "Jeg spiser frokost klokka sju.", ru: "Я завтракаю в семь." }, { no: "Har du spist?", ru: "Ты поел?" }],
      cards: [
        [["Jeg spiser frokost klokka sju.", null, null], ["Jeg spise frokost klokka sju.", "В настоящем времени — spiser.", "form"], ["Klokka sju jeg spiser frokost.", "V2: Klokka sju spiser jeg.", "word_order"], ["Jeg spiser vann klokka sju.", "Воду пьют: drikker vann.", "meaning"]],
        [["Har du spiste?", "После har — spist.", "form"], ["Har du spist?", null, null], ["Spist du har?", "В вопросе: Har du spist?", "word_order"], ["Har du spist i går?", "С i går нужен preteritum: Spiste du i går?", "form"]],
        [["Vi spiser middag sammen i går.", "i går — прошедшее время: spiste.", "form"], ["I går vi spiste middag sammen.", "V2: I går spiste vi.", "word_order"], ["Vi spiste en sang sammen i går.", "Песню не едят.", "meaning"], ["Vi spiste middag sammen i går.", null, null]]
      ] },
    { variant: "bokmal", level: "A1", pos: "verb", lemma: "bo",
      forms: { infinitiv: "å bo", presens: "bor", preteritum: "bodde", perfektum: "har bodd", imperativ: "bo!" },
      translationRu: "жить (где-то)",
      explanationRu: "Жить в смысле «проживать где-то»: bo i Bergen, bo i en leilighet. Для «жить» в смысле «быть живым» есть другое слово — leve.",
      commonMistakeRu: "С городами и странами нужен предлог i: bo i Oslo, а не «på Oslo».",
      examples: [{ no: "Jeg bor i Bergen.", ru: "Я живу в Бергене." }, { no: "Hvor bor du?", ru: "Где ты живёшь?" }],
      cards: [
        [["Jeg bor på Bergen.", "С городом — i: bor i Bergen.", "preposition"], ["Jeg bo i Bergen.", "В настоящем — bor.", "form"], ["I Bergen jeg bor.", "V2: I Bergen bor jeg.", "word_order"], ["Jeg bor i Bergen.", null, null]],
        [["Hvor du bor?", "В вопросе глагол после hvor: Hvor bor du?", "word_order"], ["Hvor bor du?", null, null], ["Hvor bodde du nå?", "nå (сейчас) — настоящее время: bor.", "form"], ["Hvem bor du?", "hvem — «кто», а нужно hvor — «где».", "meaning"]],
        [["Før bor vi i Oslo.", "før (раньше) — прошедшее: bodde.", "form"], ["Før bodde vi i Oslo.", null, null], ["Før bodde vi på Oslo.", "С городом — i Oslo.", "preposition"], ["Før bodde vi i en kopp.", "В чашке жить нельзя.", "meaning"]]
      ] },
    { variant: "bokmal", level: "A1", pos: "verb", lemma: "gå",
      forms: { infinitiv: "å gå", presens: "går", preteritum: "gikk", perfektum: "har gått", imperativ: "gå!" },
      translationRu: "идти, ходить",
      explanationRu: "Идти пешком, а также «идти» в переносном смысле: Hvordan går det? — Как дела? Для поездки на транспорте лучше reise, kjøre или ta bussen. Глагол неправильный: gikk, har gått.",
      commonMistakeRu: "Прошедшее время делают по правилу: «gådde». Правильно: gikk.",
      examples: [{ no: "Jeg går på jobb hver dag.", ru: "Я хожу на работу каждый день." }, { no: "Hvordan går det?", ru: "Как дела?" }],
      cards: [
        [["Jeg gå på jobb hver dag.", "В настоящем — går.", "form"], ["Hver dag jeg går på jobb.", "V2: Hver dag går jeg.", "word_order"], ["Huset går på jobb hver dag.", "Дом не может ходить на работу.", "meaning"], ["Jeg går på jobb hver dag.", null, null]],
        [["I går gikk vi en lang tur.", null, null], ["I går går vi en lang tur.", "Вчера — gikk.", "form"], ["I går gådde vi en lang tur.", "Глагол неправильный: gikk.", "form"], ["I går vi gikk en lang tur.", "V2: I går gikk vi.", "word_order"]],
        [["Hvordan det går?", "В вопросе: Hvordan går det?", "word_order"], ["Hvordan gå det?", "В настоящем — går.", "form"], ["Hvordan går det?", null, null], ["Hvem går det?", "Спрашиваем «как», а не «кто».", "meaning"]]
      ] },
    { variant: "bokmal", level: "A1", pos: "verb", lemma: "like",
      forms: { infinitiv: "å like", presens: "liker", preteritum: "likte", perfektum: "har likt", imperativ: "lik!" },
      translationRu: "нравиться, любить (что-то)",
      explanationRu: "Норвежское «нравится» строится наоборот, чем по-русски: Jeg liker kaffe — Мне нравится кофе (я — подлежащее). С глаголом нужен å: Jeg liker å lese. О сильной любви к людям говорят være glad i или elske.",
      commonMistakeRu: "Забывают å перед глаголом: «Jeg liker lese». Правильно: Jeg liker å lese.",
      examples: [{ no: "Jeg liker kaffe.", ru: "Я люблю кофе." }, { no: "Liker du å lese?", ru: "Ты любишь читать?" }],
      cards: [
        [["Jeg like kaffe.", "В настоящем — liker.", "form"], ["Jeg liker kaffe.", null, null], ["Jeg liker på kaffe.", "Предлог не нужен: liker kaffe.", "preposition"], ["Kaffe jeg liker.", "V2: Kaffe liker jeg.", "word_order"]],
        [["Liker du lese?", "Перед глаголом нужен å: liker å lese.", "form"], ["Liker du å leser?", "После å — инфинитив: å lese.", "form"], ["Liker du å lese?", null, null], ["Du å lese liker?", "В вопросе: Liker du å lese?", "word_order"]],
        [["Hun liker filmen i går.", "i går — прошедшее: likte.", "form"], ["Hun likte filmen i morgen.", "Прошедшее время не сочетается с «завтра».", "meaning"], ["Hun likte til filmen i går.", "Предлог не нужен: likte filmen.", "preposition"], ["Hun likte filmen i går.", null, null]]
      ] },
    { variant: "bokmal", level: "A1", pos: "adjektiv", lemma: "stor",
      forms: { "m/f": "stor", n: "stort", "flertall/bestemt": "store", komparativ: "større", superlativ: "størst" },
      translationRu: "большой",
      explanationRu: "Большой по размеру. Сравнительная степень неправильная: større — størst. Для высоких людей говорят høy, а для пожилых — gammel.",
      commonMistakeRu: "После сравнительной степени нужно enn, а не som: større enn.",
      examples: [{ no: "Vi har et stort hus.", ru: "У нас большой дом." }, { no: "Oslo er større enn Bergen.", ru: "Осло больше Бергена." }],
      cards: [
        [["Vi har et stor hus.", "С et-словом: stort.", "agreement"], ["Vi har en stort hus.", "hus — et hus.", "agreement"], ["Vi har et store hus.", "В неопределённой форме ед. ч.: et stort hus.", "agreement"], ["Vi har et stort hus.", null, null]],
        [["Oslo er større enn Bergen.", null, null], ["Oslo er storere enn Bergen.", "Неправильная степень: større.", "form"], ["Oslo er større som Bergen.", "После сравнительной степени — enn.", "preposition"], ["Oslo er størst enn Bergen.", "При сравнении двух — større.", "form"]],
        [["Det stort huset er gult.", "После det — форма store: det store huset.", "agreement"], ["Det store huset er gult.", null, null], ["Det store hus er gult.", "Нужна двойная определённость: det store huset.", "form"], ["Det store huset er gul.", "huset — средний род: gult.", "agreement"]]
      ] },
    { variant: "bokmal", level: "A1", pos: "adjektiv", lemma: "liten",
      forms: { "m": "liten", "f": "lita", n: "lite", flertall: "små", bestemt: "lille", komparativ: "mindre", superlativ: "minst" },
      translationRu: "маленький",
      explanationRu: "Маленький. Одно из самых неправильных прилагательных: liten (м. р.), lita (ж. р.), lite (ср. р.), små (мн. ч.), lille (определённая форма). Сравнение: mindre — minst.",
      commonMistakeRu: "Во мн. ч. говорят «litene». Правильно: små.",
      examples: [{ no: "Vi har en liten leilighet.", ru: "У нас маленькая квартира." }, { no: "Barna er små.", ru: "Дети маленькие." }],
      cards: [
        [["Vi har en lite leilighet.", "leilighet — en-слово: liten.", "agreement"], ["Vi har en liten leilighet.", null, null], ["Vi har en små leilighet.", "små — только мн. ч.", "agreement"], ["Vi har en liten leilighet med 20 soverom.", "20 спален — это не маленькая квартира.", "meaning"]],
        [["Barna er liten.", "Мн. ч. — små.", "agreement"], ["Barna er litene.", "Такой формы нет: små.", "form"], ["Barna små er.", "Глагол на втором месте: Barna er små.", "word_order"], ["Barna er små.", null, null]],
        [["Det lille barnet sover.", null, null], ["Det liten barnet sover.", "В определённой форме — lille.", "form"], ["Det lite barnet sover.", "В определённой форме — lille.", "form"], ["Det lille barnet ikke sover.", "ikke стоит после глагола: sover ikke.", "word_order"]]
      ] },
    { variant: "bokmal", level: "A1", pos: "adjektiv", lemma: "fin",
      forms: { "m/f": "fin", n: "fint", "flertall/bestemt": "fine", komparativ: "finere", superlativ: "finest" },
      translationRu: "хороший, красивый, приятный",
      explanationRu: "Очень частое слово: красивый (en fin jakke), хороший (fint vær), «нормально, отлично» (Det går fint). Мягче и бытовее, чем vakker.",
      commonMistakeRu: "Слово vær (погода) — среднего рода: fint vær, а не «fin vær».",
      examples: [{ no: "Det er fint vær i dag.", ru: "Сегодня хорошая погода." }, { no: "Du har en fin jakke.", ru: "У тебя красивая куртка." }],
      cards: [
        [["Det er fin vær i dag.", "vær — средний род: fint vær.", "agreement"], ["Det er fine vær i dag.", "Ед. ч. ср. р.: fint vær.", "agreement"], ["Det er fint vær i dag.", null, null], ["I dag det er fint vær.", "V2: I dag er det fint vær.", "word_order"]],
        [["Du har en fint jakke.", "jakke — en-слово: fin.", "agreement"], ["Du har et fin jakke.", "jakke — en jakke.", "agreement"], ["Du har en finest jakke.", "Превосходная степень так не употребляется: en fin jakke.", "form"], ["Du har en fin jakke.", null, null]],
        [["Hun har fine klær.", null, null], ["Hun har fin klær.", "klær — мн. ч.: fine.", "agreement"], ["Hun har fint klær.", "klær — мн. ч.: fine.", "agreement"], ["Hun fine klær har.", "Глагол на втором месте: Hun har fine klær.", "word_order"]]
      ] },
    { variant: "bokmal", level: "A1", pos: "adjektiv", lemma: "ny",
      forms: { "m/f": "ny", n: "nytt", "flertall/bestemt": "nye", komparativ: "nyere", superlativ: "nyest" },
      translationRu: "новый",
      explanationRu: "Новый. В среднем роде пишется с двумя t: nytt. Godt nytt år! — С Новым годом!",
      commonMistakeRu: "Пишут «nyt» с одной t. Правильно: nytt.",
      examples: [{ no: "Jeg har en ny telefon.", ru: "У меня новый телефон." }, { no: "De nye naboene er hyggelige.", ru: "Новые соседи приятные." }],
      cards: [
        [["Jeg har en nytt telefon.", "telefon — en-слово: ny.", "agreement"], ["Jeg har et ny telefon.", "telefon — en telefon.", "agreement"], ["Jeg har en ny telefon.", null, null], ["Jeg har en ny telefon fra 1950.", "Телефон 1950 года — не новый.", "meaning"]],
        [["Det er et ny bord.", "bord — et-слово: nytt.", "agreement"], ["Det er et nytt bord.", null, null], ["Det er et nye bord.", "Ед. ч. ср. р.: et nytt bord.", "agreement"], ["Det et nytt bord er.", "Глагол на втором месте: Det er et nytt bord.", "word_order"]],
        [["De ny naboene er hyggelige.", "Определённая форма — nye.", "agreement"], ["De nye naboer er hyggelige.", "Нужна двойная определённость: de nye naboene.", "form"], ["De nye naboene hyggelige er.", "Глагол на втором месте: … er hyggelige.", "word_order"], ["De nye naboene er hyggelige.", null, null]]
      ] },
    { variant: "bokmal", level: "A1", pos: "adjektiv", lemma: "god",
      forms: { "m/f": "god", n: "godt", "flertall/bestemt": "gode", komparativ: "bedre", superlativ: "best" },
      translationRu: "хороший, вкусный",
      explanationRu: "Хороший, а о еде — вкусный: Maten er god. Сравнение неправильное: bedre — best. Godt — также наречие «хорошо»: Jeg sov godt.",
      commonMistakeRu: "«mer god» или «godere» вместо bedre.",
      examples: [{ no: "Maten er god.", ru: "Еда вкусная." }, { no: "Ha en god dag!", ru: "Хорошего дня!" }],
      cards: [
        [["Maten er godt.", "maten — en-слово: god.", "agreement"], ["Maten er god.", null, null], ["Maten er gode.", "Ед. ч.: god.", "agreement"], ["Maten god er.", "Глагол на втором месте: Maten er god.", "word_order"]],
        [["Denne kaffen er godere.", "Сравнение неправильное: bedre.", "form"], ["Denne kaffen er mer god.", "Не mer god, а bedre.", "form"], ["Denne kaffen er bedre.", null, null], ["Denne kaffen bedre er.", "Глагол на втором месте: … er bedre.", "word_order"]],
        [["Ha en godt dag!", "dag — en-слово: god.", "agreement"], ["Ha et god dag!", "dag — en dag.", "agreement"], ["Ha en beste dag!", "Превосходная степень здесь не нужна: en god dag.", "form"], ["Ha en god dag!", null, null]]
      ] },
    { variant: "bokmal", level: "A1", pos: "adverb", subtype: "tidsadverb", lemma: "ofte",
      forms: { form: "ofte", komparativ: "oftere", superlativ: "oftest" },
      translationRu: "часто",
      explanationRu: "Часто. В главном предложении стоит после глагола: Jeg drikker ofte kaffe. Это главное отличие от русского, где «часто» идёт перед глаголом.",
      commonMistakeRu: "«Jeg ofte drikker kaffe» — калька с русского. Наречие ставится после глагола.",
      examples: [{ no: "Jeg drikker ofte kaffe.", ru: "Я часто пью кофе." }, { no: "Vi går ofte tur i helgene.", ru: "Мы часто ходим гулять по выходным." }],
      cards: [
        [["Jeg ofte drikker kaffe.", "Наречие после глагола: drikker ofte.", "word_order"], ["Ofte jeg drikker kaffe.", "V2: Ofte drikker jeg kaffe.", "word_order"], ["Jeg drikker ofte kaffe.", null, null], ["Jeg drikker ofte kaffe i går.", "«Часто» не сочетается с одним днём «вчера».", "meaning"]],
        [["Vi går ofte tur i helgene.", null, null], ["Vi ofte går tur i helgene.", "Наречие после глагола: går ofte.", "word_order"], ["Vi går ofter tur i helgene.", "Такой формы нет: ofte.", "form"], ["Vi går ofte tur på helgene.", "По выходным — i helgene.", "preposition"]],
        [["Han ikke kommer ofte.", "ikke после глагола: kommer ikke.", "word_order"], ["Ofte han kommer ikke.", "V2: Ofte kommer han ikke.", "word_order"], ["Han kommer ikke ofte i morgen.", "«Часто» не сочетается с одним днём «завтра».", "meaning"], ["Han kommer ikke ofte.", null, null]]
      ] },
    { variant: "bokmal", level: "A1", pos: "adverb", subtype: "stedsadverb", lemma: "hjemme",
      forms: { form: "hjemme" },
      translationRu: "дома (где?)",
      explanationRu: "Дома — отвечает на вопрос «где?»: Jeg er hjemme. Если движение «куда?» — нужно hjem: Jeg går hjem. Эту пару важно не путать (так же ute/ut, inne/inn).",
      commonMistakeRu: "«Jeg går hjemme» — нужно hjem, потому что это направление.",
      examples: [{ no: "Jeg er hjemme nå.", ru: "Я сейчас дома." }, { no: "Vi spiser middag hjemme.", ru: "Мы ужинаем дома." }],
      cards: [
        [["Jeg er hjem nå.", "Где? — hjemme. hjem — это «домой».", "meaning"], ["Jeg er hjemme nå.", null, null], ["Jeg går hjemme nå.", "Движение «куда?» — hjem.", "meaning"], ["Nå jeg er hjemme.", "V2: Nå er jeg hjemme.", "word_order"]],
        [["Er du hjem i kveld?", "Где? — hjemme.", "meaning"], ["Du er hjemme i kveld er?", "В вопросе: Er du hjemme?", "word_order"], ["Er du hjemme i kveld?", null, null], ["Er du på hjemme i kveld?", "Предлог не нужен: er hjemme.", "preposition"]],
        [["Vi spiser middag hjem.", "Где? — hjemme.", "meaning"], ["Vi hjemme spiser middag.", "Глагол на втором месте: Vi spiser middag hjemme.", "word_order"], ["Vi spiser middag i hjemme.", "Предлог не нужен.", "preposition"], ["Vi spiser middag hjemme.", null, null]]
      ] },
    { variant: "bokmal", level: "A1", pos: "preposisjon", lemma: "på",
      forms: { form: "på" },
      translationRu: "на; в (с днями, языками, некоторыми местами)",
      explanationRu: "Основное значение — «на поверхности»: på bordet. Ещё på употребляют с днями недели (på mandag), языками (på norsk) и многими местами: på jobb, på butikken, på kino.",
      commonMistakeRu: "«i norsk» вместо på norsk, «i mandag» вместо på mandag.",
      examples: [{ no: "Boka ligger på bordet.", ru: "Книга лежит на столе." }, { no: "Hva heter det på norsk?", ru: "Как это по-норвежски?" }],
      cards: [
        [["Boka ligger i bordet.", "Книга не внутри стола, а на нём: på bordet.", "meaning"], ["Boka ligger på bordet.", null, null], ["Boka på bordet ligger.", "Глагол на втором месте: Boka ligger på bordet.", "word_order"], ["Boka ligger på bord.", "Конкретный стол — bordet.", "form"]],
        [["Vi ses i mandag.", "С днями недели — på.", "preposition"], ["Vi på mandag ses.", "Глагол на втором месте: Vi ses på mandag.", "word_order"], ["Vi ses på mandag.", null, null], ["Vi ses på mandag i går.", "Нельзя увидеться «вчера в понедельник» в будущем.", "meaning"]],
        [["Hva heter det i norsk?", "На языке — på norsk.", "preposition"], ["Hva det heter på norsk?", "В вопросе: Hva heter det?", "word_order"], ["Hva heter det på norske?", "Неизменяемое сочетание: på norsk.", "form"], ["Hva heter det på norsk?", null, null]]
      ] },
    { variant: "bokmal", level: "A1", pos: "preposisjon", lemma: "i",
      forms: { form: "i" },
      translationRu: "в",
      explanationRu: "«Внутри»: i huset, i kjøleskapet. С городами и странами: i Oslo, i Norge. С месяцами: i juli. С периодом времени: i to år — в течение двух лет.",
      commonMistakeRu: "С квартирой нужно i: bo i en leilighet, а не «på».",
      examples: [{ no: "Jeg bor i en leilighet.", ru: "Я живу в квартире." }, { no: "Vi har ferie i juli.", ru: "У нас отпуск в июле." }],
      cards: [
        [["Jeg bor på en leilighet.", "В квартире — i en leilighet.", "preposition"], ["I en leilighet jeg bor.", "V2: I en leilighet bor jeg.", "word_order"], ["Jeg bor i en leilighet.", null, null], ["Jeg bor i en leiligheten.", "После en — неопределённая форма: en leilighet.", "form"]],
        [["Vi har ferie i juli.", null, null], ["Vi har ferie på juli.", "С месяцами — i.", "preposition"], ["Vi ferie har i juli.", "Глагол на втором месте: Vi har ferie.", "word_order"], ["Vi har ferie i julien.", "Месяц без окончания: i juli.", "form"]],
        [["Det er melk på kjøleskapet.", "Молоко внутри холодильника: i kjøleskapet.", "meaning"], ["Det melk er i kjøleskapet.", "Порядок: Det er melk.", "word_order"], ["Det er melk i kjøleskap.", "Конкретный холодильник — kjøleskapet.", "form"], ["Det er melk i kjøleskapet.", null, null]]
      ] },

    /* ===================== BOKMÅL A2 ===================== */
    { variant: "bokmal", level: "A2", pos: "verb", lemma: "reise",
      forms: { infinitiv: "å reise", presens: "reiser", preteritum: "reiste", perfektum: "har reist", imperativ: "reis!" },
      translationRu: "ездить, путешествовать, уезжать",
      explanationRu: "Путешествовать или уезжать куда-то далеко: reise til Spania. Для поездки по городу обычно говорят ta bussen, kjøre. Глагол «едет» без цели — тоже reise: Han har reist — Он уехал.",
      commonMistakeRu: "Со странами нужно til: reise til Spania, а не «på».",
      examples: [{ no: "I fjor reiste vi til Spania.", ru: "В прошлом году мы ездили в Испанию." }, { no: "Har du reist mye?", ru: "Ты много путешествовал?" }],
      cards: [
        [["I fjor reiser vi til Spania.", "i fjor — прошедшее: reiste.", "form"], ["I fjor vi reiste til Spania.", "V2: I fjor reiste vi.", "word_order"], ["I fjor reiste vi til Spania.", null, null], ["I fjor reiste vi på Spania.", "Куда — til Spania.", "preposition"]],
        [["Har du reiste mye?", "После har — reist.", "form"], ["Har du reist mye?", null, null], ["Har du reist mye i går?", "С i går — preteritum: Reiste du i går?", "form"], ["Du har reist mye har?", "В вопросе: Har du reist?", "word_order"]],
        [["Hun sa at hun reiser i morgen.", null, null], ["Hun sa at hun reiste i morgen.", "Поездка завтра — настоящее/будущее: reiser.", "form"], ["Hun sa at reiser hun i morgen.", "В придаточном прямой порядок: at hun reiser.", "word_order"], ["Hun sa at hun reiser på morgen.", "«Завтра» — i morgen.", "preposition"]]
      ] },
    { variant: "bokmal", level: "A2", pos: "verb", lemma: "glemme",
      forms: { infinitiv: "å glemme", presens: "glemmer", preteritum: "glemte", perfektum: "har glemt", imperativ: "glem!" },
      translationRu: "забывать",
      explanationRu: "Забывать. glemme noe — забыть что-то (дома), glemme å gjøre noe — забыть что-то сделать. Отрицательный совет: Ikke glem …! — Не забудь …!",
      commonMistakeRu: "Забывают å: «Ikke glem ringe». Правильно: Ikke glem å ringe.",
      examples: [{ no: "Jeg glemte nøklene i går.", ru: "Вчера я забыл ключи." }, { no: "Ikke glem å ringe mamma!", ru: "Не забудь позвонить маме!" }],
      cards: [
        [["Jeg glemmer nøklene i går.", "i går — прошедшее: glemte.", "form"], ["Jeg glemte nøklene i går.", null, null], ["Jeg glemte nøklene i morgen.", "Прошедшее не сочетается с «завтра».", "meaning"], ["I går jeg glemte nøklene.", "V2: I går glemte jeg.", "word_order"]],
        [["Ikke glemmer å ringe mamma!", "Повелительное наклонение — glem.", "form"], ["Ikke glem ringe mamma!", "Перед глаголом нужен å.", "form"], ["Ikke glem å ringe mamma!", null, null], ["Ikke glem å ringe mamma i går!", "Совет на будущее не сочетается с «вчера».", "meaning"]],
        [["Jeg har glemte hva hun heter.", "После har — glemt.", "form"], ["Jeg har glemt hva heter hun.", "В косвенном вопросе прямой порядок: hva hun heter.", "word_order"], ["Jeg har glemt på hva hun heter.", "Предлог не нужен.", "preposition"], ["Jeg har glemt hva hun heter.", null, null]]
      ] },
    { variant: "bokmal", level: "A2", pos: "verb", lemma: "kjenne",
      forms: { infinitiv: "å kjenne", presens: "kjenner", preteritum: "kjente", perfektum: "har kjent", imperativ: "kjenn!" },
      translationRu: "знать (человека, место), быть знакомым",
      explanationRu: "Знать человека или место: Kjenner du Ola? Знать факт — vite (Vet du hvor han bor?), уметь — kunne. Ещё kjenne — «чувствовать»: Jeg kjenner meg trøtt.",
      commonMistakeRu: "«Jeg kjenner ham i ti år» — для действия, которое длится до сих пор, нужен perfektum: Jeg har kjent ham i ti år.",
      examples: [{ no: "Kjenner du Ola?", ru: "Ты знаешь Улу?" }, { no: "Jeg har kjent ham i ti år.", ru: "Я знаю его десять лет." }],
      cards: [
        [["Kjenner du Ola?", null, null], ["Kjenner du hvor Ola bor?", "Знать факт — vite: Vet du hvor Ola bor?", "meaning"], ["Kjenne du Ola?", "В настоящем — kjenner.", "form"], ["Du Ola kjenner?", "В вопросе: Kjenner du Ola?", "word_order"]],
        [["Jeg har kjente ham i ti år.", "После har — kjent.", "form"], ["Jeg kjenner ham i ti år.", "Действие до сих пор — perfektum: har kjent.", "form"], ["Jeg har kjent ham i ti år.", null, null], ["Jeg har kjent ham på ti år.", "Длительность — i ti år.", "preposition"]],
        [["Vi kjente noen ikke der.", "ikke сразу после глагола: kjente ikke noen.", "word_order"], ["Vi kjenner ikke noen der i fjor.", "i fjor — прошедшее: kjente.", "form"], ["Vi kjente ikke noen der.", null, null], ["Vi kjent ikke noen der.", "Прошедшее — kjente.", "form"]]
      ] },
    { variant: "bokmal", level: "A2", pos: "substantiv", lemma: "uke", gender: "m",
      forms: { "ubestemt entall": "en uke", "bestemt entall": "uka/uken", "ubestemt flertall": "uker", "bestemt flertall": "ukene" },
      translationRu: "неделя",
      explanationRu: "Неделя. Определённая форма — uka или uken, обе правильные. neste uke — на следующей неделе, i forrige uke — на прошлой неделе (после neste существительное без окончания).",
      commonMistakeRu: "«neste uka» — после neste нужна неопределённая форма: neste uke.",
      examples: [{ no: "Neste uke skal vi på ferie.", ru: "На следующей неделе мы поедем в отпуск." }, { no: "Hun har vært syk i to uker.", ru: "Она болеет уже две недели." }],
      cards: [
        [["Neste uka skal vi på ferie.", "После neste — неопределённая форма: neste uke.", "form"], ["Neste uke vi skal på ferie.", "V2: Neste uke skal vi.", "word_order"], ["Neste uke skal vi på ferie.", null, null], ["Neste uke skal vi på ferie i fjor.", "Следующая неделя не может быть в прошлом году.", "meaning"]],
        [["Hun har vært syk i to uke.", "После числа — мн. ч.: to uker.", "form"], ["Hun har vært syk i to uker.", null, null], ["Hun har vært syk på to uker.", "Длительность — i to uker.", "preposition"], ["Hun syk har vært i to uker.", "Порядок: Hun har vært syk.", "word_order"]],
        [["Uka gikk fort.", null, null], ["Uke gikk fort.", "Конкретная неделя — uka.", "form"], ["Uka spiste fort.", "Неделя не может есть.", "meaning"], ["Uka fort gikk.", "Глагол на втором месте: Uka gikk fort.", "word_order"]]
      ] },
    { variant: "bokmal", level: "A2", pos: "substantiv", lemma: "avtale", gender: "m",
      forms: { "ubestemt entall": "en avtale", "bestemt entall": "avtalen", "ubestemt flertall": "avtaler", "bestemt flertall": "avtalene" },
      translationRu: "договорённость, встреча (по записи), договор",
      explanationRu: "Договорённость о встрече (en avtale hos legen — запись к врачу) или договор. Det er en avtale! — Договорились! Глагол того же корня — å avtale (договориться).",
      commonMistakeRu: "У врача — hos legen, а не «på legen».",
      examples: [{ no: "Jeg har en avtale hos legen.", ru: "У меня запись к врачу." }, { no: "Det er en avtale!", ru: "Договорились!" }],
      cards: [
        [["Jeg har et avtale hos legen.", "avtale — мужской род: en avtale.", "agreement"], ["Jeg har en avtale på legen.", "У врача — hos legen.", "preposition"], ["Jeg har en avtale hos legen.", null, null], ["Jeg en avtale har hos legen.", "Глагол на втором месте: Jeg har en avtale.", "word_order"]],
        [["Vi må flytte avtalen til fredag.", null, null], ["Vi må flytte avtale til fredag.", "Конкретная встреча — avtalen.", "form"], ["Vi må spise avtalen til fredag.", "Встречу не едят, её переносят: flytte.", "meaning"], ["Vi flytte må avtalen til fredag.", "Глагол må на втором месте: Vi må flytte.", "word_order"]],
        [["Det er et avtale!", "avtale — en avtale.", "agreement"], ["Det er avtalen!", "Устойчиво: Det er en avtale!", "form"], ["En avtale det er!", "Порядок: Det er en avtale!", "word_order"], ["Det er en avtale!", null, null]]
      ] },

    /* ===================== NYNORSK A1 ===================== */
    { variant: "nynorsk", level: "A1", pos: "substantiv", lemma: "jente", gender: "f",
      forms: { "ubestemt entall": "ei jente", "bestemt entall": "jenta", "ubestemt flertall": "jenter", "bestemt flertall": "jentene" },
      translationRu: "девочка, девушка",
      explanationRu: "Девочка, девушка. В нюнорске женский род обязателен: ei jente, а не ein jente. Местоимение — ho.",
      commonMistakeRu: "По привычке из букмола пишут «ein jente». В нюнорске — только ei jente.",
      examples: [{ no: "Jenta les ei bok.", ru: "Девочка читает книгу." }, { no: "Ho er ei glad jente.", ru: "Она весёлая девочка." }],
      cards: [
        [["Jenta les ein bok.", "bok — женский род: ei bok.", "agreement"], ["Jente les ei bok.", "Конкретная девочка — jenta.", "form"], ["Jenta les ei bok.", null, null], ["Jenta ei bok les.", "Глагол на втором месте: Jenta les ei bok.", "word_order"]],
        [["Ho er ein glad jente.", "В нюнорске jente — женский род: ei jente.", "agreement"], ["Han er ei glad jente.", "jente — девочка: ho, а не han.", "meaning"], ["Ho er ei glade jente.", "Ед. ч.: ei glad jente.", "agreement"], ["Ho er ei glad jente.", null, null]],
        [["Vi har to jenter.", null, null], ["Vi har to jentar.", "Женский род: jenter (-er).", "form"], ["Vi har to jentene.", "После числа — неопределённая форма.", "form"], ["To jenter vi har.", "V2: To jenter har vi.", "word_order"]]
      ] },
    { variant: "nynorsk", level: "A1", pos: "substantiv", lemma: "bil", gender: "m",
      forms: { "ubestemt entall": "ein bil", "bestemt entall": "bilen", "ubestemt flertall": "bilar", "bestemt flertall": "bilane" },
      translationRu: "машина, автомобиль",
      explanationRu: "Машина. Мужской род: ein bil. Во множественном числе мужской род в нюнорске получает -ar / -ane: bilar, bilane (в букмоле — biler, bilene).",
      commonMistakeRu: "Букмольская форма «biler» вместо bilar.",
      examples: [{ no: "Vi har ein ny bil.", ru: "У нас новая машина." }, { no: "Dei har to bilar.", ru: "У них две машины." }],
      cards: [
        [["Vi har ei ny bil.", "bil — мужской род: ein bil.", "agreement"], ["Vi har ein ny bil.", null, null], ["Vi har ein nytt bil.", "С ein-словом: ny без -tt.", "agreement"], ["Vi har ein ny bilen.", "После ein — неопределённая форма.", "form"]],
        [["Dei har to biler.", "В нюнорске мн. ч. мужского рода: bilar.", "form"], ["Dei har to bilane.", "После числа — bilar.", "form"], ["Dei har to bilar.", null, null], ["To bilar dei har.", "V2: To bilar har dei.", "word_order"]],
        [["Bilen ikkje står i garasjen.", "ikkje после глагола: står ikkje.", "word_order"], ["Bil står ikkje i garasjen.", "Конкретная машина — bilen.", "form"], ["Bilen står ikkje i garasjen.", null, null], ["Bilen et ikkje i garasjen.", "Машина не ест.", "meaning"]]
      ] },
    { variant: "nynorsk", level: "A1", pos: "substantiv", lemma: "hus", gender: "n",
      forms: { "ubestemt entall": "eit hus", "bestemt entall": "huset", "ubestemt flertall": "hus", "bestemt flertall": "husa" },
      translationRu: "дом",
      explanationRu: "Дом. Средний род: eit hus. Определённая форма мн. ч. в нюнорске — husa (в букмоле husene).",
      commonMistakeRu: "Букмольское «husene» вместо husa.",
      examples: [{ no: "Huset er stort.", ru: "Дом большой." }, { no: "Dei bur i eit raudt hus.", ru: "Они живут в красном доме." }],
      cards: [
        [["Huset er stor.", "huset — средний род: stort.", "agreement"], ["Huset er stort.", null, null], ["Hus er stort.", "Конкретный дом — huset.", "form"], ["Huset stort er.", "Глагол на втором месте: Huset er stort.", "word_order"]],
        [["Dei bur i ein raud hus.", "hus — средний род: eit raudt hus.", "agreement"], ["Dei bur på eit raudt hus.", "В доме — i eit hus.", "preposition"], ["Dei bur i eit raudt huset.", "После eit — неопределённая форма: eit raudt hus.", "form"], ["Dei bur i eit raudt hus.", null, null]],
        [["Husa i byen er gamle.", null, null], ["Husene i byen er gamle.", "В нюнорске — husa.", "form"], ["Husa i byen er gammalt.", "Мн. ч.: gamle.", "agreement"], ["Husa i byen gamle er.", "Глагол на втором месте: … er gamle.", "word_order"]]
      ] },
    { variant: "nynorsk", level: "A1", pos: "verb", lemma: "snakke",
      forms: { infinitiv: "å snakke", presens: "snakkar", preteritum: "snakka", perfektum: "har snakka", imperativ: "snakk!" },
      translationRu: "говорить, разговаривать",
      explanationRu: "Говорить, разговаривать. Это a-глагол: snakkar — snakka — har snakka. snakke med nokon — с кем-то, snakke om noko — о чём-то. Передать слова — seie.",
      commonMistakeRu: "Букмольские окончания: «snakker, snakket». В нюнорске — snakkar, snakka.",
      examples: [{ no: "Eg snakkar norsk.", ru: "Я говорю по-норвежски." }, { no: "Vi har snakka om det.", ru: "Мы поговорили об этом." }],
      cards: [
        [["Eg snakker norsk.", "В нюнорске presens: snakkar.", "form"], ["Eg snakke norsk.", "В настоящем — snakkar.", "form"], ["Norsk eg snakkar.", "V2: Norsk snakkar eg.", "word_order"], ["Eg snakkar norsk.", null, null]],
        [["I går snakkar eg med sjefen.", "i går — прошедшее: snakka.", "form"], ["I går snakka eg med sjefen.", null, null], ["I går eg snakka med sjefen.", "V2: I går snakka eg.", "word_order"], ["I går snakka eg med kaffien.", "С кофе не разговаривают.", "meaning"]],
        [["Vi har snakket om det.", "Букмольская форма. В нюнорске: har snakka.", "form"], ["Vi har snakka på det.", "О чём-то — om.", "preposition"], ["Vi har snakka om det.", null, null], ["Vi snakka har om det.", "Порядок: Vi har snakka.", "word_order"]]
      ] },
    { variant: "nynorsk", level: "A1", pos: "verb", lemma: "bu",
      forms: { infinitiv: "å bu", presens: "bur", preteritum: "budde", perfektum: "har budd", imperativ: "bu!" },
      translationRu: "жить (где-то)",
      explanationRu: "Жить где-то (в букмоле — bo). Kvar bur du? — Где ты живёшь? С городами и странами — i.",
      commonMistakeRu: "Букмольское «bor» вместо bur.",
      examples: [{ no: "Eg bur i Bergen.", ru: "Я живу в Бергене." }, { no: "Kvar bur du?", ru: "Где ты живёшь?" }],
      cards: [
        [["Eg bor i Bergen.", "В нюнорске — bur.", "form"], ["Eg bur på Bergen.", "С городом — i.", "preposition"], ["Eg bur i Bergen.", null, null], ["I Bergen eg bur.", "V2: I Bergen bur eg.", "word_order"]],
        [["Kvar du bur?", "В вопросе: Kvar bur du?", "word_order"], ["Kven bur du?", "kven — «кто», а нужно kvar — «где».", "meaning"], ["Kvar budde du no?", "no (сейчас) — настоящее: bur.", "form"], ["Kvar bur du?", null, null]],
        [["Før bur vi i Oslo.", "før (раньше) — прошедшее: budde.", "form"], ["Før budde vi i Oslo.", null, null], ["Før budde vi på Oslo.", "С городом — i.", "preposition"], ["Før budde vi i ein kopp.", "В чашке жить нельзя.", "meaning"]]
      ] },

    /* ===================== STRILAMÅL A1 (verified:false) ===================== */
    { variant: "stril", level: "A1", pos: "verb", lemma: "fidna", verified: false, standardForm: "å finne (nynorsk)",
      forms: { infinitiv: "å fidna", presens: "finn", preteritum: "fann", perfektum: "har funne", imperativ: "finn!" },
      translationRu: "найти, находить",
      explanationRu: "Найти. В Нордхордланне на месте -nn- в инфинитиве часто звучит -dn-: å fidna (нюнорск: å finne). Инфинитив на -a. Произношение отличается от села к селу.",
      commonMistakeRu: "После модального глагола (kan, vil) нужен инфинитив: kan fidna, а не «kan finn».",
      examples: [{ no: "Eg kan ikkje fidna nøklane.", ru: "Не могу найти ключи." }, { no: "Har du funne boka?", ru: "Ты нашёл книгу?" }],
      cards: [
        [["Eg kan ikkje finn nøklane.", "После kan — инфинитив: fidna.", "form"], ["Eg kan ikkje fidna nøklane.", null, null], ["Eg kan fidna ikkje nøklane.", "ikkje стоит после kan: kan ikkje fidna.", "word_order"], ["Eg kan ikkje fidna på nøklane.", "Предлог не нужен.", "preposition"]],
        [["I går finn eg ein fin stein.", "i går — прошедшее: fann.", "form"], ["I går eg fann ein fin stein.", "V2: I går fann eg.", "word_order"], ["I går fann eg ein fin stein.", null, null], ["I går fann eg ei fin stein.", "stein — мужской род: ein stein.", "agreement"]],
        [["Har du fann boka?", "После har — funne.", "form"], ["Har du funne boka?", null, null], ["Du har funne boka har?", "В вопросе: Har du funne?", "word_order"], ["Har du funne boka i morgon?", "«Нашёл» не сочетается с «завтра».", "meaning"]]
      ] },
    { variant: "stril", level: "A1", pos: "verb", lemma: "kasta", verified: false, standardForm: "å kaste (nynorsk)",
      forms: { infinitiv: "å kasta", presens: "kastar", preteritum: "kasta", perfektum: "har kasta", imperativ: "kast!" },
      translationRu: "бросать; выбрасывать",
      explanationRu: "Бросать или выбрасывать. В стрильском инфинитив на -a: å kasta. Мусор вокруг Бергена часто называют boss: kasta bosset — выбросить мусор.",
      commonMistakeRu: "В настоящем времени нужно kastar, а не «kaste».",
      examples: [{ no: "Han kastar ballen.", ru: "Он бросает мяч." }, { no: "Me kasta bosset i går.", ru: "Мы вчера выбросили мусор." }],
      cards: [
        [["Han kastar ballen.", null, null], ["Han kaste ballen.", "В настоящем — kastar.", "form"], ["Ballen han kastar.", "V2: Ballen kastar han.", "word_order"], ["Han kastar huset.", "Дом бросить нельзя.", "meaning"]],
        [["Me kastar bosset i går.", "i går — прошедшее: kasta.", "form"], ["I går me kasta bosset.", "V2: I går kasta me bosset.", "word_order"], ["Me kasta bosset i går.", null, null], ["Me kasta bossen i går.", "boss — средний род: bosset.", "agreement"]],
        [["Ikkje kastar maten!", "Повелительное наклонение — kast.", "form"], ["Ikkje kast på maten!", "Предлог не нужен.", "preposition"], ["Ikkje kast maten i går!", "Просьба на будущее не сочетается с «вчера».", "meaning"], ["Ikkje kast maten!", null, null]]
      ] },
    { variant: "stril", level: "A1", pos: "substantiv", lemma: "jenta", gender: "f", verified: false, standardForm: "ei jente (nynorsk)",
      forms: { "ubestemt entall": "ei jenta", "bestemt entall": "jenta", "ubestemt flertall": "jenter", "bestemt flertall": "jentene" },
      translationRu: "девочка, девушка",
      explanationRu: "Девочка. Слабые существительные женского рода в стрильском часто оканчиваются на -a уже в неопределённой форме: ei jenta (нюнорск: ei jente). Определённая форма может звучать по-разному в разных сёлах. Три рода сохраняются.",
      commonMistakeRu: "Путают с бергенским городским говором, где женского рода нет. У стрилов — ei jenta, местоимение ho.",
      examples: [{ no: "Ho er ei snill jenta.", ru: "Она добрая девочка." }, { no: "Me har to jenter.", ru: "У нас две дочки." }],
      cards: [
        [["Ho er ein snill jenta.", "Женский род: ei jenta.", "agreement"], ["Han er ei snill jenta.", "О девочке — ho.", "meaning"], ["Ho er ei snill jenta.", null, null], ["Ho ei snill jenta er.", "Глагол на втором месте: Ho er ei snill jenta.", "word_order"]],
        [["Jenta les ei bok.", null, null], ["Jenta les ein bok.", "bok — женский род: ei bok.", "agreement"], ["Jenta ei bok les.", "Глагол на втором месте: Jenta les.", "word_order"], ["Jenta et ei bok.", "Книгу не едят — les.", "meaning"]],
        [["Me har to jentar.", "Мн. ч. женского рода: jenter.", "form"], ["Me har to jentene.", "После числа — неопределённая форма.", "form"], ["To jenter me har.", "V2: To jenter har me.", "word_order"], ["Me har to jenter.", null, null]]
      ] }
  ];

  var expressions = [
    /* ===== BOKMÅL A1 ===== */
    { variant: "bokmal", level: "A1", expression: "ha lyst til å", literalRu: "иметь желание к тому, чтобы", meaningRu: "хотеть (что-то сделать)", usageRu: "Самый частый способ сказать «хочу». Мягче, чем vil.", register: "neutral", tags: ["чувства"],
      examples: [{ no: "Jeg har lyst til å reise til Norge.", ru: "Я хочу поехать в Норвегию." }, { no: "Har du lyst til å bli med?", ru: "Хочешь пойти с нами?" }],
      commonMistakeRu: "Пропускают til: «jeg har lyst å …». Правильно: har lyst til å.",
      gaps: [
        { sentence: "Jeg ____ gå på kino i kveld.", accepted: ["har lyst til å"], hintRu: "Я хочу пойти в кино." },
        { sentence: "Har du ____ bli med på tur?", accepted: ["lyst til å"], hintRu: "Хочешь пойти с нами в поход?" },
        { sentence: "Vi ____ lære norsk.", accepted: ["har lyst til å"], hintRu: "Мы хотим выучить норвежский." }
      ] },
    { variant: "bokmal", level: "A1", expression: "det går bra", literalRu: "это идёт хорошо", meaningRu: "всё хорошо; ничего страшного", usageRu: "Ответ на «Как дела?» и на извинение. В прошедшем — det gikk bra.", register: "neutral", tags: ["вежливость"],
      examples: [{ no: "Hvordan går det? – Det går bra, takk.", ru: "Как дела? — Хорошо, спасибо." }, { no: "Beklager! – Det går bra.", ru: "Извини! — Ничего страшного." }],
      gaps: [
        { sentence: "Hvordan går det? – Takk, ____!", accepted: ["det går bra", "går bra", "det går fint"], hintRu: "Как дела? — Спасибо, хорошо!" },
        { sentence: "Jeg er litt sen. – ____, vi har god tid.", accepted: ["det går bra", "det går fint"], hintRu: "Ничего страшного, у нас есть время." },
        { sentence: "Hvordan gikk eksamen? – ____, takk!", accepted: ["det gikk bra", "gikk bra", "det gikk fint"], hintRu: "Как прошёл экзамен? — Хорошо!" }
      ] },
    { variant: "bokmal", level: "A1", expression: "takk for sist", literalRu: "спасибо за прошлый раз", meaningRu: "спасибо за прошлую встречу", usageRu: "Говорят при новой встрече с человеком, с которым недавно проводили время. Очень норвежская формула вежливости.", register: "neutral", tags: ["вежливость"],
      examples: [{ no: "Hei! Takk for sist!", ru: "Привет! Спасибо за прошлую встречу!" }, { no: "Takk for sist, det var veldig hyggelig.", ru: "Спасибо за прошлый раз, было очень приятно." }],
      commonMistakeRu: "Говорят «takk for siste gang». Правильно: takk for sist.",
      gaps: [
        { sentence: "Hei, Ola! ____! Det var en hyggelig kveld.", accepted: ["takk for sist"] },
        { sentence: "____! Det var så koselig hos dere i lørdags.", accepted: ["takk for sist"] },
        { sentence: "Hei igjen, og ____!", accepted: ["takk for sist"], hintRu: "Вы встретились снова после вечеринки." }
      ] },
    { variant: "bokmal", level: "A1", expression: "glede seg til", literalRu: "радовать себя к", meaningRu: "с нетерпением ждать, предвкушать", usageRu: "Радоваться тому, что будет. Возвратное местоимение меняется: jeg gleder meg, vi gleder oss, de gleder seg.", register: "neutral", tags: ["чувства", "время"],
      examples: [{ no: "Jeg gleder meg til sommeren.", ru: "Жду не дождусь лета." }, { no: "Vi gleder oss til å se dere!", ru: "Очень ждём встречи с вами!" }],
      commonMistakeRu: "Забывают местоимение: «jeg gleder til». Правильно: jeg gleder meg til.",
      gaps: [
        { sentence: "Jeg ____ ferien!", accepted: ["gleder meg til"], hintRu: "Жду не дождусь отпуска!" },
        { sentence: "Vi ____ å se dere!", accepted: ["gleder oss til"], hintRu: "Мы ждём встречи с вами!" },
        { sentence: "Barna ____ julaften.", accepted: ["gleder seg til"], hintRu: "Дети ждут Рождества." }
      ] },
    { variant: "bokmal", level: "A1", expression: "ha det bra", literalRu: "имей это хорошо", meaningRu: "пока, всего хорошего", usageRu: "Прощание. Короче и разговорнее — ha det!", register: "neutral", tags: ["вежливость"],
      examples: [{ no: "Ha det bra! Vi ses.", ru: "Пока! Увидимся." }, { no: "Ha det, og god tur!", ru: "Пока, хорошей поездки!" }],
      gaps: [
        { sentence: "Vi ses i morgen. ____!", accepted: ["ha det bra", "ha det"] },
        { sentence: "Jeg må gå nå. ____!", accepted: ["ha det bra", "ha det"] },
        { sentence: "____, og god tur hjem!", accepted: ["ha det bra", "ha det"] }
      ] },
    { variant: "bokmal", level: "A1", expression: "kos deg", literalRu: "уюти себя", meaningRu: "хорошо тебе провести время", usageRu: "Пожелание тому, кто идёт отдыхать или развлекаться. Многим — kos dere.", register: "colloquial", tags: ["вежливость", "чувства"],
      examples: [{ no: "Skal du på hytta? Kos deg!", ru: "Едешь на дачу? Хорошо отдохнуть!" }, { no: "Kos dere i kveld!", ru: "Хорошего вам вечера!" }],
      gaps: [
        { sentence: "Skal du på konsert i kveld? ____!", accepted: ["kos deg"] },
        { sentence: "Dere skal på hytta? ____!", accepted: ["kos dere"], hintRu: "Обращаешься к нескольким людям." },
        { sentence: "Jeg skal spise middag med venner. – Så hyggelig, ____!", accepted: ["kos deg"] }
      ] },
    { variant: "bokmal", level: "A1", expression: "ikke noe problem", literalRu: "не какая-то проблема", meaningRu: "без проблем, не за что", usageRu: "Согласие помочь или ответ на извинение и благодарность.", register: "colloquial", tags: ["вежливость"],
      examples: [{ no: "Kan du hjelpe meg? – Ikke noe problem!", ru: "Поможешь? — Без проблем!" }, { no: "Takk for hjelpen! – Ikke noe problem.", ru: "Спасибо за помощь! — Не за что." }],
      gaps: [
        { sentence: "Kan du hjelpe meg? – Ja, ____!", accepted: ["ikke noe problem"] },
        { sentence: "Beklager at jeg er sen. – ____.", accepted: ["ikke noe problem"] },
        { sentence: "Kan jeg betale med kort? – ____, selvfølgelig.", accepted: ["ikke noe problem"] }
      ] },
    { variant: "bokmal", level: "A1", expression: "vi snakkes", literalRu: "мы поговоримся", meaningRu: "созвонимся, ещё поговорим", usageRu: "Дружеское прощание с теми, с кем скоро снова будешь общаться.", register: "colloquial", tags: ["вежливость"],
      examples: [{ no: "Ha det, vi snakkes!", ru: "Пока, созвонимся!" }, { no: "Vi snakkes i morgen.", ru: "Поговорим завтра." }],
      gaps: [
        { sentence: "Jeg må løpe nå. ____!", accepted: ["vi snakkes"] },
        { sentence: "Takk for praten. ____ i morgen!", accepted: ["vi snakkes"] },
        { sentence: "Ha det, ____!", accepted: ["vi snakkes"] }
      ] },
    /* ===== BOKMÅL A2 ===== */
    { variant: "bokmal", level: "A2", expression: "det spiller ingen rolle", literalRu: "это не играет никакой роли", meaningRu: "неважно, всё равно", usageRu: "Когда тебе всё равно, какой вариант выбрать.", register: "neutral", tags: ["мнение"],
      examples: [{ no: "Te eller kaffe? – Det spiller ingen rolle.", ru: "Чай или кофе? — Неважно." }, { no: "Det spiller ingen rolle for meg.", ru: "Мне всё равно." }],
      gaps: [
        { sentence: "Vil du ha te eller kaffe? – ____, begge er fint.", accepted: ["det spiller ingen rolle"] },
        { sentence: "____ om du kommer litt sent.", accepted: ["det spiller ingen rolle"], hintRu: "Неважно, если опоздаешь." },
        { sentence: "Vi kan ta buss eller tog, ____ for meg.", accepted: ["det spiller ingen rolle"] }
      ] },
    { variant: "bokmal", level: "A2", expression: "være glad i", literalRu: "быть радым в", meaningRu: "любить (человека, занятие, место)", usageRu: "Тёплое «люблю» — к близким, к занятиям, к месту. Jeg elsker deg — сильнее и романтичнее.", register: "neutral", tags: ["чувства"],
      examples: [{ no: "Jeg er glad i deg.", ru: "Я тебя люблю." }, { no: "Hun er glad i å lage mat.", ru: "Она любит готовить." }],
      commonMistakeRu: "Путают с glad for (рад чему-то) и говорят «glad på». «Люблю» — только glad i.",
      gaps: [
        { sentence: "Jeg ____ deg.", accepted: ["er glad i"], hintRu: "Я тебя люблю." },
        { sentence: "Hun ____ å lage mat.", accepted: ["er glad i"], hintRu: "Она любит готовить." },
        { sentence: "Vi har alltid ____ fjellet.", accepted: ["vært glad i"], hintRu: "Мы всегда любили горы." }
      ] },
    { variant: "bokmal", level: "A2", expression: "ta det med ro", literalRu: "взять это со спокойствием", meaningRu: "не торопиться, расслабиться; не волнуйся", usageRu: "Совет успокоиться или описание спокойного отдыха.", register: "colloquial", tags: ["чувства", "время"],
      examples: [{ no: "Ta det med ro, vi rekker det.", ru: "Не спеши, мы успеем." }, { no: "I ferien tar jeg det med ro.", ru: "В отпуске я отдыхаю." }],
      gaps: [
        { sentence: "Du trenger ikke å stresse, ____!", accepted: ["ta det med ro"] },
        { sentence: "I helgen skal jeg bare ____.", accepted: ["ta det med ro"], hintRu: "В выходные буду просто отдыхать." },
        { sentence: "Han ____ etter operasjonen.", accepted: ["tok det med ro"], hintRu: "После операции он отдыхал." }
      ] },
    { variant: "bokmal", level: "A2", expression: "ha det travelt", literalRu: "иметь это занято", meaningRu: "быть очень занятым, торопиться", usageRu: "Когда много дел и нет времени.", register: "neutral", tags: ["работа", "время"],
      examples: [{ no: "Jeg har det travelt i dag.", ru: "Сегодня я очень занят." }, { no: "Vi hadde det travelt på jobben.", ru: "На работе была запарка." }],
      commonMistakeRu: "Говорят «jeg er travel» — грамматически можно, но естественнее: jeg har det travelt.",
      gaps: [
        { sentence: "Beklager, jeg ____ i dag.", accepted: ["har det travelt"] },
        { sentence: "Vi ____ på jobben i forrige uke.", accepted: ["hadde det travelt"] },
        { sentence: "Har du ____ nå?", accepted: ["det travelt"], hintRu: "Ты сейчас занят?" }
      ] },
    /* ===== NYNORSK A1 ===== */
    { variant: "nynorsk", level: "A1", expression: "ha lyst til å", literalRu: "иметь желание к тому, чтобы", meaningRu: "хотеть (что-то сделать)", usageRu: "Самый частый способ сказать «хочу».", register: "neutral", tags: ["чувства"],
      examples: [{ no: "Eg har lyst til å reise til Noreg.", ru: "Я хочу поехать в Норвегию." }, { no: "Har du lyst til å bli med?", ru: "Хочешь пойти с нами?" }],
      commonMistakeRu: "Пропускают til: «eg har lyst å …».",
      gaps: [
        { sentence: "Eg ____ gå på kino i kveld.", accepted: ["har lyst til å"], hintRu: "Я хочу пойти в кино." },
        { sentence: "Har du ____ bli med på tur?", accepted: ["lyst til å"] },
        { sentence: "Vi ____ lære norsk.", accepted: ["har lyst til å"] }
      ] },
    { variant: "nynorsk", level: "A1", expression: "det går bra", literalRu: "это идёт хорошо", meaningRu: "всё хорошо; ничего страшного", usageRu: "Ответ на «Korleis går det?» и на извинение. Прошедшее — det gjekk bra.", register: "neutral", tags: ["вежливость"],
      examples: [{ no: "Korleis går det? – Det går bra, takk.", ru: "Как дела? — Хорошо, спасибо." }, { no: "Orsak! – Det går bra.", ru: "Извини! — Ничего." }],
      gaps: [
        { sentence: "Korleis går det? – Takk, ____!", accepted: ["det går bra", "går bra", "det går fint"] },
        { sentence: "Eg er litt sein. – ____, vi har god tid.", accepted: ["det går bra", "det går fint"] },
        { sentence: "Korleis gjekk eksamen? – ____, takk!", accepted: ["det gjekk bra", "gjekk bra", "det gjekk fint"] }
      ] },
    { variant: "nynorsk", level: "A1", expression: "ha det bra", literalRu: "имей это хорошо", meaningRu: "пока, всего хорошего", usageRu: "Прощание. Коротко — ha det!", register: "neutral", tags: ["вежливость"],
      examples: [{ no: "Ha det bra! Vi sest.", ru: "Пока! Увидимся." }, { no: "Ha det, og god tur heim!", ru: "Пока, хорошей дороги домой!" }],
      gaps: [
        { sentence: "Vi sest i morgon. ____!", accepted: ["ha det bra", "ha det"] },
        { sentence: "Eg må gå no. ____!", accepted: ["ha det bra", "ha det"] },
        { sentence: "____, og god tur heim!", accepted: ["ha det bra", "ha det"] }
      ] },
    { variant: "nynorsk", level: "A1", expression: "ikkje noko problem", literalRu: "не какая-то проблема", meaningRu: "без проблем, не за что", usageRu: "Согласие помочь или ответ на извинение.", register: "colloquial", tags: ["вежливость"],
      examples: [{ no: "Kan du hjelpe meg? – Ikkje noko problem!", ru: "Поможешь? — Без проблем!" }, { no: "Takk! – Ikkje noko problem.", ru: "Спасибо! — Не за что." }],
      gaps: [
        { sentence: "Kan du hjelpe meg? – Ja, ____!", accepted: ["ikkje noko problem"] },
        { sentence: "Orsak at eg er sein. – ____.", accepted: ["ikkje noko problem"] },
        { sentence: "Kan eg betale med kort? – ____, sjølvsagt.", accepted: ["ikkje noko problem"] }
      ] },
    /* ===== STRILAMÅL A1 (verified:false) ===== */
    { variant: "stril", level: "A1", verified: false, expression: "ha lyst til å", literalRu: "иметь желание к тому, чтобы", meaningRu: "хотеть (что-то сделать)", usageRu: "Как в нюнорске, но инфинитив после него на -a: å fara, å læra.", register: "neutral", tags: ["чувства"],
      examples: [{ no: "Eg har lyst til å fara på tur.", ru: "Хочу пойти в поход." }, { no: "Har du lyst til å bli med på fisketur?", ru: "Хочешь с нами на рыбалку?" }],
      gaps: [
        { sentence: "Eg ____ fara på tur i helga.", accepted: ["har lyst til å"] },
        { sentence: "Har du ____ bli med på fisketur?", accepted: ["lyst til å"] },
        { sentence: "Me ____ læra norsk.", accepted: ["har lyst til å"], hintRu: "me — «мы» в стрильском." }
      ] },
    { variant: "stril", level: "A1", verified: false, expression: "det går bra", literalRu: "это идёт хорошо", meaningRu: "всё хорошо; ничего страшного", usageRu: "Ответ на вопрос о делах и на извинение. Прошедшее — det gjekk bra.", register: "neutral", tags: ["вежливость"],
      examples: [{ no: "Korleis går det? – Det går bra.", ru: "Как дела? — Хорошо." }, { no: "Det gjekk bra på fisketuren.", ru: "Рыбалка удалась." }],
      gaps: [
        { sentence: "Korleis går det? – Takk, ____!", accepted: ["det går bra", "går bra"] },
        { sentence: "Eg er litt sein. – ____, me har god tid.", accepted: ["det går bra"] },
        { sentence: "Korleis gjekk fisketuren? – ____!", accepted: ["det gjekk bra", "gjekk bra"] }
      ] },
    { variant: "stril", level: "A1", verified: false, expression: "ha det bra", literalRu: "имей это хорошо", meaningRu: "пока, всего хорошего", usageRu: "Прощание; как в нюнорске.", register: "neutral", tags: ["вежливость"],
      examples: [{ no: "Ha det bra! Me sest.", ru: "Пока! Увидимся." }, { no: "Ha det, og god tur heim!", ru: "Пока, хорошей дороги!" }],
      gaps: [
        { sentence: "Me sest i morgon. ____!", accepted: ["ha det bra", "ha det"] },
        { sentence: "Eg må fara no. ____!", accepted: ["ha det bra", "ha det"] },
        { sentence: "____, og god tur heim!", accepted: ["ha det bra", "ha det"] }
      ] }
  ];

  /* 30 тем диалогов. vocab — базовая лексика (Bokmål, A1–A2); для других вариантов и уровней лексику подбирает ИИ. */
  var T = function (id, icon, ru, no, scenarioRu, aiRoleRu, goalRu, vocab) {
    return { id: id, icon: icon, titleRu: ru, titleNo: no, scenarioRu: scenarioRu, aiRoleRu: aiRoleRu, goalRu: goalRu,
      vocab: vocab.map(function (p) { var s = p.split(" — "); return { no: s[0], ru: s[1] }; }) };
  };
  var topics = [
    T("intro", "👋", "Знакомство", "Å bli kjent", "Ты на вечеринке у коллеги и знакомишься с новым человеком.", "Норвежец Lars, 35 лет, работает инженером.", "Представиться, сказать, откуда ты и чем занимаешься, задать 2 вопроса.", ["Hva heter du? — Как тебя зовут?", "Jeg kommer fra … — Я из …", "Hva jobber du med? — Кем ты работаешь?", "Hyggelig å hilse på deg — Приятно познакомиться", "Hvor lenge har du bodd her? — Давно ты здесь живёшь?", "Jeg lærer norsk — Я учу норвежский"]),
    T("cafe", "☕", "В кафе", "På kafé", "Ты заходишь в кафе и заказываешь кофе с выпечкой.", "Бариста в кафе.", "Заказать напиток и еду, спросить цену, расплатиться.", ["Jeg vil gjerne ha … — Я бы хотел …", "en kopp kaffe — чашка кофе", "Hva koster det? — Сколько стоит?", "Kan jeg betale med kort? — Можно картой?", "for å ta med — с собой", "Takk for meg — Спасибо (уходя)"]),
    T("grocery", "🛒", "В продуктовом магазине", "I matbutikken", "Ты в супермаркете и не можешь найти нужные продукты.", "Сотрудник магазина.", "Спросить, где продукты, уточнить цену и наличие.", ["Hvor finner jeg …? — Где найти …?", "melk, brød, egg — молоко, хлеб, яйца", "Har dere …? — У вас есть …?", "på tilbud — по акции", "en pose — пакет", "kassa — касса"]),
    T("doctor", "🩺", "У врача", "Hos legen", "Ты пришёл к врачу, потому что плохо себя чувствуешь.", "Врач общей практики (fastlege).", "Описать симптомы, ответить на вопросы, понять рекомендации.", ["Jeg har vondt i … — У меня болит …", "feber — температура", "Hvor lenge har du hatt det? — Как долго это у тебя?", "resept — рецепт", "sykemelding — больничный", "Jeg føler meg dårlig — Мне плохо"]),
    T("pharmacy", "💊", "В аптеке", "På apoteket", "Тебе нужно лекарство от простуды.", "Фармацевт.", "Объяснить проблему, выбрать лекарство, спросить, как принимать.", ["Jeg er forkjølet — Я простудился", "noe mot hodepine — что-нибудь от головной боли", "Hvor mange ganger om dagen? — Сколько раз в день?", "tabletter — таблетки", "uten resept — без рецепта", "bivirkninger — побочные эффекты"]),
    T("directions", "🧭", "Спросить дорогу", "Å spørre om veien", "Ты в незнакомом районе и ищешь вокзал.", "Прохожий на улице.", "Спросить дорогу, переспросить, поблагодарить.", ["Unnskyld, hvor er …? — Извините, где …?", "rett fram — прямо", "til venstre / til høyre — налево / направо", "Er det langt? — Это далеко?", "ved siden av — рядом с", "Tusen takk! — Большое спасибо!"]),
    T("transport", "🚌", "Общественный транспорт", "Kollektivtransport", "Ты покупаешь билет и уточняешь, какой автобус тебе нужен.", "Водитель автобуса.", "Купить билет, спросить маршрут и где выходить.", ["en billett — билет", "Går denne bussen til …? — Этот автобус идёт до …?", "holdeplass — остановка", "Når går neste buss? — Когда следующий автобус?", "å bytte — пересаживаться", "Hvor skal jeg gå av? — Где мне выйти?"]),
    T("weather", "🌦", "Погода", "Været", "Ты болтаешь с соседом о погоде на выходные.", "Сосед по дому.", "Обсудить погоду сегодня и прогноз, сказать, что тебе нравится.", ["Det regner — Идёт дождь", "Det er kaldt / varmt — Холодно / тепло", "værmelding — прогноз погоды", "sol, vind, snø — солнце, ветер, снег", "Hva blir været i helgen? — Какая погода на выходных?", "Typisk norsk vær! — Типичная норвежская погода!"]),
    T("family", "👨‍👩‍👧", "Семья", "Familie", "Новый знакомый расспрашивает о твоей семье.", "Дружелюбная коллега Ingrid.", "Рассказать о семье, ответить на вопросы, спросить о её семье.", ["Har du søsken? — У тебя есть братья и сёстры?", "foreldre — родители", "en bror / en søster — брат / сестра", "Jeg er gift / singel — Я женат / не женат", "barn — дети", "Vi er fem i familien — Нас в семье пятеро"]),
    T("work", "💼", "Работа", "Jobb", "Знакомый спрашивает о твоей работе.", "Знакомый на празднике.", "Рассказать, где и кем работаешь, что тебе нравится в работе.", ["Jeg jobber som … — Я работаю …", "kollega — коллега", "Jeg liker jobben min — Мне нравится моя работа", "heltid / deltid — полная / частичная занятость", "sjef — начальник", "arbeidsdag — рабочий день"]),
    T("study", "📚", "Учёба", "Studier", "Ты разговариваешь с одногруппником на курсе норвежского.", "Студент курса Ahmed.", "Обсудить курс, домашнее задание и трудности в норвежском.", ["norskkurs — курс норвежского", "lekser — домашнее задание", "Det er vanskelig å … — Трудно …", "uttale — произношение", "Når er prøven? — Когда контрольная?", "Skal vi øve sammen? — Позанимаемся вместе?"]),
    T("hobby", "🎨", "Хобби", "Hobbyer", "Ты рассказываешь новой знакомой, чем занимаешься в свободное время.", "Новая знакомая Mari.", "Рассказать о хобби, спросить о её увлечениях.", ["Hva liker du å gjøre på fritiden? — Что ты любишь делать в свободное время?", "Jeg er glad i … — Я люблю …", "å strikke — вязать", "å trene — тренироваться", "Hvor ofte …? — Как часто …?", "Det høres gøy ut! — Звучит весело!"]),
    T("weekend", "🗓", "Планы на выходные", "Helgeplaner", "Друг звонит обсудить планы на выходные.", "Друг Jonas.", "Обсудить планы, предложить что-то сделать вместе, договориться о времени.", ["Hva skal du gjøre i helgen? — Что будешь делать на выходных?", "Skal vi …? — Давай …?", "Har du tid på lørdag? — Ты свободен в субботу?", "Det passer bra — Мне подходит", "på hytta — на даче", "Vi sees! — Увидимся!"]),
    T("renting", "🏠", "Съём квартиры", "Å leie leilighet", "Ты смотришь квартиру, которую хочешь снять.", "Владелец квартиры (utleier).", "Узнать цену, условия, что входит в аренду, договориться о въезде.", ["husleie — арендная плата", "depositum — залог", "Er strøm inkludert? — Электричество включено?", "kontrakt — договор", "Når kan jeg flytte inn? — Когда можно въехать?", "møblert — с мебелью"]),
    T("landlord", "🔧", "Звонок арендодателю (поломка)", "Å ringe utleier", "У тебя в квартире сломалась стиральная машина.", "Арендодатель по телефону.", "Объяснить поломку, договориться о времени ремонта.", ["Det er noe galt med … — Что-то не так с …", "vaskemaskinen virker ikke — стиральная машина не работает", "Det lekker — Протекает", "Kan noen komme og se på det? — Может кто-нибудь прийти посмотреть?", "rørlegger — сантехник", "Når passer det? — Когда удобно?"]),
    T("bank", "🏦", "В банке", "I banken", "Ты открываешь счёт в банке.", "Консультант банка.", "Объяснить, что нужно, ответить на вопросы, узнать о банковской карте.", ["Jeg vil åpne en konto — Я хочу открыть счёт", "bankkort — банковская карта", "legitimasjon — удостоверение личности", "personnummer — личный номер", "nettbank — интернет-банк", "Hvor lang tid tar det? — Сколько это займёт?"]),
    T("clothes", "👕", "Покупка одежды", "Å kjøpe klær", "Ты покупаешь куртку в магазине одежды.", "Продавец в магазине.", "Спросить размер, цвет, примерить, решить, покупать ли.", ["Har dere denne i størrelse …? — У вас есть это в размере …?", "prøverom — примерочная", "Den er for stor / liten — Она слишком большая / маленькая", "Kan jeg prøve den? — Можно примерить?", "på salg — со скидкой", "Jeg tar den — Я беру"]),
    T("restaurant", "🍽", "Ресторан (бронь и заказ)", "På restaurant", "Ты звонишь забронировать столик, а потом заказываешь ужин.", "Официант ресторана.", "Забронировать стол, заказать еду, спросить о блюдах, попросить счёт.", ["Jeg vil gjerne bestille bord — Я бы хотел забронировать стол", "til to personer — на двоих", "meny — меню", "Hva anbefaler du? — Что посоветуете?", "Kan vi få regningen? — Можно счёт?", "allergi — аллергия"]),
    T("travel", "✈️", "Отпуск и путешествия", "Ferie og reiser", "Коллега спрашивает, где ты был в отпуске.", "Коллега Silje.", "Рассказать о поездке в прошедшем времени, что понравилось.", ["Hvor var du på ferie? — Где ты был в отпуске?", "Vi reiste til … — Мы ездили в …", "Det var fantastisk — Было потрясающе", "hotell — гостиница", "Vi badet — Мы купались", "Neste år skal vi … — В следующем году мы …"]),
    T("interview", "🤝", "Собеседование", "Jobbintervju", "У тебя собеседование на работу в норвежской компании.", "Руководитель отдела.", "Рассказать о себе, опыте, сильных сторонах, задать вопрос о работе.", ["Fortell litt om deg selv — Расскажи немного о себе", "erfaring — опыт", "Jeg er god på … — Я хорошо умею …", "Hvorfor søker du denne stillingen? — Почему вы претендуете на эту должность?", "arbeidstid — рабочее время", "Når kan du begynne? — Когда можете начать?"]),
    T("coffee-break", "🍪", "Коллега на перерыве", "Lunsjpause", "Обеденный перерыв, ты сидишь за столом с коллегой.", "Коллега Per.", "Поддержать лёгкий разговор: выходные, еда, новости на работе.", ["Hvordan var helgen? — Как выходные?", "matpakke — ланч с собой", "Har du hørt at …? — Ты слышал, что …?", "Så travelt i dag! — Сегодня такая запарка!", "Skal vi ta en kaffe? — Выпьем кофе?", "Snart fredag! — Скоро пятница!"]),
    T("neighbors", "🏘", "Соседи", "Naboer", "Ты встречаешь соседа на лестнице.", "Пожилая соседка Berit.", "Познакомиться, договориться о вопросе (шум, посылка, уборка подъезда).", ["Hei, jeg er den nye naboen — Здравствуйте, я новый сосед", "dugnad — общая уборка", "Kan du ta imot en pakke for meg? — Можете принять для меня посылку?", "Beklager bråket — Извините за шум", "trappeoppgang — подъезд", "Bare si fra! — Просто скажите!"]),
    T("sport", "⚽", "Спорт и тренировки", "Sport og trening", "Ты записываешься в спортзал и говоришь с тренером.", "Тренер в спортзале.", "Рассказать о целях, спросить о расписании и цене.", ["treningssenter — спортзал", "Jeg vil komme i form — Я хочу прийти в форму", "medlemskap — абонемент", "timeplan — расписание", "Hvor ofte trener du? — Как часто ты тренируешься?", "å løpe / å svømme — бегать / плавать"]),
    T("holidays", "🎄", "Праздники и традиции", "Høytider og tradisjoner", "Норвежский друг рассказывает про jul и 17. mai и спрашивает про твои праздники.", "Друг Eirik.", "Расспросить о норвежских традициях и рассказать о своих.", ["julaften — сочельник", "17. mai — День конституции", "bunad — народный костюм", "Hva gjør dere på jul? — Что вы делаете на Рождество?", "Hos oss feirer vi … — У нас празднуют …", "God jul! — Счастливого Рождества!"]),
    T("cooking", "🍳", "Еда и готовка", "Mat og matlaging", "Ты с другом решаешь, что приготовить на ужин.", "Друг Anna.", "Обсудить блюдо, нужные продукты и кто что делает.", ["Hva skal vi lage? — Что приготовим?", "oppskrift — рецепт", "å steke / å koke — жарить / варить", "Vi trenger … — Нам нужно …", "Det smaker godt! — Вкусно!", "middag — ужин"]),
    T("nature", "🥾", "Природа и походы", "Tur i naturen", "Ты с другом планируешь поход в горы (tur).", "Друг Kristian, любит походы.", "Обсудить маршрут, снаряжение, погоду и время выхода.", ["å gå på tur — пойти в поход", "fjellet — горы", "sekk — рюкзак", "Husk varme klær! — Не забудь тёплую одежду!", "matpakke og termos — бутерброды и термос", "Hvor lang er turen? — Какой длины маршрут?"]),
    T("post", "📦", "Почта и посылки", "Post og pakker", "Ты пришёл забрать посылку и отправить письмо.", "Сотрудник пункта выдачи.", "Забрать посылку, отправить письмо, узнать цену и срок.", ["Jeg skal hente en pakke — Я пришёл забрать посылку", "hentekode — код получения", "Jeg vil sende et brev — Я хочу отправить письмо", "frimerke — марка", "Hvor lang tid tar det? — Сколько идёт?", "til utlandet — за границу"]),
    T("hairdresser", "💇", "Парикмахер", "Hos frisøren", "Ты пришёл подстричься.", "Парикмахер.", "Объяснить, как хочешь подстричься, ответить на вопросы, договориться о цене.", ["Jeg vil klippe meg — Я хочу подстричься", "kortere — короче", "Bare litt i tuppene — Только кончики", "lugg — чёлка", "Hva koster en klipp? — Сколько стоит стрижка?", "Det ble fint! — Получилось красиво!"]),
    T("car-service", "🚗", "Ремонт машины / сервис", "På verkstedet", "Твоя машина странно шумит, ты приехал в автосервис.", "Механик.", "Описать проблему, узнать, сколько займёт ремонт и сколько стоит.", ["Bilen lager en rar lyd — Машина издаёт странный звук", "bremsene — тормоза", "EU-kontroll — техосмотр", "Hvor lenge tar det? — Сколько это займёт?", "Kan dere ringe meg? — Можете мне позвонить?", "vinterdekk — зимняя резина"]),
    T("invitation", "🎉", "Приглашение в гости", "Invitasjon", "Ты приглашаешь коллегу к себе на ужин.", "Коллега Hanne.", "Пригласить, договориться о дне и времени, спросить про предпочтения в еде.", ["Vil du komme på middag? — Придёшь на ужин?", "Passer det på fredag? — В пятницу удобно?", "Skal jeg ta med noe? — Мне что-нибудь принести?", "Er det noe du ikke spiser? — Есть что-то, чего ты не ешь?", "Velkommen! — Добро пожаловать!", "Takk for maten! — Спасибо за еду!"])
  ];

  root.NT_CONTENT = { words: words, expressions: expressions, topics: topics };
})(typeof window !== "undefined" ? window : globalThis);

/* Norsk Trener — слова учебника «På vei», главы 1–3, в общей базе (SPEC-5 §4.1, §5.2).
 * Записи нужны и для раздела книги, и для обычных тренировок (Ord, Verb, Ting, Uttrykk). Только букмол.
 * Все предложения — свои, только presens (прогрессия глав 1–3). Формы — по норме умеренного букмола. */
(function (root) {
  var C1 = root.NT_CONTENT, C3 = root.NT_CONTENT3;
  var V = "bokmal";
  /* ---------- Ord: WordEntry ---------- */
  var FORM_KEYS = { substantiv: ["ubestemt entall", "bestemt entall", "ubestemt flertall", "bestemt flertall"], adjektiv: ["hankjønn/hunkjønn", "intetkjønn", "flertall/bestemt"] };
  function forms(pos, spec) {
    if (typeof spec !== "string") return spec;
    var p = spec.split("|"), out = {};
    (FORM_KEYS[pos] || ["form"]).forEach(function (k, i) { if (p[i] && p[i] !== "-") out[k] = p[i].split("/").join(" / "); });
    return out;
  }
  /* B(уровень, часть речи, лемма, род, формы, перевод, объяснение, типичная ошибка, [пример, перевод], 3 карточки: [верное, [неверное, почему, тип] ×3]) */
  function B(level, pos, lemma, gender, f, ru, expl, mistake, ex, cards) {
    return { variant: V, level: level, pos: pos, lemma: lemma, gender: gender || undefined, forms: forms(pos, f), translationRu: ru, explanationRu: expl,
      commonMistakeRu: mistake || undefined, examples: [{ no: ex[0], ru: ex[1] }], source: "På vei · Bokmålsordboka",
      cards: cards.map(function (c) { return [[c[0], null, null]].concat(c.slice(1)); }) };
  }
  var A = "adjektiv", S = "substantiv", D = "adverb";
  var words = [
    /* ===== Kapittel 1 ===== */
    B("A1", S, "land", "n", "et land|landet|land|landene/landa", "страна",
      "Страна. Средний род: et land, landet. Во мн. ч. без окончания: mange land. Ещё значит «суша, сельская местность»: på landet — за городом.",
      "«mange lander» — правильно mange land.", ["Norge er et land i Nord-Europa.", "Норвегия — страна на севере Европы."], [
      ["Hvilket land kommer du fra?", ["Hvilken land kommer du fra?", "land — средний род: hvilket land.", "agreement"], ["Hvilket landet kommer du fra?", "После hvilket — неопределённая форма: land.", "form"], ["Hvilket land du kommer fra?", "В вопросе глагол сразу после вопросительной группы.", "word_order"]],
      ["Hun snakker med folk fra mange land.", ["Hun snakker med folk fra mange lander.", "Во мн. ч. land не меняется.", "form"], ["Hun snakker med folk fra mange landene.", "После mange — неопределённая форма.", "form"], ["Hun snakker med folk av mange land.", "Откуда — fra.", "preposition"]],
      ["Landet er stort og vakkert.", ["Landet er stor og vakkert.", "Прилагательное согласуется: landet er stort.", "agreement"], ["Land er stort og vakkert.", "Конкретная страна — landet.", "form"], ["Landet stort er og vakkert.", "Глагол на втором месте: Landet er …", "word_order"]]]),
    B("A1", S, "språk", "n", "et språk|språket|språk|språkene/språka", "язык",
      "Язык как способ общения. Средний род, во мн. ч. без окончания: to språk. Язык во рту — en tunge.",
      "«en språk», «språker» — правильно et språk, språk.", ["Hvor mange språk snakker du?", "На скольких языках ты говоришь?"], [
      ["Jeg snakker tre språk.", ["Jeg snakker tre språker.", "Мн. ч. без окончания: tre språk.", "form"], ["Jeg snakker tre språkene.", "После числа — неопределённая форма.", "form"], ["Jeg tre språk snakker.", "Глагол на втором месте: Jeg snakker …", "word_order"]],
      ["Norsk er et vanskelig språk.", ["Norsk er en vanskelig språk.", "språk — средний род: et språk.", "agreement"], ["Norsk er et vanskelig språket.", "После et — неопределённая форма.", "form"], ["Norsk er et vanskelig tunge.", "tunge — язык во рту; язык общения — språk.", "word_choice"]],
      ["Språket er ganske likt svensk.", ["Språk er ganske likt svensk.", "Конкретный язык — språket.", "form"], ["Språket er ganske lik svensk.", "Прилагательное в среднем роде: likt.", "agreement"], ["Språket ganske er likt svensk.", "Глагол на втором месте.", "word_order"]]]),
    B("A2", A, "offisiell", null, "offisiell|offisielt|offisielle", "официальный",
      "Официальный. В среднем роде одно l: offisielt. Во мн. ч. — offisielle: to offisielle språk.",
      "«offisiellt» — правильно offisielt.", ["Norsk og samisk er offisielle språk i Norge.", "Норвежский и саамский — официальные языки Норвегии."], [
      ["Norsk er et offisielt språk.", ["Norsk er et offisiell språk.", "После et — форма среднего рода: offisielt.", "agreement"], ["Norsk er et offisiellt språk.", "В среднем роде одно l: offisielt.", "spelling"], ["Norsk er et offisielle språk.", "Один язык — offisielt.", "agreement"]],
      ["Landet har to offisielle språk.", ["Landet har to offisiell språk.", "Во мн. ч. — offisielle.", "agreement"], ["Landet har to offisielt språk.", "Во мн. ч. — offisielle.", "agreement"], ["Landet to offisielle språk har.", "Глагол на втором месте.", "word_order"]],
      ["Engelsk er ikke offisielt språk i Norge.", ["Engelsk er ikke offisiell språk i Norge.", "språk — средний род: offisielt språk.", "agreement"], ["Engelsk ikke er offisielt språk i Norge.", "ikke стоит после глагола: er ikke.", "word_order"], ["Engelsk er ikke offisielle språk i Norge.", "Один язык — offisielt.", "agreement"]]]),
    B("A1", A, "hyggelig", null, "hyggelig|hyggelig|hyggelige", "приятный, милый",
      "Приятный, милый, симпатичный — о людях, встречах, местах. g на конце не произносится. В среднем роде без -t: et hyggelig møte. Hyggelig å treffe deg — «приятно познакомиться».",
      "«hyggeligt» — в среднем роде без -t.", ["Naboen min er veldig hyggelig.", "Мой сосед очень приятный."], [
      ["Det er hyggelig å treffe deg.", ["Det er hyggeligt å treffe deg.", "В среднем роде без -t: hyggelig.", "spelling"], ["Det er hyggelig treffe deg.", "Перед инфинитивом нужно å.", "form"], ["Det hyggelig er å treffe deg.", "Глагол на втором месте: Det er …", "word_order"]],
      ["Hun er en hyggelig dame.", ["Hun er en hyggelige dame.", "После en — без -e: hyggelig.", "agreement"], ["Hun er et hyggelig dame.", "dame — общий род: en dame.", "agreement"], ["Hun er en hyggelig damen.", "После en — неопределённая форма.", "form"]],
      ["Vi har hyggelige naboer.", ["Vi har hyggelig naboer.", "Во мн. ч. — hyggelige.", "agreement"], ["Vi hyggelige naboer har.", "Глагол на втором месте.", "word_order"], ["Vi har hyggelige naboene.", "Без артикля — неопределённая форма: naboer.", "form"]]]),
    B("A2", S, "verdensdel", "m", "en verdensdel|verdensdelen|verdensdeler|verdensdelene", "часть света",
      "Часть света: Europa, Asia, Afrika … Составное слово: verden + s + del. Мн. ч. verdensdeler.",
      "«verdendel» — между частями нужно s.", ["Europa er en verdensdel.", "Европа — часть света."], [
      ["Afrika er en stor verdensdel.", ["Afrika er et stort verdensdel.", "verdensdel — общий род: en stor verdensdel.", "agreement"], ["Afrika er en stor verdendel.", "Между частями нужно s: verdensdel.", "spelling"], ["Afrika er en stor verdensdelen.", "После en — неопределённая форма.", "form"]],
      ["Hvilken verdensdel kommer du fra?", ["Hvilket verdensdel kommer du fra?", "Общий род: hvilken verdensdel.", "agreement"], ["Hvilken verdensdel du kommer fra?", "В вопросе глагол сразу после вопросительной группы.", "word_order"], ["Hvilken verdensdel kommer du av?", "Откуда — kommer fra.", "preposition"]],
      ["Vi har venner i mange verdensdeler.", ["Vi har venner i mange verdensdel.", "Во мн. ч. — verdensdeler.", "form"], ["Vi har venner på mange verdensdeler.", "Здесь предлог i.", "preposition"], ["Vi har venner i mange verdensdelene.", "После mange — неопределённая форма.", "form"]]]),

    /* ===== Kapittel 2 ===== */
    B("A1", A, "vanskelig", null, "vanskelig|vanskelig|vanskelige", "трудный",
      "Трудный, сложный. g на конце не произносится. В среднем роде без -t: et vanskelig ord. Во мн. ч. — vanskelige.",
      "«vanskeligt» — без -t.", ["Norsk er ikke så vanskelig.", "Норвежский не такой уж трудный."], [
      ["Det er et vanskelig ord.", ["Det er et vanskeligt ord.", "В среднем роде без -t.", "spelling"], ["Det er en vanskelig ord.", "ord — средний род: et ord.", "agreement"], ["Det er et vanskelige ord.", "После et — без -e.", "agreement"]],
      ["Oppgavene er vanskelige.", ["Oppgavene er vanskelig.", "Во мн. ч. — vanskelige.", "agreement"], ["Oppgavene vanskelige er.", "Глагол на втором месте.", "word_order"], ["Oppgavene er vanskelig å.", "Лишнее å.", "form"]],
      ["Jobben er vanskelig, men fin.", ["Jobben er vanskelige, men fin.", "Одна работа — vanskelig.", "agreement"], ["Jobben vanskelig er, men fin.", "Глагол на втором месте.", "word_order"], ["Jobben er vanskeli, men fin.", "Правописание: vanskelig.", "spelling"]]]),
    B("A1", A, "sliten", null, "sliten|slitent|slitne", "уставший, вымотанный",
      "Уставший, вымотанный — после работы или тренировки. Мн. ч. slitne (e выпадает). Ср. trøtt — «хочется спать».",
      "«slitene» — правильно slitne.", ["Etter jobben er jeg sliten.", "После работы я устаю."], [
      ["Jeg er så sliten i dag.", ["Jeg er så slitne i dag.", "Один человек — sliten.", "agreement"], ["Jeg så sliten er i dag.", "Глагол на втором месте.", "word_order"], ["Jeg er så slitent i dag.", "slitent — средний род; о человеке — sliten.", "agreement"]],
      ["Vi er slitne etter treningen.", ["Vi er sliten etter treningen.", "Во мн. ч. — slitne.", "agreement"], ["Vi er slitene etter treningen.", "Мн. ч. — slitne (e выпадает).", "spelling"], ["Vi slitne er etter treningen.", "Глагол на втором месте.", "word_order"]],
      ["Er du sliten nå?", ["Er du slitne nå?", "du — один человек: sliten.", "agreement"], ["Er sliten du nå?", "Подлежащее сразу после глагола: Er du …", "word_order"], ["Er du slitent nå?", "О человеке — sliten.", "agreement"]]]),
    B("A1", A, "gift", null, "gift|gift|gifte", "женатый, замужем",
      "Женат или замужем — одно слово для мужчин и женщин: Han er gift, hun er gift. Мн. ч. — gifte. Женат на ком-то — gift med. Омоним: en gift — «яд».",
      "«gift på» — нужен предлог med.", ["Jeg er gift og har to barn.", "Я женат, у меня двое детей."], [
      ["Hun er gift med en nordmann.", ["Hun er gift på en nordmann.", "Замужем за — gift med.", "preposition"], ["Hun gift er med en nordmann.", "Глагол на втором месте.", "word_order"], ["Hun er gifte med en nordmann.", "Одна женщина — gift.", "agreement"]],
      ["Er du gift?", ["Du gift?", "Нужен глагол: Er du gift?", "form"], ["Er gift du?", "Подлежащее сразу после глагола.", "word_order"], ["Er du gifte?", "du — один человек: gift.", "agreement"]],
      ["De er gifte og har tre barn.", ["De er gifte og har tre barner.", "barn во мн. ч. не меняется.", "form"], ["De gifte er og har tre barn.", "Глагол на втором месте.", "word_order"], ["De er gifte og har tre barnet.", "После числа — неопределённая форма мн. ч.", "form"]]]),
    B("A2", S, "støvsuger", "m", "en støvsuger|støvsugeren|støvsugere|støvsugerne", "пылесос",
      "Пылесос: støv (пыль) + suger (сосёт). Мн. ч. støvsugere. Пылесосить — å støvsuge.",
      "После en — støvsuger, без окончания.", ["Støvsugeren står i boden.", "Пылесос стоит в кладовке."], [
      ["Vi trenger en ny støvsuger.", ["Vi trenger et nytt støvsuger.", "Общий род: en ny støvsuger.", "agreement"], ["Vi trenger en ny støvsugeren.", "После en — неопределённая форма.", "form"], ["Vi en ny støvsuger trenger.", "Глагол на втором месте.", "word_order"]],
      ["Støvsugeren er i boden.", ["Støvsuger er i boden.", "Конкретный пылесос — støvsugeren.", "form"], ["Støvsugeren i boden er.", "Глагол на втором месте.", "word_order"], ["Støvsugeren er av boden.", "В кладовке — i boden.", "preposition"]],
      ["Firmaet har mange støvsugere.", ["Firmaet har mange støvsuger.", "После mange — мн. ч.", "form"], ["Firmaet har mange støvsugerer.", "Слова на -er получают только -e.", "form"], ["Firmaet har mange støvsugerne.", "После mange — неопределённая форма.", "form"]]]),
    B("A2", S, "renholder", "m", "en renholder|renholderen|renholdere|renholderne", "уборщик, уборщица",
      "Уборщик, уборщица — название профессии: ren (чистый) + holde. Работать уборщиком — jobbe som renholder (без артикля).",
      "«jobber som en renholder» — после som профессия обычно без артикля.", ["Hun jobber som renholder på et hotell.", "Она работает уборщицей в отеле."], [
      ["Han jobber som renholder.", ["Han jobber som renholderen.", "После som — без окончания: som renholder.", "form"], ["Han jobber som renholdere.", "Один человек — renholder.", "agreement"], ["Han som renholder jobber.", "Глагол на втором месте.", "word_order"]],
      ["Renholderne begynner klokka seks.", ["Renholderne begynne klokka seks.", "Нужен presens: begynner.", "form"], ["Renholderene begynner klokka seks.", "Определённая форма мн. ч. — renholderne.", "spelling"], ["Renholderne klokka seks begynner.", "Глагол на втором месте.", "word_order"]],
      ["Vi trenger to renholdere.", ["Vi trenger to renholder.", "После числа — мн. ч.", "form"], ["Vi trenger to renholderer.", "Слова на -er получают только -e.", "form"], ["Vi to renholdere trenger.", "Глагол на втором месте.", "word_order"]]]),
    B("A1", S, "servitør", "m", "en servitør|servitøren|servitører|servitørene", "официант, официантка",
      "Официант, официантка. Ударение на последний слог: servi-TØR. Мн. ч. servitører.",
      "«servitøre» — мн. ч. servitører.", ["Servitøren tar imot bestillingen.", "Официант принимает заказ."], [
      ["Hun jobber som servitør.", ["Hun jobber som servitøren.", "После som — без артикля и окончания.", "form"], ["Hun som servitør jobber.", "Глагол на втором месте.", "word_order"], ["Hun jobber på servitør.", "Работать кем — jobbe som.", "preposition"]],
      ["Servitøren kommer med maten.", ["Servitør kommer med maten.", "Конкретный официант — servitøren.", "form"], ["Servitøren komme med maten.", "Нужен presens.", "form"], ["Servitøren med maten kommer.", "Глагол на втором месте.", "word_order"]],
      ["Restauranten har fem servitører.", ["Restauranten har fem servitør.", "После числа — мн. ч.", "form"], ["Restauranten har fem servitøre.", "Мн. ч. — servitører.", "form"], ["Restauranten har fem servitørene.", "После числа — неопределённая форма.", "form"]]]),
    B("A2", S, "resepsjonist", "m", "en resepsjonist|resepsjonisten|resepsjonister|resepsjonistene", "администратор на ресепшене",
      "Администратор на ресепшене в отеле или офисе. Пишется через sj: resepsjonist (английское receptionist).",
      "«resepsionist», «reseptionist» — правильно resepsjonist.", ["Resepsjonisten svarer på telefonen.", "Администратор отвечает на звонки."], [
      ["Resepsjonisten hilser på gjestene.", ["Resepsjonisten hilser gjestene på.", "hilse på: предлог сразу после глагола.", "word_order"], ["Reseptionisten hilser på gjestene.", "Правописание: resepsjonist.", "spelling"], ["Resepsjonisten hilse på gjestene.", "Нужен presens.", "form"]],
      ["Jeg jobber som resepsjonist.", ["Jeg jobber som resepsjonisten.", "После som — без окончания.", "form"], ["Jeg jobber som resepsionist.", "Правописание: resepsjonist.", "spelling"], ["Jeg som resepsjonist jobber.", "Глагол на втором месте.", "word_order"]],
      ["Hotellet har to resepsjonister.", ["Hotellet har to resepsjonist.", "После числа — мн. ч.", "form"], ["Hotellet har to resepsjonistene.", "После числа — неопределённая форма.", "form"], ["Hotellet to resepsjonister har.", "Глагол на втором месте.", "word_order"]]]),
    B("A1", S, "pause", "m", "en pause|pausen|pauser|pausene", "перерыв",
      "Перерыв. Сделать перерыв — ta en pause. Обеденный перерыв — lunsjpause. Мн. ч. pauser.",
      "«gjøre en pause» — по-норвежски ta en pause.", ["Vi tar en pause klokka tolv.", "Мы делаем перерыв в двенадцать."], [
      ["Nå tar vi en pause.", ["Nå gjør vi en pause.", "Перерыв «берут»: ta en pause.", "word_choice"], ["Nå vi tar en pause.", "V2: Nå tar vi …", "word_order"], ["Nå tar vi et pause.", "pause — общий род: en pause.", "agreement"]],
      ["Pausen er tjue minutter.", ["Pause er tjue minutter.", "Конкретный перерыв — pausen.", "form"], ["Pausen tjue minutter er.", "Глагол на втором месте.", "word_order"], ["Pausen er tjue minutt.", "После числа — мн. ч.: minutter.", "form"]],
      ["Vi har to pauser i dag.", ["Vi har to pause i dag.", "После числа — мн. ч.", "form"], ["Vi har to pauseer i dag.", "К слову на -e добавляется только -r.", "spelling"], ["I dag vi har to pauser.", "V2: I dag har vi …", "word_order"]]]),
    B("A1", D, "selvfølgelig", null, { adverb: "selvfølgelig" }, "конечно, само собой",
      "Конечно, само собой. Часто — отдельный ответ: Selvfølgelig! g на конце не произносится. В начале предложения работает V2: Selvfølgelig hjelper jeg deg.",
      "«Selvfølgelig jeg hjelper» — после него глагол перед подлежащим.", ["Hjelper du meg? – Selvfølgelig!", "Поможешь мне? — Конечно!"], [
      ["Selvfølgelig hjelper jeg deg.", ["Selvfølgelig jeg hjelper deg.", "V2: Selvfølgelig hjelper jeg …", "word_order"], ["Selvfølgelig hjelper jeg du.", "После глагола — deg.", "form"], ["Selvfølgelig hjelpe jeg deg.", "Нужен presens.", "form"]],
      ["Jeg snakker selvfølgelig norsk.", ["Jeg selvfølgelig snakker norsk.", "Наречие — после глагола.", "word_order"], ["Jeg snakker selvfølgeli norsk.", "Правописание: selvfølgelig.", "spelling"], ["Jeg snakke selvfølgelig norsk.", "Нужен presens.", "form"]],
      ["Selvfølgelig er du velkommen.", ["Selvfølgelig du er velkommen.", "V2: Selvfølgelig er du …", "word_order"], ["Selvfølgelig er du velkomne.", "Один человек — velkommen.", "agreement"], ["Selvfølgelig er du velkomen.", "Правописание: velkommen.", "spelling"]]]),
    B("A1", A, "enig", null, "enig|enig|enige", "согласный",
      "Согласный. Согласен с кем-то — enig med: Jeg er enig med deg. Согласен с чем-то — enig i noe. Мн. ч. enige.",
      "«Jeg er enig deg» — нужен предлог med.", ["Jeg er helt enig med deg.", "Я полностью с тобой согласен."], [
      ["Jeg er enig med deg.", ["Jeg er enig på deg.", "Согласен с кем — enig med.", "preposition"], ["Jeg enig er med deg.", "Глагол на втором месте.", "word_order"], ["Jeg er enige med deg.", "Один человек — enig.", "agreement"]],
      ["Vi er enige.", ["Vi er enig.", "Во мн. ч. — enige.", "agreement"], ["Vi enige er.", "Глагол на втором месте.", "word_order"], ["Vi har enige.", "Быть согласным — være enig.", "word_choice"]],
      ["Er du enig i det?", ["Er du enig til det?", "Согласен с чем — enig i.", "preposition"], ["Er enig du i det?", "Подлежащее сразу после глагола.", "word_order"], ["Er du enige i det?", "du — один человек: enig.", "agreement"]]]),
    B("A1", D, "kanskje", null, { adverb: "kanskje" }, "может быть",
      "Может быть. Произносится [kansje]. Обычно стоит после глагола: Hun kommer kanskje i morgen.",
      "«kanske» — так пишется по-шведски; по-норвежски kanskje.", ["Jeg kommer kanskje i morgen.", "Может быть, я приду завтра."], [
      ["Hun kommer kanskje i morgen.", ["Hun kanskje kommer i morgen.", "Наречие — после глагола.", "word_order"], ["Hun kommer kanske i morgen.", "Правописание: kanskje.", "spelling"], ["Hun komme kanskje i morgen.", "Нужен presens.", "form"]],
      ["Vi går kanskje på kino.", ["Vi kanskje går på kino.", "После глагола: går kanskje.", "word_order"], ["Vi går kanskje til kino.", "Ходить в кино — gå på kino.", "preposition"], ["Vi gå kanskje på kino.", "Нужен presens.", "form"]],
      ["Jeg trener kanskje etter jobben.", ["Jeg kanskje trener etter jobben.", "Наречие — после глагола.", "word_order"], ["Jeg trener kansje etter jobben.", "Правописание: kanskje.", "spelling"], ["Jeg trene kanskje etter jobben.", "Нужен presens.", "form"]]]),
    B("A1", D, "vanligvis", null, { adverb: "vanligvis" }, "обычно",
      "Обычно. vanlig + vis, g не произносится. Стоит после глагола или в начале — тогда V2: Vanligvis står jeg opp klokka sju.",
      "«Vanligvis jeg står» — в начале нужен V2.", ["Vanligvis jobber jeg hjemme på fredag.", "Обычно по пятницам я работаю из дома."], [
      ["Vanligvis står jeg opp klokka sju.", ["Vanligvis jeg står opp klokka sju.", "V2: Vanligvis står jeg …", "word_order"], ["Vanligvis stå jeg opp klokka sju.", "Нужен presens.", "form"], ["Vanligvis står jeg på klokka sju.", "Вставать — stå opp.", "preposition"]],
      ["Jeg spiser vanligvis frokost hjemme.", ["Jeg vanligvis spiser frokost hjemme.", "Наречие — после глагола.", "word_order"], ["Jeg spiser vanlivis frokost hjemme.", "Правописание: vanligvis.", "spelling"], ["Jeg spise vanligvis frokost hjemme.", "Нужен presens.", "form"]],
      ["Hun jobber vanligvis på lørdag.", ["Hun vanligvis jobber på lørdag.", "После глагола.", "word_order"], ["Hun jobber vanligvis i lørdag.", "В субботу — på lørdag.", "preposition"], ["Hun jobbe vanligvis på lørdag.", "Нужен presens.", "form"]]]),
    B("A1", S, "gjest", "m", "en gjest|gjesten|gjester|gjestene", "гость",
      "Гость. gj читается как «й»: [jest]. Мн. ч. gjester. Принимать гостей — ta imot gjester.",
      "«gjestar» — так в нюнорске; в букмоле gjester.", ["Vi har gjester i kveld.", "Сегодня вечером у нас гости."], [
      ["Vi har to gjester i kveld.", ["Vi har to gjest i kveld.", "После числа — мн. ч.", "form"], ["Vi har to gjestene i kveld.", "После числа — неопределённая форма.", "form"], ["I kveld vi har to gjester.", "V2: I kveld har vi …", "word_order"]],
      ["Gjestene kommer klokka sju.", ["Gjester kommer klokka sju.", "Конкретные гости — gjestene.", "form"], ["Gjestene komme klokka sju.", "Нужен presens.", "form"], ["Gjestene klokka sju kommer.", "Глагол на втором месте.", "word_order"]],
      ["Han er gjest på hotellet.", ["Han er gjest i hotellet.", "В отеле — på hotellet.", "preposition"], ["Han gjest er på hotellet.", "Глагол на втором месте.", "word_order"], ["Han er gjester på hotellet.", "Один человек — gjest.", "agreement"]]]),
    B("A2", S, "bestilling", "m", "en bestilling|bestillingen|bestillinger|bestillingene", "заказ",
      "Заказ — в ресторане, магазине, интернете. От å bestille (заказывать). Принимать заказ — ta imot en bestilling.",
      "«et bestilling» — слова на -ing не бывают среднего рода.", ["Servitøren tar imot bestillingen.", "Официант принимает заказ."], [
      ["Servitøren tar imot bestillingen.", ["Servitøren tar bestillingen imot.", "Частица imot — сразу после глагола.", "word_order"], ["Servitøren tar imot bestilling.", "Конкретный заказ — bestillingen.", "form"], ["Servitøren ta imot bestillingen.", "Нужен presens.", "form"]],
      ["Vi har mange bestillinger i dag.", ["Vi har mange bestilling i dag.", "После mange — мн. ч.", "form"], ["Vi har mange bestillingene i dag.", "После mange — неопределённая форма.", "form"], ["I dag vi har mange bestillinger.", "V2: I dag har vi …", "word_order"]],
      ["Jeg har en bestilling til deg.", ["Jeg har et bestilling til deg.", "bestilling — общий род.", "agreement"], ["Jeg har en bestillingen til deg.", "После en — неопределённая форма.", "form"], ["Jeg en bestilling har til deg.", "Глагол на втором месте.", "word_order"]]]),

    /* ===== Kapittel 3 ===== */
    B("A1", A, "trøtt", null, "trøtt/trett|trøtt/trett|trøtte/trette", "сонный, уставший",
      "Сонный, уставший — когда хочется спать. Есть и форма trett. Ср. sliten — вымотан после работы.",
      "«trøtte» об одном человеке — правильно trøtt.", ["Jeg er trøtt om morgenen.", "По утрам я сонный."], [
      ["Jeg er trøtt om morgenen.", ["Jeg er trøtte om morgenen.", "Один человек — trøtt.", "agreement"], ["Jeg trøtt er om morgenen.", "Глагол на втором месте.", "word_order"], ["Jeg er trøtt på morgenen.", "По утрам (обычно) — om morgenen.", "preposition"]],
      ["Barna er trøtte.", ["Barna er trøtt.", "Во мн. ч. — trøtte.", "agreement"], ["Barna trøtte er.", "Глагол на втором месте.", "word_order"], ["Barna har trøtte.", "Быть сонным — være trøtt.", "word_choice"]],
      ["Er du trøtt nå?", ["Er du trøtte nå?", "du — один человек: trøtt.", "agreement"], ["Er trøtt du nå?", "Подлежащее сразу после глагола.", "word_order"], ["Er du trøtt i nå?", "Лишний предлог: просто nå.", "preposition"]]]),
    B("A1", D, "etterpå", null, { adverb: "etterpå" }, "потом, после этого",
      "Потом, после этого. Ударение на -på. Часто стоит в начале — тогда V2: Etterpå spiser vi. Не путать с etter (после чего-то): etter jobben.",
      "«Etter tar jeg en dusj» — «потом» — etterpå.", ["Først jobber jeg, etterpå trener jeg.", "Сначала я работаю, потом тренируюсь."], [
      ["Etterpå tar jeg en dusj.", ["Etterpå jeg tar en dusj.", "V2: Etterpå tar jeg …", "word_order"], ["Etter tar jeg en dusj.", "etter — «после чего-то»; «потом» — etterpå.", "word_choice"], ["Etterpå ta jeg en dusj.", "Нужен presens.", "form"]],
      ["Vi spiser middag etterpå.", ["Vi etterpå spiser middag.", "Наречие времени — в конце или в начале с V2.", "word_order"], ["Vi spiser middag etter.", "«Потом» — etterpå.", "word_choice"], ["Vi spise middag etterpå.", "Нужен presens.", "form"]],
      ["Først rydder vi, og etterpå slapper vi av.", ["Først rydder vi, og etterpå vi slapper av.", "После etterpå — V2: slapper vi av.", "word_order"], ["Først rydder vi, og etterpå slapper vi.", "Нужно av: slapper vi av.", "form"], ["Først rydder vi, og etterpå slapper av vi.", "Подлежащее сразу после глагола.", "word_order"]]]),
    B("A1", D, "alene", null, { adverb: "alene" }, "один, в одиночестве",
      "Один, в одиночестве. Не изменяется: Han bor alene, de bor alene. Не путать с ensom — «одинокий» (о чувстве).",
      "«alen» — правильно alene.", ["Hun bor alene i Oslo.", "Она живёт одна в Осло."], [
      ["Jeg bor alene.", ["Jeg alene bor.", "Глагол на втором месте.", "word_order"], ["Jeg bor alen.", "Правописание: alene.", "spelling"], ["Jeg bo alene.", "Нужен presens.", "form"]],
      ["Barna er alene hjemme.", ["Barna er alene hjem.", "Где? — hjemme; куда? — hjem.", "form"], ["Barna alene er hjemme.", "Глагол на втором месте.", "word_order"], ["Barna er alenene hjemme.", "alene не изменяется.", "form"]],
      ["Liker du å være alene?", ["Liker du være alene?", "После liker — å + инфинитив.", "form"], ["Liker du å er alene?", "После å — инфинитив: være.", "form"], ["Liker du å være alen?", "Правописание: alene.", "spelling"]]]),
    B("A2", S, "husarbeid", "n", "et husarbeid|husarbeidet|husarbeid|husarbeidene/husarbeida", "работа по дому",
      "Работа по дому: уборка, стирка, готовка. Обычно без артикля: gjøre husarbeid; определённая форма — husarbeidet.",
      "«lage husarbeid» — работу по дому «делают»: gjøre.", ["Vi deler husarbeidet hjemme.", "Дома мы делим работу по хозяйству."], [
      ["Vi deler husarbeidet.", ["Vi husarbeidet deler.", "Глагол на втором месте.", "word_order"], ["Vi dele husarbeidet.", "Нужен presens.", "form"], ["Vi deler en husarbeid.", "husarbeid — средний род и обычно без артикля.", "agreement"]],
      ["Jeg gjør husarbeid om lørdagen.", ["Jeg lager husarbeid om lørdagen.", "Работу по дому «делают»: gjøre.", "word_choice"], ["Jeg gjør husarbeid på lørdagen.", "По субботам (регулярно) — om lørdagen.", "preposition"], ["Jeg gjøre husarbeid om lørdagen.", "Нужен presens.", "form"]],
      ["Husarbeidet tar mye tid.", ["Husarbeidet tar mange tid.", "tid — неисчисляемое: mye tid.", "word_choice"], ["Husarbeidet mye tid tar.", "Глагол на втором месте.", "word_order"], ["Husarbeidet ta mye tid.", "Нужен presens.", "form"]]]),
    B("A2", S, "døgn", "n", "et døgn|døgnet|døgn|døgnene/døgna", "сутки",
      "Сутки — 24 часа. Произносится [døjn]. Мн. ч. без окончания: tre døgn. Hele døgnet — круглые сутки.",
      "«to døgner» — døgn во мн. ч. не меняется.", ["Butikken er åpen hele døgnet.", "Магазин открыт круглосуточно."], [
      ["Det er 24 timer i et døgn.", ["Det er 24 timer i en døgn.", "døgn — средний род: et døgn.", "agreement"], ["Det er 24 time i et døgn.", "После числа — мн. ч.: timer.", "form"], ["Det 24 timer er i et døgn.", "Глагол на втором месте.", "word_order"]],
      ["Butikken er åpen hele døgnet.", ["Butikken er åpen hele døgn.", "После hele — определённая форма: hele døgnet.", "form"], ["Butikken åpen er hele døgnet.", "Глагол на втором месте.", "word_order"], ["Butikken er åpent hele døgnet.", "butikk — общий род: åpen.", "agreement"]],
      ["Hun jobber i to døgn.", ["Hun jobber i to døgner.", "døgn не меняется во мн. ч.", "form"], ["Hun jobber i to døgnene.", "После числа — неопределённая форма.", "form"], ["Hun i to døgn jobber.", "Глагол на втором месте.", "word_order"]]]),
    B("A1", S, "kvarter", "n", "et kvarter|kvarteret|kvarter|kvarterene/kvartera", "четверть часа",
      "Четверть часа, 15 минут. Ударение на последний слог. Это не «квартира» (квартира — en leilighet). О времени по часам: kvart over, kvart på.",
      "«en kvarter» — правильно et kvarter.", ["Bussen kommer om et kvarter.", "Автобус придёт через четверть часа."], [
      ["Bussen kommer om et kvarter.", ["Bussen kommer om en kvarter.", "kvarter — средний род.", "agreement"], ["Bussen kommer på et kvarter.", "Через (о будущем) — om.", "preposition"], ["Bussen om et kvarter kommer.", "Глагол на втором месте.", "word_order"]],
      ["Vi venter i et kvarter.", ["Vi venter i en kvarter.", "kvarter — средний род.", "agreement"], ["Vi vente i et kvarter.", "Нужен presens.", "form"], ["Vi venter i et kvarteret.", "После et — неопределённая форма.", "form"]],
      ["Pausen er tre kvarter.", ["Pausen er tre kvarterer.", "kvarter во мн. ч. не меняется.", "form"], ["Pausen er tre kvarteret.", "После числа — неопределённая форма.", "form"], ["Pausen tre kvarter er.", "Глагол на втором месте.", "word_order"]]]),
    B("A2", S, "midnatt", "m", "en midnatt|midnatten|midnatter|midnattene", "полночь",
      "Полночь. В выражениях времени без артикля: ved midnatt, før midnatt, etter midnatt.",
      "«før midnatten» — в выражениях времени без окончания.", ["Jeg legger meg før midnatt.", "Я ложусь до полуночи."], [
      ["Jeg legger meg før midnatt.", ["Jeg legger seg før midnatt.", "С jeg — meg.", "form"], ["Jeg legger meg før midnatten.", "В выражениях времени без окончания.", "form"], ["Jeg før midnatt legger meg.", "Глагол на втором месте.", "word_order"]],
      ["Festen slutter ved midnatt.", ["Festen slutter på midnatt.", "В полночь — ved midnatt.", "preposition"], ["Festen slutte ved midnatt.", "Нужен presens.", "form"], ["Festen ved midnatt slutter.", "Глагол на втором месте.", "word_order"]],
      ["Etter midnatt sover alle.", ["Etter midnatt alle sover.", "V2: Etter midnatt sover alle.", "word_order"], ["Etter midnatt sove alle.", "Нужен presens.", "form"], ["Etter en midnatt sover alle.", "Без артикля: etter midnatt.", "form"]]]),
    B("A2", A, "skilt", null, "skilt|skilt|skilte", "разведённый",
      "Разведённый: Hun er skilt. Омоним: et skilt — табличка, дорожный знак.",
      "«Han har skilt» — разведён: være skilt.", ["Hun er skilt og har to barn.", "Она разведена, у неё двое детей."], [
      ["Han er skilt.", ["Han er skilte.", "Один человек — skilt.", "agreement"], ["Han skilt er.", "Глагол на втором месте.", "word_order"], ["Han har skilt.", "Разведён — være skilt.", "word_choice"]],
      ["Hun er skilt og bor alene.", ["Hun er skilt og bo alene.", "Нужен presens: bor.", "form"], ["Hun skilt er og bor alene.", "Глагол на втором месте.", "word_order"], ["Hun er skilte og bor alene.", "Одна женщина — skilt.", "agreement"]],
      ["Er du gift eller skilt?", ["Er du gift eller skilte?", "du — один человек: skilt.", "agreement"], ["Er gift du eller skilt?", "Подлежащее сразу после глагола.", "word_order"], ["Er du gift men skilt?", "Выбор — eller (или).", "word_choice"]]]),
    B("A1", A, "snill", null, "snill|snilt|snille", "добрый",
      "Добрый, милый. В среднем роде одно l: et snilt barn. Мн. ч. snille. «Будь добр, пожалуйста» — Vær så snill.",
      "«snillt» — в среднем роде snilt.", ["Naboen er veldig snill.", "Сосед очень добрый."], [
      ["Naboen min er veldig snill.", ["Naboen min er veldig snille.", "Один человек — snill.", "agreement"], ["Naboen min veldig snill er.", "Глагол на втором месте.", "word_order"], ["Naboen min er veldig snil.", "Правописание: snill.", "spelling"]],
      ["Det er et snilt barn.", ["Det er et snill barn.", "В среднем роде — snilt.", "agreement"], ["Det er et snillt barn.", "В среднем роде одно l: snilt.", "spelling"], ["Det er en snilt barn.", "barn — средний род: et.", "agreement"]],
      ["Barna er snille.", ["Barna er snill.", "Во мн. ч. — snille.", "agreement"], ["Barna er snile.", "Правописание: snille.", "spelling"], ["Barna snille er.", "Глагол на втором месте.", "word_order"]]]),
    B("A1", S, "melding", "f", "ei/en melding|meldinga/meldingen|meldinger|meldingene", "сообщение",
      "Сообщение — SMS или в мессенджере. Написать сообщение — sende ei melding. Женский род: ei/en melding, meldinga/meldingen.",
      "«et melding» — правильно ei или en melding.", ["Jeg sender deg ei melding.", "Я напишу тебе сообщение."], [
      ["Jeg sender deg ei melding.", ["Jeg sender deg et melding.", "melding — женский/общий род: ei или en.", "agreement"], ["Jeg sender du ei melding.", "После глагола — deg.", "form"], ["Jeg deg sender ei melding.", "Глагол на втором месте.", "word_order"]],
      ["Meldinga er fra sjefen.", ["Melding er fra sjefen.", "Конкретное сообщение — meldinga.", "form"], ["Meldinga fra sjefen er.", "Глагол на втором месте.", "word_order"], ["Meldinga er av sjefen.", "От кого — fra.", "preposition"]],
      ["Hun får mange meldinger.", ["Hun får mange melding.", "После mange — мн. ч.", "form"], ["Hun får mange meldingene.", "После mange — неопределённая форма.", "form"], ["Hun mange meldinger får.", "Глагол на втором месте.", "word_order"]]]),
    B("A1", A, "gøy", null, "gøy|gøy|gøye", "весёлый, забавный",
      "Весело, забавно — разговорное слово. Чаще всего: Det er gøy! Ha det gøy — весело проводить время.",
      "«gøyt» — gøy не получает -t.", ["Det er gøy å lære norsk.", "Учить норвежский весело."], [
      ["Det er gøy å lære norsk.", ["Det er gøy lære norsk.", "Перед инфинитивом — å.", "form"], ["Det gøy er å lære norsk.", "Глагол на втором месте.", "word_order"], ["Det er gøyt å lære norsk.", "gøy не получает -t.", "form"]],
      ["Er det gøy på kurset?", ["Er det gøy i kurset?", "На курсах — på kurset.", "preposition"], ["Er gøy det på kurset?", "Подлежащее сразу после глагола.", "word_order"], ["Er det gøyt på kurset?", "gøy не получает -t.", "form"]],
      ["Vi har det gøy sammen.", ["Vi har det gøye sammen.", "В выражении ha det gøy — без окончания.", "form"], ["Vi har gøy det sammen.", "Порядок: ha det gøy.", "word_order"], ["Vi er det gøy sammen.", "Выражение — ha det gøy.", "word_choice"]]]),
    B("A1", S, "foreldre", null, { "ubestemt flertall": "foreldre", "bestemt flertall": "foreldrene", "ubestemt entall": "en forelder" }, "родители",
      "Родители. Обычно во мн. ч.: foreldre, foreldrene. Один из родителей — en forelder.",
      "«foreldrer» — foreldre уже мн. ч.", ["Foreldrene bor i Polen.", "Родители живут в Польше."], [
      ["Barna besøker foreldrene i helga.", ["Barna besøker foreldre i helga.", "Конкретные родители — foreldrene.", "form"], ["Barna besøke foreldrene i helga.", "Нужен presens.", "form"], ["Barna foreldrene besøker i helga.", "Глагол на втором месте.", "word_order"]],
      ["Har du foreldre i Norge?", ["Har du forelder i Norge?", "Родители — foreldre.", "form"], ["Har du foreldrer i Norge?", "foreldre — уже мн. ч.", "form"], ["Har foreldre du i Norge?", "Подлежащее сразу после глагола.", "word_order"]],
      ["Foreldrene snakker med læreren.", ["Foreldrene snakker til læreren.", "Говорить с — snakke med.", "preposition"], ["Foreldrene snakke med læreren.", "Нужен presens.", "form"], ["Foreldrene med læreren snakker.", "Глагол на втором месте.", "word_order"]]]),
    B("A2", A, "slitsom", null, "slitsom|slitsomt|slitsomme", "утомительный",
      "Утомительный — о деле, дне, работе. В среднем роде slitsomt, мн. ч. slitsomme (двойное m). Ср. sliten — уставший (о человеке).",
      "«en sliten jobb» — о работе: slitsom.", ["Det er en slitsom jobb.", "Это утомительная работа."], [
      ["Det er en slitsom jobb.", ["Det er en sliten jobb.", "О работе — slitsom; sliten — о человеке.", "word_choice"], ["Det er et slitsomt jobb.", "jobb — общий род.", "agreement"], ["Det er en slitsomme jobb.", "После en — slitsom.", "agreement"]],
      ["Dagen er slitsom.", ["Dagen er slitsomme.", "Один день — slitsom.", "agreement"], ["Dagen slitsom er.", "Глагол на втором месте.", "word_order"], ["Dagen er slitsomt.", "dag — общий род: slitsom.", "agreement"]],
      ["Det er slitsomt å jobbe om natta.", ["Det er slitsom å jobbe om natta.", "Det er … å — средний род: slitsomt.", "agreement"], ["Det er slitsomt jobbe om natta.", "Перед инфинитивом — å.", "form"], ["Det er slitsomt å jobber om natta.", "После å — инфинитив.", "form"]]]),
    B("A1", A, "tung", null, "tung|tungt|tunge", "тяжёлый",
      "Тяжёлый — и о весе, и о трудном: en tung sekk, en tung dag. В среднем роде tungt, мн. ч. tunge.",
      "«et tung bord» — в среднем роде tungt.", ["Sekken er tung.", "Рюкзак тяжёлый."], [
      ["Sekken er tung.", ["Sekken er tungt.", "sekk — общий род: tung.", "agreement"], ["Sekken tung er.", "Глагол на втором месте.", "word_order"], ["Sekken er tunge.", "Один рюкзак — tung.", "agreement"]],
      ["Det er et tungt bord.", ["Det er et tung bord.", "В среднем роде — tungt.", "agreement"], ["Det er en tungt bord.", "bord — средний род.", "agreement"], ["Det er et tunge bord.", "После et — tungt.", "agreement"]],
      ["Posene er tunge.", ["Posene er tung.", "Во мн. ч. — tunge.", "agreement"], ["Posene tunge er.", "Глагол на втором месте.", "word_order"], ["Posene er tungt.", "Во мн. ч. — tunge.", "agreement"]]]),
    B("A2", A, "ryddig", null, "ryddig|ryddig|ryddige", "аккуратный, прибранный",
      "Аккуратный, прибранный — о комнате и о человеке. g не произносится. От å rydde (убирать).",
      "«ryddigt» — без -t.", ["Rommet er ryddig.", "В комнате порядок."], [
      ["Rommet er ryddig.", ["Rommet er ryddigt.", "В среднем роде без -t.", "spelling"], ["Rommet ryddig er.", "Глагол на втором месте.", "word_order"], ["Rommet er ryddige.", "Одна комната — ryddig.", "agreement"]],
      ["Hun er en ryddig person.", ["Hun er en ryddige person.", "После en — ryddig.", "agreement"], ["Hun er et ryddig person.", "person — общий род.", "agreement"], ["Hun en ryddig person er.", "Глагол на втором месте.", "word_order"]],
      ["Barna har ryddige rom.", ["Barna har ryddig rom.", "Во мн. ч. — ryddige.", "agreement"], ["Barna har ryddige rommer.", "rom во мн. ч. не меняется.", "form"], ["Barna ryddige rom har.", "Глагол на втором месте.", "word_order"]]]),
    B("A1", A, "tidlig", null, "tidlig|tidlig|tidlige", "ранний; рано",
      "Ранний; рано. Одно слово и для прилагательного, и для наречия: en tidlig morgen, Jeg står opp tidlig. g не произносится.",
      "«tidlige» как наречие — наречие без -e: tidlig.", ["Jeg står opp tidlig.", "Я рано встаю."], [
      ["Jeg står opp tidlig.", ["Jeg stå opp tidlig.", "Нужен presens.", "form"], ["Jeg står opp tidlige.", "Наречие без -e.", "form"], ["Jeg står opp tideli.", "Правописание: tidlig.", "spelling"]],
      ["Vi spiser middag tidlig.", ["Vi spise middag tidlig.", "Нужен presens.", "form"], ["Vi middag spiser tidlig.", "Глагол на втором месте.", "word_order"], ["Vi spiser middag tidlige.", "Наречие без -e.", "form"]],
      ["Det er en tidlig morgen.", ["Det er en tidlige morgen.", "После en — tidlig.", "agreement"], ["Det er et tidlig morgen.", "morgen — общий род.", "agreement"], ["Det en tidlig morgen er.", "Глагол на втором месте.", "word_order"]]]),
    B("A1", A, "vanlig", null, "vanlig|vanlig|vanlige", "обычный",
      "Обычный. g не произносится. Ср. vanligvis — обычно (наречие). Мн. ч. vanlige.",
      "«vanligt» — без -t.", ["Det er en vanlig dag.", "Это обычный день."], [
      ["Det er en vanlig dag.", ["Det er en vanlige dag.", "После en — vanlig.", "agreement"], ["Det er et vanlig dag.", "dag — общий род.", "agreement"], ["Det en vanlig dag er.", "Глагол на втором месте.", "word_order"]],
      ["Det er vanlig å spise middag klokka fem.", ["Det er vanlig spise middag klokka fem.", "Перед инфинитивом — å.", "form"], ["Det er vanligt å spise middag klokka fem.", "Без -t.", "spelling"], ["Det vanlig er å spise middag klokka fem.", "Глагол на втором месте.", "word_order"]],
      ["Vi har vanlige jobber.", ["Vi har vanlig jobber.", "Во мн. ч. — vanlige.", "agreement"], ["Vi har vanlige jobbene.", "Без артикля — неопределённая форма.", "form"], ["Vi vanlige jobber har.", "Глагол на втором месте.", "word_order"]]])
  ];
  words.forEach(function (w) { C1.words.push(w); });

  /* ---------- Verb: VerbEntry (4 предложения на разные времена; в книге до главы 8 — только presens) ---------- */
  var P = "presens", T = "preteritum", F = "perfektum", U = "futurum";
  var TYPE_RU = { strong: "сильный", weak: "слабый", irregular: "неправильный" };
  function VB(level, type, wc, f, tr, sents, id) {
    var p = f.split("|");
    C3.verbs.push({ id: id, variant: V, level: level, type: type, weakClass: wc, forms: { infinitiv: p[0], presens: p[1], preteritum: p[2], perfektum: p[3] }, translationRu: tr,
      patternRu: TYPE_RU[type] + (wc ? ", " + wc + "-й класс" : "") + ": " + p[0] + " — " + p[2].split("/")[0] + " — " + p[3].split("/")[0], sentences: sents });
  }
  /* Kapittel 1 */
  VB("A1", "strong", null, "hete|heter|het|har hett", "называться, зваться",
    [["Jeg ___ Anna.", P, "сейчас"], ["Før ___ gata Kongens gate.", T, "før"], ["Han ___ Per hele livet.", F, "hele livet"], ["Barnet skal ___ Emma.", U, "skal"]]);
  VB("A1", "weak", 1, "stave|staver|stavet/stava|har stavet/har stava", "называть по буквам",
    [["Hvordan ___ du navnet ditt?", P, "сейчас (вопрос)"], ["I går ___ læreren alle ordene.", T, "i går"], ["Jeg ___ navnet mitt tre ganger i dag.", F, "i dag (результат)"], ["Vil du ___ det for meg?", U, "vil"]]);
  VB("A1", "weak", 4, "bety|betyr|betydde|har betydd", "значить, означать",
    [["Hva ___ dette ordet?", P, "сейчас"], ["Før ___ ordet noe annet.", T, "før"], ["Ordet ___ det samme siden 1900-tallet.", F, "siden"], ["Det vil ___ mye for meg.", U, "vil"]]);
  /* Kapittel 2 */
  VB("A1", "weak", 1, "vaske|vasker|vasket/vaska|har vasket/har vaska", "мыть; стирать",
    [["Jeg ___ klær hver lørdag.", P, "hver lørdag"], ["I går ___ vi bilen.", T, "i går"], ["Hun ___ gulvet allerede.", F, "allerede"], ["I morgen skal jeg ___ vinduene.", U, "i morgen … skal"]]);
  VB("A1", "weak", 1, "rydde|rydder|ryddet/rydda|har ryddet/har rydda", "убирать, наводить порядок",
    [["Barna ___ rommet hver søndag.", P, "hver søndag"], ["I går ___ jeg kjøkkenet.", T, "i går"], ["Vi ___ hele huset allerede.", F, "allerede"], ["Etterpå skal vi ___ bordet.", U, "skal"]]);
  VB("A2", "weak", 2, "servere|serverer|serverte|har servert", "подавать (еду)",
    [["Kafeen ___ frokost hver dag.", P, "hver dag"], ["I går ___ hun middag til tjue gjester.", T, "i går"], ["Vi ___ tre hundre kopper kaffe hittil i dag.", F, "hittil i dag"], ["I kveld skal vi ___ fisk.", U, "i kveld … skal"]]);
  VB("A1", "weak", 2, "hilse|hilser|hilste|har hilst", "здороваться (hilse på)",
    [["Jeg ___ alltid på naboen.", P, "alltid"], ["I går ___ vi på den nye kollegaen.", T, "i går"], ["Jeg ___ på alle gjestene allerede.", F, "allerede"], ["I morgen skal du ___ på familien min.", U, "i morgen … skal"]], "verb-hilse-paa");
  VB("A1", "weak", 1, "slappe|slapper|slappet/slappa|har slappet/har slappa", "расслабляться (slappe av)",
    [["Om kvelden ___ jeg av foran TV-en.", P, "om kvelden"], ["Forrige helg ___ vi av på hytta.", T, "forrige helg"], ["Jeg ___ ikke av på lenge.", F, "på lenge"], ["I ferien skal jeg bare ___ av.", U, "skal"]], "verb-slappe-av");
  VB("A1", "weak", 2, "trene|trener|trente|har trent", "тренироваться",
    [["Jeg ___ tre ganger i uka.", P, "tre ganger i uka"], ["I går ___ hun i to timer.", T, "i går"], ["Han ___ hver dag siden januar.", F, "siden januar"], ["I morgen skal vi ___ sammen.", U, "i morgen … skal"]]);
  VB("A1", "weak", 2, "besøke|besøker|besøkte|har besøkt", "навещать, посещать",
    [["Vi ___ besteforeldrene hver søndag.", P, "hver søndag"], ["I fjor ___ jeg Bergen.", T, "i fjor"], ["Jeg ___ mange museer i år.", F, "i år (до сих пор)"], ["Neste uke skal vi ___ venner i Oslo.", U, "neste uke … skal"]]);
  VB("A1", "strong", null, "treffe|treffer|traff|har truffet", "встречать(ся)",
    [["Jeg ___ vennene mine på kafeen hver fredag.", P, "hver fredag"], ["I går ___ jeg en gammel venn.", T, "i går"], ["Jeg ___ mange hyggelige folk siden jeg kom hit.", F, "siden"], ["I kveld skal vi ___ naboene.", U, "i kveld … skal"]]);
  VB("A2", "strong", null, "ta|tar|tok|har tatt", "принимать (ta imot)",
    [["Resepsjonisten ___ imot gjestene.", P, "обычно"], ["I går ___ vi imot tjue gjester.", T, "i går"], ["Hun ___ imot mange bestillinger i dag.", F, "i dag (результат)"], ["I morgen skal jeg ___ imot pakken.", U, "i morgen … skal"]], "verb-ta-imot");
  VB("A1", "irregular", null, "fortelle|forteller|fortalte|har fortalt", "рассказывать",
    [["Bestefar ___ ofte om barndommen.", P, "ofte"], ["I går ___ hun om ferien.", T, "i går"], ["Du ___ meg det før.", F, "før (опыт)"], ["Nå skal jeg ___ en historie.", U, "skal"]]);
  VB("A1", "weak", 2, "trenge|trenger|trengte|har trengt", "нуждаться",
    [["Jeg ___ hjelp nå.", P, "nå"], ["I går ___ vi en ny støvsuger.", T, "i går"], ["Vi ___ mer plass lenge.", F, "lenge"], ["Neste uke vil vi ___ flere folk.", U, "vil"]]);
  /* Kapittel 3 */
  VB("A1", "weak", 1, "savne|savner|savnet/savna|har savnet/har savna", "скучать по",
    [["Jeg ___ familien min.", P, "сейчас"], ["Som barn ___ hun bestemor hele tiden.", T, "som barn"], ["Jeg ___ deg siden du reiste.", F, "siden"], ["Du skal ikke ___ noe her.", U, "skal"]]);
  VB("A1", "weak", 4, "tro|tror|trodde|har trodd", "думать, полагать; верить",
    [["Jeg ___ det blir regn i dag.", P, "сейчас (мнение)"], ["Før ___ jeg at norsk var lett.", T, "før"], ["Jeg ___ alltid på deg.", F, "alltid (до сих пор)"], ["Ingen vil ___ meg.", U, "vil"]]);
  VB("A1", "weak", 1, "prate|prater|pratet/prata|har pratet/har prata", "болтать, разговаривать",
    [["Vi ___ i telefonen hver kveld.", P, "hver kveld"], ["I går ___ vi i tre timer.", T, "i går"], ["Vi ___ om dette mange ganger.", F, "mange ganger (опыт)"], ["Etter jobb skal vi ___ litt.", U, "skal"]]);

  /* ---------- Ting (конкретные предметы с эмодзи) ---------- */
  function TG(topic, emoji, ru, word, article, be, uf, bf, s1, s2) {
    var id = "ting-" + topic + "-" + word;
    C3.ting.push({ id: id, variant: V, level: "A1", topicId: topic, emoji: emoji, translationRu: ru, image: null, pos: "substantiv", word: word, article: article,
      forms: { bestemtEntall: be, ubestemtFlertall: uf, bestemtFlertall: bf },
      sentences: [{ id: id + "-s1", text: s1[0], answer: s1[1], formHintRu: s1[2] }, { id: id + "-s2", text: s2[0], answer: s2[1], formHintRu: s2[2] }] });
  }
  TG("hjemme", "⏰", "будильник", "vekkerklokke", ["ei", "en"], ["vekkerklokka", "vekkerklokken"], ["vekkerklokker"], ["vekkerklokkene"],
    ["___ ringer klokka sju.", ["vekkerklokka", "vekkerklokken"], "определённая форма ед. ч."], ["Jeg har to ___ på soverommet.", ["vekkerklokker"], "неопределённая форма мн. ч."]);
  TG("mat", "🥪", "бутерброды с собой", "matpakke", ["ei", "en"], ["matpakka", "matpakken"], ["matpakker"], ["matpakkene"],
    ["Jeg spiser ___ på jobben.", ["matpakka", "matpakken"], "определённая форма ед. ч."], ["Barna tar med ___ på skolen.", ["matpakker"], "неопределённая форма мн. ч."]);

  /* ---------- Uttrykk: ExpressionEntry ---------- */
  function X(level, expr, lit, mean, use, reg, ex, gaps, mistake) {
    C1.expressions.push({ variant: V, level: level, expression: expr, literalRu: lit, meaningRu: mean, usageRu: use, register: reg, tags: ["På vei"],
      examples: [{ no: ex[0], ru: ex[1] }], commonMistakeRu: mistake,
      gaps: gaps.map(function (g) { return { sentence: g[0], accepted: typeof g[1] === "string" ? [g[1]] : g[1], hintRu: g[2] }; }) });
  }
  var N = "neutral", K = "colloquial";
  /* Kapittel 1 */
  X("A1", "Hvor kommer du fra?", "где приходишь ты из?", "Откуда ты?", "Вопрос при знакомстве. Ответ: Jeg kommer fra … Нескольким людям — Hvor kommer dere fra?", N,
    ["Hvor kommer du fra? – Jeg kommer fra Polen.", "Откуда ты? — Я из Польши."],
    [["Hei! ____? – Fra Ukraina.", "Hvor kommer du fra"], ["Jeg heter Ola. Og du? ____?", "Hvor kommer du fra"], ["Velkommen til kurset! ____? – Vi kommer fra Iran.", "Hvor kommer dere fra"]]);
  X("A1", "Hvordan staver du det?", "как буквуешь ты это?", "Как это пишется (по буквам)?", "Просьба назвать слово или имя по буквам — например, при записи имени.", N,
    ["Hvordan staver du det? – S-Ø-R-E-N.", "Как это пишется? — S-Ø-R-E-N."],
    [["Søren? ____?", "Hvordan staver du det"], ["– Jeg heter Øystein. – ____?", ["Hvordan staver du det", "Hvordan staver du navnet ditt"]], ["Navnet ditt er vanskelig. ____?", ["Hvordan staver du det", "Hvordan staver du navnet ditt"]]]);
  X("A1", "Hva betyr det?", "что значит это?", "Что это значит?", "Спросить значение незнакомого слова. С самим словом: Hva betyr «koselig»?", N,
    ["Hva betyr det? Jeg forstår ikke ordet.", "Что это значит? Я не понимаю слово."],
    [["«Koselig»? ____?", "Hva betyr det"], ["Jeg forstår ikke ordet. ____?", "Hva betyr det"], ["____ på russisk?", "Hva betyr det"]]);
  X("A1", "Hyggelig å treffe deg.", "приятно встретить тебя", "Приятно познакомиться.", "Говорят при знакомстве, часто в ответ на имя собеседника.", N,
    ["Jeg heter Kari. – Hyggelig å treffe deg!", "Меня зовут Кари. — Приятно познакомиться!"],
    [["– Jeg heter Kari. – ____! Jeg heter Ali.", "Hyggelig å treffe deg"], ["____, Per!", "Hyggelig å treffe deg"], ["– Hei, jeg er den nye naboen. – ____.", "Hyggelig å treffe deg"]]);
  X("A1", "I like måte.", "в такой же манере", "Взаимно.", "Ответ на приятные слова и пожелания: «и тебе того же».", N,
    ["– Hyggelig å treffe deg. – I like måte!", "— Приятно познакомиться. — Взаимно!"],
    [["– Hyggelig å treffe deg. – ____!", "I like måte"], ["– God helg! – Takk, ____!", "i like måte"], ["– Ha en fin dag! – ____!", "I like måte"]]);
  X("A1", "Unnskyld?", "извини?", "Простите? (переспросить)", "С вопросительной интонацией — переспросить, если не расслышал. Без неё — «извините»: Unnskyld, hvor er toalettet?", N,
    ["Unnskyld? Kan du si det igjen?", "Простите? Можешь повторить?"],
    [["____? Jeg hørte ikke.", "Unnskyld"], ["– Hvor bor du? – ____? Hva sier du?", "Unnskyld"], ["____, hvor er toalettet?", "Unnskyld"]]);
  /* Kapittel 2 */
  X("A1", "Hvordan går det?", "как идёт это?", "Как дела?", "Обычный вопрос при встрече. Ответы: Bra, takk! / Sånn passe.", N,
    ["Hei, Maria! Hvordan går det?", "Привет, Мария! Как дела?"],
    [["Hei, Maria! ____?", "Hvordan går det"], ["– ____? – Bra, takk!", "Hvordan går det"], ["____ med deg?", "Hvordan går det"]]);
  X("A1", "Sånn passe.", "так подходяще", "Так себе.", "Честный ответ на «Hvordan går det?», когда не очень хорошо, но и не плохо.", K,
    ["– Hvordan går det? – Sånn passe.", "— Как дела? — Так себе."],
    [["– Hvordan går det? – ____. Jeg er litt sliten.", "Sånn passe"], ["– Liker du jobben? – ____.", "Sånn passe"], ["Været er ____ i dag.", "sånn passe"]]);
  X("A1", "Lykke til!", "счастья к!", "Удачи!", "Пожелание перед экзаменом, собеседованием, новым делом: Lykke til med …!", N,
    ["Lykke til med prøven!", "Удачи на экзамене!"],
    [["Du har prøve i morgen? ____!", "Lykke til"], ["____ med intervjuet!", "Lykke til"], ["Vi ønsker deg ____ i den nye jobben.", "lykke til"]]);
  X("A1", "Takk skal du ha.", "спасибо будешь ты иметь", "Большое спасибо.", "Тёплое «спасибо» — чуть сильнее, чем просто takk.", N,
    ["– Her er kaffen. – Takk skal du ha!", "— Вот кофе. — Большое спасибо!"],
    [["– Her er kaffen. – ____!", "Takk skal du ha"], ["____ for hjelpen!", "Takk skal du ha"], ["– Vær så god. – ____.", "Takk skal du ha"]]);
  X("A1", "Godt jobba!", "хорошо поработано", "Отличная работа!", "Похвала за сделанное дело. Есть и форма Godt jobbet!", K,
    ["Du er ferdig allerede? Godt jobba!", "Ты уже закончил? Отличная работа!"],
    [["Du er ferdig allerede? ____!", ["Godt jobba", "Godt jobbet"]], ["____, alle sammen!", ["Godt jobba", "Godt jobbet"]], ["Sjefen sier: «____!»", ["Godt jobba", "Godt jobbet"]]]);
  X("A1", "Vær så god.", "будь так добр", "Пожалуйста (держи, угощайся).", "Когда что-то даёшь или приглашаешь к столу. На «спасибо» отвечают иначе: Bare hyggelig.", N,
    ["Vær så god, her er menyen.", "Пожалуйста, вот меню."],
    [["____, her er menyen.", "Vær så god"], ["– Kan jeg få vann? – ____.", "Vær så god"], ["Maten er klar. ____!", "Vær så god"]]);
  X("A1", "å ha lyst på", "иметь желание на", "хотеть (что-то)", "Хотеть чего-то конкретного: еды, напитка, вещи. Хотеть сделать — ha lyst til å.", N,
    ["Jeg har lyst på kaffe.", "Я хочу кофе."],
    [["Jeg ____ kaffe.", "har lyst på"], ["Har du ____ en kopp te?", "lyst på"], ["Barna ____ is.", "har lyst på"]], "«ha lyst til kaffe» — на предмет: lyst på.");
  X("A1", "å ha fri", "иметь свободно", "быть выходным, не работать", "Говорят о выходном дне или отпуске: Jeg har fri i morgen.", N,
    ["Jeg har fri på mandag.", "В понедельник у меня выходной."],
    [["Jeg ____ på mandag.", "har fri"], ["Har du ____ i morgen?", "fri"], ["Vi ____ hele helgen.", "har fri"]]);
  X("A1", "å gå på tur", "идти на прогулку", "пойти гулять, в поход", "Прогулка на природе — норвежская традиция. gå på tur в лес, в горы.", N,
    ["Vi går på tur hver søndag.", "Мы ходим гулять каждое воскресенье."],
    [["Vi ____ i skogen hver søndag.", "går på tur"], ["Skal vi ____ i dag?", "gå på tur"], ["Jeg liker å ____.", "gå på tur"]]);
  X("A1", "å bli sliten", "стать уставшим", "устать", "О том, как наступает усталость. Мн. ч.: vi blir slitne.", N,
    ["Jeg blir sliten etter jobben.", "Я устаю после работы."],
    [["Jeg ____ etter jobben.", "blir sliten"], ["Du ____ hvis du ikke sover.", "blir sliten"], ["Barna ____ fort.", "blir slitne"]]);
  /* Kapittel 3 */
  X("A1", "å stå opp", "стоять вверх", "вставать (с кровати)", "Подниматься утром. Частица opp обязательна.", N,
    ["Jeg står opp klokka sju.", "Я встаю в семь."],
    [["Jeg ____ klokka sju.", "står opp"], ["Når står du ____?", "opp"], ["Det er vanskelig å ____ om vinteren.", "stå opp"]], "«Jeg står klokka sju» — без opp это «стою».");
  X("A1", "å ta en dusj", "взять душ", "принять душ", "Принимать душ «берут»: ta en dusj. Есть и глагол å dusje.", N,
    ["Jeg tar en dusj hver morgen.", "Я принимаю душ каждое утро."],
    [["Jeg ____ hver morgen.", "tar en dusj"], ["Etter treningen tar hun ____.", "en dusj"], ["Jeg liker å ____ om kvelden.", "ta en dusj"]]);
  X("A1", "å pusse tennene", "полировать зубы", "чистить зубы", "Зубы «полируют»: pusse tennene.", N,
    ["Barna pusser tennene før de legger seg.", "Дети чистят зубы перед сном."],
    [["Jeg ____ to ganger om dagen.", "pusser tennene"], ["Husk å ____!", "pusse tennene"], ["Han ____ etter frokost.", "pusser tennene"]]);
  X("A1", "å legge seg", "класть себя", "ложиться спать", "Возвратный глагол: jeg legger meg, du legger deg, hun legger seg.", N,
    ["Jeg legger meg klokka elleve.", "Я ложусь в одиннадцать."],
    [["Jeg ____ klokka elleve.", "legger meg"], ["Barna ____ tidlig.", "legger seg"], ["Når ____ du deg?", "legger"]], "«Jeg legger seg» — с jeg нужно meg.");
  X("A1", "annenhver helg", "каждые другие выходные", "через выходные, каждые вторые выходные", "Часто о детях разведённых родителей или о графике работы.", N,
    ["Barna bor hos faren annenhver helg.", "Дети живут у отца каждые вторые выходные."],
    [["Barna bor hos faren ____.", "annenhver helg"], ["Jeg jobber ____.", "annenhver helg"], ["____ besøker vi besteforeldrene.", "Annenhver helg"]]);
  X("A1", "å gjøre lekser", "делать уроки", "делать домашнее задание", "lekser — домашнее задание (мн. ч.).", N,
    ["Barna gjør lekser etter skolen.", "Дети делают уроки после школы."],
    [["Barna ____ etter skolen.", "gjør lekser"], ["Jeg hjelper sønnen min med å ____.", "gjøre lekser"], ["Hun ____ ved kjøkkenbordet.", "gjør lekser"]]);
  X("A1", "å kose seg", "уютить себя", "приятно проводить время", "Норвежское kos: уют, удовольствие, приятная компания. Kos deg! — Хорошо тебе провести время!", K,
    ["Vi koser oss med pizza og film.", "Мы уютно проводим вечер с пиццей и фильмом."],
    [["Vi ____ med pizza og film.", "koser oss"], ["Barna ____ i snøen.", "koser seg"], ["Jeg ____ med en god bok.", "koser meg"]]);
  X("A1", "Ikke mas!", "не ной!", "Не приставай! Не ной!", "Так говорят тому, кто много раз просит одно и то же — часто детям.", K,
    ["Ikke mas! Jeg kommer snart.", "Не приставай! Я скоро приду."],
    [["____! Jeg kommer snart.", "Ikke mas"], ["– Mamma, mamma, mamma! – ____!", "Ikke mas"], ["____, vi går når jeg er ferdig.", "Ikke mas"]]);
  X("A1", "å glede seg", "радовать себя", "радоваться (заранее), ждать с нетерпением", "Радоваться будущему событию: glede seg til noe.", N,
    ["Jeg gleder meg til helgen.", "Я жду выходных."],
    [["Jeg ____ til helgen.", "gleder meg"], ["Barna ____ til jul.", "gleder seg"], ["Vi ____ til å se deg.", "gleder oss"]], "«Jeg gleder seg» — с jeg нужно meg.");
  X("A1", "å like seg", "нравиться себе", "хорошо себя чувствовать где-то", "Нравиться жить или быть где-то: Jeg liker meg i Norge.", N,
    ["Jeg liker meg godt i Norge.", "Мне хорошо в Норвегии."],
    [["Jeg ____ i Norge.", "liker meg"], ["Hun ____ godt på jobben.", "liker seg"], ["Vi ____ i den nye leiligheten.", "liker oss"]]);
})(typeof window !== "undefined" ? window : globalThis);

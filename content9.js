/* Norsk Trener — слова учебника «På vei», главы 4–7, в общей базе (букмол). Формат строк — content-book.js. */
(function (root) {
  var B = root.NT_BOOKCONTENT, W = B.W, V = B.V, T = B.T, X = B.X;

  /* ================= Kapittel 4 ================= */
  V("A1", "strong", null, "gjenta|gjentar|gjentok|har gjentatt", "повторять",
    "p: Læreren ___ ordet to ganger. (обычно) | t: I går ___ hun spørsmålet. (i går) | f: Jeg ___ dette mange ganger. (mange ganger) | u: Kan du ___ det? (kan)");
  W("A1", "adv", "langsomt", null, null, "медленно", "Медленно — наречие от langsom (медленный). Snakk langsomt! — говори медленно.",
    ["Læreren snakker langsomt.", "Учитель говорит медленно."],
    ["Læreren ^snakker/snakke {langsomt|langsom|f:Наречие — с -t: langsomt.} i dag.", "Vi ^går/gå {langsomt|langsomme|f:Наречие — langsomt.} hjem.", "Bussen ^kjører/kjøre veldig {langsomt|langsamt|s:Правописание: langsomt.}."]);
  W("A1", "adv", "høyt", null, null, "громко; высоко", "Два значения: snakke høyt — говорить громко; fly høyt — летать высоко. Наречие от høy.",
    ["Barna snakker høyt.", "Дети говорят громко."],
    ["Barna ^snakker/snakke {høyt|høy|f:Наречие — høyt (с -t).}.", "Flyet ^flyr/fly {høyt|høyst|w:høyst — «самое большее»; «высоко» — høyt.}.", "Musikken ^spiller/spille for {høyt|høye|f:Наречие — høyt.}."]);
  W("A1", "adv", "fort", null, null, "быстро", "Быстро. Не изменяется. Ложный друг: не «форт».",
    ["Tiden går fort.", "Время идёт быстро."],
    ["Tiden ^går/gå så {fort|fortet|f:fort не изменяется.}.", "Jeg ^spiser/spise altfor {fort|forte|f:Наречие без окончания: fort.}.", "Hun ^lærer/lære norsk {fort|fart|w:fart — скорость (сущ.); «быстро» — fort.}."]);
  W("A1", "s", "nordmann", "m", "en nordmann|nordmannen|nordmenn|nordmennene", "норвежец", "Норвежец, норвежка. Неправильное мн. ч.: nordmenn, nordmennene.",
    ["Han er nordmann.", "Он норвежец."],
    ["Han ^er/være {nordmann|nordmenn|a:Один человек — nordmann.}.", "Mange {nordmenn|nordmanner|f:Неправильное мн. ч.: nordmenn.} ^går/gå på tur i helgene.", "{Nordmennene|Nordmannene|f:Опр. мн. ч.: nordmennene.} ^liker/like kaffe."], "«nordmanner» — правильно nordmenn.");
  V("A2", "weak", 3, "pleie|pleier|pleide|har pleid", "иметь обыкновение; ухаживать",
    "p: Jeg ___ å drikke kaffe om morgenen. (обычно) | t: Som barn ___ han å bade i sjøen. (som barn) | f: Hun ___ mange syke i sitt liv. (опыт) | u: Jeg skal ___ moren min. (skal)");
  V("A1", "irregular", null, "dra|drar|dro|har dratt", "ехать, уезжать",
    "p: Vi ___ på hytta hver helg. (hver helg) | t: I fjor ___ de til Spania. (i fjor) | f: Hun ___ allerede. (allerede) | u: I morgen skal jeg ___ hjem. (i morgen … skal)");
  W("A2", "pron", "hverandre", null, null, "друг друга", "Друг друга. Не изменяется: Vi hjelper hverandre. С предлогом: med hverandre, til hverandre.",
    ["Vi hjelper hverandre.", "Мы помогаем друг другу."],
    ["Vi ^hjelper/hjelpe {hverandre|hverandres|f:Здесь нужно hverandre.}.", "De ^kjenner/kjenne {hverandre|hverandra|s:Правописание: hverandre.} godt.", "Elevene ^snakker/snakke norsk {med hverandre|til hverandre|p:Говорить друг с другом — med hverandre.}."]);
  W("A1", "s", "setning", "f", "ei/en setning|setninga/setningen|setninger|setningene", "предложение (грамматика)", "Предложение как единица речи. «Предложение что-то сделать» — et forslag.",
    ["Skriv en setning med ordet.", "Напиши предложение с этим словом."],
    ["Jeg ^skriver/skrive {ei setning|et setning|a:setning — женский/общий род.} med ordet.", "{Setninga|Setning|f:Конкретное предложение — setninga.} ^er/være for lang.", "Vi ^lærer/lære nye {setninger|setningene|f:После nye без артикля — setninger.} hver dag."]);
  W("A1", "s", "tavle", "f", "ei/en tavle|tavla/tavlen|tavler|tavlene", "доска (школьная)", "Классная доска. Женский род: ei/en tavle, tavla/tavlen.",
    ["Læreren skriver på tavla.", "Учитель пишет на доске."],
    ["Læreren ^skriver/skrive på {tavla|tavle|f:Конкретная доска — tavla.}.", "Det ^henger/henge {ei tavle|et tavle|a:tavle — женский/общий род.} i klasserommet.", "Vi ^ser/se {på tavla|i tavla|p:Смотреть на доску — se på tavla.}."]);
  V("A2", "weak", 2, "undervise|underviser|underviste|har undervist", "преподавать",
    "p: Hun ___ i norsk. (сейчас) | t: I fjor ___ han på en skole i Bergen. (i fjor) | f: Jeg ___ i ti år. (i ti år — до сих пор) | u: Neste år skal hun ___ voksne. (neste år … skal)");
  W("A1", "a", "forskjellig", null, "forskjellig|forskjellig|forskjellige", "разный", "Разный, различный. sk перед j — «ш». Во мн. ч. — forskjellige.",
    ["Vi kommer fra forskjellige land.", "Мы из разных стран."],
    ["Vi ^kommer/komme fra {forskjellige|forskjellig|a:Во мн. ч. — forskjellige.} land.", "Det ^er/være {forskjellig|forskjelligt|s:Без -t в среднем роде.} fra person til person.", "Elevene ^snakker/snakke {forskjellige|forskjelige|s:Правописание: forskjellige.} språk."]);
  W("A2", "a", "muntlig", null, "muntlig|muntlig|muntlige", "устный", "Устный. Пара к skriftlig. g на конце не слышно.",
    ["Vi har muntlig prøve i dag.", "Сегодня у нас устный экзамен."],
    ["Vi ^har/ha {muntlig|muntlige|a:Ед. ч. без артикля — muntlig.} prøve i dag.", "Eksamen ^er/være {muntlig|muntligt|s:Без -t.}.", "Hun ^er/være flink {muntlig|muntlige|f:Наречие — muntlig.}."]);
  W("A2", "a", "skriftlig", null, "skriftlig|skriftlig|skriftlige", "письменный", "Письменный. Пара к muntlig. g на конце не слышно.",
    ["Prøven er skriftlig.", "Экзамен письменный."],
    ["Vi ^skriver/skrive en {skriftlig|skriftlige|a:После en — skriftlig.} oppgave.", "Prøven ^er/være {skriftlig|skriftligt|s:Без -t.}.", "Jeg ^er/være bedre {skriftlig|skriftlige|f:Наречие — skriftlig.} enn muntlig."]);
  V("A1", "weak", 2, "smake|smaker|smakte|har smakt", "пробовать на вкус; иметь вкус",
    "p: Suppen ___ godt. (сейчас) | t: I går ___ vi brunost for første gang. (i går) | f: Jeg ___ aldri sushi. (aldri — опыт) | u: Vil du ___ kaka? (vil)");
  V("A1", "weak", 2, "bake|baker|bakte|har bakt", "печь",
    "p: Mamma ___ brød hver lørdag. (hver lørdag) | t: I går ___ vi boller. (i går) | f: Jeg ___ tre kaker i dag. (i dag — результат) | u: I morgen skal vi ___ pizza. (i morgen … skal)");
  W("A2", "s", "presskanne", "f", "ei/en presskanne|presskanna/presskannen|presskanner|presskannene", "френч-пресс (кофейник)", "Кофейник с поршнем: press + kanne. Женский род: ei/en presskanne.",
    ["Jeg lager kaffe i presskanna.", "Я варю кофе во френч-прессе."],
    ["Jeg ^lager/lage kaffe i {presskanna|presskanne|f:Конкретный кофейник — presskanna.}.", "Vi ^har/ha {en presskanne|et presskanne|a:kanne — женский/общий род.} på kontoret.", "Hun ^kjøper/kjøpe to {presskanner|presskanna|f:После числа — мн. ч.}."]);
  W("A2", "s", "duk", "m", "en duk|duken|duker|dukene", "скатерть", "Скатерть. Ложный друг: не «дух». Мн. ч. duker.",
    ["Vi legger en duk på bordet.", "Мы стелем скатерть на стол."],
    ["Vi ^legger/legge {en duk|et duk|a:duk — общий род.} på bordet.", "{Duken|Duk|f:Конкретная скатерть — duken.} ^er/være hvit.", "Mormor ^har/ha mange fine {duker|duk|f:Мн. ч. — duker.}."]);
  V("A1", "irregular", null, "le|ler|lo|har ledd", "смеяться",
    "p: Barna ___ høyt. (сейчас) | t: I går ___ vi av filmen. (i går) | f: Vi ___ mye i dag. (i dag) | u: Du vil ___ av denne historien. (vil)");
  W("A1", "adv", "lenge", null, null, "долго", "Долго — о времени. О длине — lang. Hvor lenge? — как долго?",
    ["Vi venter lenge.", "Мы долго ждём."],
    ["Vi ^venter/vente {lenge|lang|w:О времени — lenge; lang — о длине.}.", "Hvor {lenge|lang|w:Как долго — hvor lenge.} ^bor/bo du her?", "Hun ^sover/sove {lenge|lengde|w:lengde — длина (сущ.).} i helgene."]);
  X("A1", "Kan du si det en gang til?", "можешь ты сказать это один раз ещё?", "Можешь повторить?", "Вежливо попросить повторить.", "n",
    ["Unnskyld, kan du si det en gang til?", "Простите, можешь повторить?"], [["Jeg hørte ikke. ____?", "Kan du si det en gang til"], ["Unnskyld, ____?", "kan du si det en gang til"], ["– Hun heter Siv. – ____?", "Kan du si det en gang til"]]);
  X("A1", "Det kommer til å bli fint.", "это придёт к тому, чтобы стать хорошим", "Будет хорошо.", "komme til å + инфинитив — прогноз, уверенность в будущем.", "n",
    ["Ikke vær nervøs. Det kommer til å bli fint.", "Не волнуйся. Всё будет хорошо."], [["Ikke vær nervøs. ____.", "Det kommer til å bli fint"], ["Vi får nytt hus. ____!", "Det kommer til å bli fint"], ["– Hvordan blir været i morgen? – ____.", "Det kommer til å bli fint"]]);
  X("A1", "blant annet", "среди другого", "в том числе, среди прочего", "Перед примерами из списка. Сокращение — bl.a.", "n",
    ["Jeg snakker blant annet arabisk og engelsk.", "Я говорю, в том числе, по-арабски и по-английски."], [["Jeg snakker ____ arabisk og engelsk.", "blant annet"], ["På kurset lærer vi ____ grammatikk.", "blant annet"], ["Hun liker ____ å bake og å lese.", "blant annet"]]);
  X("A1", "Blir du med?", "станешь ты с?", "Пойдёшь с нами?", "Пригласить присоединиться.", "n",
    ["Vi går på kino. Blir du med?", "Мы идём в кино. Пойдёшь с нами?"], [["Vi går på kino. ____?", "Blir du med"], ["Jeg skal på tur. ____?", "Blir du med"], ["____ på kafé etter kurset?", "Blir du med"]]);
  X("A1", "Beklager.", "сожалею", "Извините, мне жаль.", "Извинение, когда виноват или когда отказываешь.", "n",
    ["Beklager, jeg kommer for sent.", "Извините, я опаздываю."], [["____, jeg kommer for sent.", "Beklager"], ["____, men jeg har ikke tid.", "Beklager"], ["– Du står på foten min! – Å, ____!", "beklager"]]);
  X("A1", "å ha tid til", "иметь время на", "иметь время на", "ha tid til noe / til å gjøre noe.", "n",
    ["Jeg har ikke tid til å trene.", "У меня нет времени тренироваться."], [["Jeg ____ en kaffe.", "har tid til"], ["Har du ____ å hjelpe meg?", "tid til"], ["Hun ____ trening hver dag.", "har tid til"]]);
  X("A1", "Passer det?", "подходит это?", "Тебе удобно?", "Спросить, удобно ли время или место.", "n",
    ["Jeg kommer klokka fem. Passer det?", "Я приду в пять. Удобно?"], [["Vi kan møtes klokka fem. ____?", "Passer det"], ["Jeg ringer i morgen. ____?", "Passer det"], ["____ for deg på mandag?", "Passer det"]]);
  X("A1", "Vi ses.", "мы видимся", "Увидимся.", "Прощание с тем, кого скоро увидишь.", "c",
    ["Ha det, vi ses!", "Пока, увидимся!"], [["Ha det, ____!", "vi ses"], ["____ i morgen!", "Vi ses"], ["Takk for i dag. ____!", "Vi ses"]]);
  X("A1", "å få besøk", "получить визит", "принимать гостей", "Гости приходят к тебе: Vi får besøk i kveld.", "n",
    ["I helga får vi besøk.", "На выходных к нам придут гости."], [["I helga får vi ____.", "besøk"], ["Vi ____ av foreldrene mine.", "får besøk"], ["Hun liker å ____.", "få besøk"]]);
  X("A1", "Jeg vet ikke.", "я знаю не", "Я не знаю.", "Ответ, когда не знаешь факта (vite).", "n",
    ["– Hvor er nøklene? – Jeg vet ikke.", "— Где ключи? — Не знаю."], [["– Hvor er nøklene? – ____.", "Jeg vet ikke"], ["____ hva det betyr.", "Jeg vet ikke"], ["– Når kommer bussen? – ____.", "Jeg vet ikke"]]);

  /* ================= Kapittel 5 ================= */
  W("A2", "s", "måltid", "n", "et måltid|måltidet|måltider|måltidene", "приём пищи", "Приём пищи: frokost, lunsj, middag. Составное: mål + tid.",
    ["Vi spiser tre måltider om dagen.", "Мы едим три раза в день."],
    ["Frokost ^er/være et viktig {måltid|måltider|f:Один приём пищи — måltid.}.", "Vi ^spiser/spise tre {måltider|måltid|f:После числа — мн. ч.: måltider.} om dagen.", "{Måltidet|Måltid|f:Конкретный приём пищи — måltidet.} ^tar/ta en time."]);
  T("kjokken", "🍳", "сковорода", "stekepanne", "ei/en", "stekepanna/stekepannen", "stekepanner", "stekepannene",
    ["Eggene ligger i ___.", "stekepanna/stekepannen", "определённая форма ед. ч."], ["Vi har tre ___ på kjøkkenet.", "stekepanner", "неопределённая форма мн. ч."]);
  V("A1", "weak", 2, "steke|steker|stekte|har stekt", "жарить",
    "p: Pappa ___ egg hver søndag. (hver søndag) | t: I går ___ vi fisk. (i går) | f: Jeg ___ pannekaker til alle. (результат) | u: I kveld skal jeg ___ kylling. (i kveld … skal)");
  V("A2", "weak", 1, "gjespe|gjesper|gjespet/gjespa/gjespte|har gjespet/har gjespa/har gjespt", "зевать",
    "p: Hvorfor ___ du hele tiden? (hele tiden) | t: Han ___ i hele timen i går. (i går) | f: Jeg ___ fem ganger i dag. (i dag) | u: Du skal ikke ___ i møtet. (skal)");
  W("A1", "a", "sulten", null, "sulten|sultent|sultne", "голодный", "Голодный. Мн. ч. sultne — e выпадает. Jeg er sulten — я хочу есть.",
    ["Jeg er sulten.", "Я голоден."],
    ["Jeg ^er/være {sulten|sultne|a:Один человек — sulten.}.", "Barna ^er/være {sultne|sultene|s:Мн. ч. — sultne (e выпадает).}.", "^Er/Være du {sulten|sultent|a:О человеке — sulten.}?"]);
  W("A1", "a", "tørst", null, "tørst|tørst|tørste", "испытывающий жажду", "Jeg er tørst — хочу пить: прилагательное с være, а не глагол.",
    ["Jeg er tørst.", "Я хочу пить."],
    ["Jeg ^er/være {tørst|tørste|a:Один человек — tørst.}.", "Barna ^er/være {tørste|tørst|a:Мн. ч. — tørste.}.", "^Er/Være du {tørst|tørstig|w:По-норвежски — tørst.}?"]);
  W("A1", "a", "mett", null, "mett|mett|mette", "сытый", "Сытый. Takk, jeg er mett — спасибо, я наелся.",
    ["Takk, jeg er mett.", "Спасибо, я сыт."],
    ["Takk, jeg ^er/være {mett|mette|a:Один человек — mett.}.", "Barna ^er/være {mette|mett|a:Мн. ч. — mette.} nå.", "Etter middagen ^er/være alle {mette|mettet|s:Мн. ч. — mette.}."]);
  W("A1", "a", "ferdig", null, "ferdig|ferdig|ferdige", "готовый, закончивший", "Готов, закончил. Ferdig med — закончить что-то. g не слышно.",
    ["Maten er ferdig.", "Еда готова."],
    ["Jeg ^er/være {ferdig|ferdige|a:Один человек — ferdig.} med leksene.", "Maten ^er/være {ferdig|ferdigt|s:Без -t.}.", "^Er/Være du ferdig {med|på|p:Закончить что-то — ferdig med.} jobben?"]);
  W("A1", "s", "pålegg", "n", "et pålegg|pålegget|pålegg|påleggene/pålegga", "то, что кладут на хлеб", "Всё, что кладут на бутерброд: сыр, колбаса, паштет, варенье. В русском одного слова нет.",
    ["Vi har mye pålegg i kjøleskapet.", "В холодильнике много всего для бутербродов."],
    ["Vi ^har/ha mye {pålegg|pålegger|f:pålegg во мн. ч. не меняется.} i kjøleskapet.", "{Pålegget|Pålegg|f:Конкретное — pålegget.} ^ligger/ligge på bordet.", "Hvilket {pålegg|pålegget|f:После hvilket — неопределённая форма.} ^liker/like du?"]);
  W("A1", "s", "syltetøy", "n", "et syltetøy|syltetøyet|syltetøy|syltetøyene/syltetøya", "варенье, джем", "Варенье, джем. Обычно без артикля.",
    ["Barna elsker syltetøy.", "Дети обожают варенье."],
    ["{Syltetøyet|Syltetøy|f:Конкретное — syltetøyet.} ^står/stå i kjøleskapet.", "Mormor ^lager/lage {syltetøy|syltetøyer|f:Неисчисляемое: syltetøy.} av bær.", "Barna ^elsker/elske {syltetøy|syltetøyen|f:Без определённости — syltetøy.}."]);
  W("A1", "s", "brunost", "m", "en brunost|brunosten|brunoster|brunostene", "коричневый сыр", "Норвежский сладковатый коричневый сыр. Реалия, перевода нет.",
    ["Nordmenn spiser ofte brunost.", "Норвежцы часто едят коричневый сыр."],
    ["Nordmenn ^spiser/spise ofte {brunost|brunoster|f:Неисчисляемое здесь: brunost.} til frokost.", "{Brunosten|Brunost|f:Конкретный сыр — brunosten.} ^er/være søt.", "Jeg ^kjøper/kjøpe {en|et|a:brunost — общий род.} brunost."]);
  W("A2", "s", "leverpostei", "m", "en leverpostei|leverposteien|leverposteier|leverposteiene", "печёночный паштет", "Паштет из печени — частое pålegg. lever + postei.",
    ["Barna liker leverpostei.", "Дети любят печёночный паштет."],
    ["Barna ^liker/like {leverpostei|leverposteier|f:Неисчисляемое: leverpostei.} på brødet.", "{Leverposteien|Leverpostei|f:Конкретный паштет — leverposteien.} ^står/stå i kjøleskapet.", "Hun ^kjøper/kjøpe {leverpostei|leverpostej|s:Правописание: leverpostei.} i butikken."]);
  W("A1", "s", "knekkebrød", "n", "et knekkebrød|knekkebrødet|knekkebrød|knekkebrødene/knekkebrøda", "хрустящий хлебец", "Хрустящий хлебец: knekke + brød. Мн. ч. без окончания.",
    ["Jeg spiser to knekkebrød til lunsj.", "Я ем два хлебца на обед."],
    ["Jeg ^spiser/spise to {knekkebrød|knekkebrøder|f:Во мн. ч. не меняется.} til lunsj.", "{Knekkebrødet|Knekkebrød|f:Конкретный хлебец — knekkebrødet.} ^er/være sprøtt.", "^Vil/Viller du ha {et|en|a:knekkebrød — средний род.} knekkebrød?"]);
  W("A2", "a", "travel", null, "travel|travelt|travle", "занятой", "Занятой. Ложный друг (англ. travel). Мн. ч. travle.",
    ["Jeg er veldig travel i dag.", "Я сегодня очень занят."],
    ["Jeg ^er/være veldig {travel|travle|a:Один человек — travel.} i dag.", "Foreldrene ^er/være {travle|travele|s:Мн. ч. — travle.}.", "Det ^er/være en {travel|travelt|a:dag — общий род: en travel dag.} dag."]);
  W("A2", "s", "oppvaskmaskin", "m", "en oppvaskmaskin|oppvaskmaskinen|oppvaskmaskiner|oppvaskmaskinene", "посудомоечная машина", "Посудомойка: oppvask (мытьё посуды) + maskin.",
    ["Oppvaskmaskinen er full.", "Посудомойка полная."],
    ["Vi ^har/ha {en|et|a:oppvaskmaskin — общий род.} oppvaskmaskin.", "{Oppvaskmaskinen|Oppvaskmaskin|f:Конкретная машина — oppvaskmaskinen.} ^er/være full.", "Jeg ^setter/sette koppene {i|på|p:Внутрь — i oppvaskmaskinen.} oppvaskmaskinen."]);
  W("A1", "s", "kjøleskap", "n", "et kjøleskap|kjøleskapet|kjøleskap|kjøleskapene/kjøleskapa", "холодильник", "Холодильник. kj — мягкое «хь». Средний род, мн. ч. без окончания.",
    ["Melka står i kjøleskapet.", "Молоко стоит в холодильнике."],
    ["Melka ^står/stå {i|på|p:Внутри — i kjøleskapet.} kjøleskapet.", "Vi ^trenger/trenge {et|en|a:kjøleskap — средний род.} nytt kjøleskap.", "{Kjøleskapet|Kjøleskap|f:Конкретный холодильник — kjøleskapet.} ^er/være tomt."]);
  V("A1", "weak", 1, "hente|henter|hentet/henta|har hentet/har henta", "забирать, заходить за",
    "p: Jeg ___ barna i barnehagen hver dag. (hver dag) | t: I går ___ han pakken. (i går) | f: Hun ___ maten allerede. (allerede) | u: Kan du ___ meg? (kan)");
  V("A1", "strong", null, "gråte|gråter|gråt|har grått", "плакать",
    "p: Babyen ___ nå. (nå) | t: I går ___ hun hele kvelden. (i går) | f: Han ___ ikke på mange år. (på mange år) | u: Du skal ikke ___. (skal)");
  V("A1", "weak", 2, "leke|leker|lekte|har lekt", "играть (о детях)",
    "p: Barna ___ ute hver dag. (hver dag) | t: I går ___ de i snøen. (i går) | f: De ___ hele dagen. (hele dagen) | u: Etterpå skal vi ___ i parken. (skal)");
  W("A2", "s", "eventyr", "n", "et eventyr|eventyret|eventyr|eventyrene/eventyra", "сказка; приключение", "Сказка или приключение. Средний род, мн. ч. без окончания.",
    ["Bestemor leser et eventyr for barna.", "Бабушка читает детям сказку."],
    ["Bestemor ^leser/lese {et|en|a:eventyr — средний род.} eventyr for barna.", "Barna ^liker/like norske {eventyr|eventyrer|f:Мн. ч. без окончания: eventyr.}.", "{Eventyret|Eventyr|f:Конкретная сказка — eventyret.} ^handler/handle om tre bukker."]);
  V("A2", "strong", null, "skjære|skjærer|skar|har skåret", "резать",
    "p: Jeg ___ brødet nå. (nå) | t: I går ___ hun seg i fingeren. (i går) | f: Han ___ alle grønnsakene. (результат) | u: Kan du ___ løken? (kan)");
  T("mat", "🥦", "овощ; овощи", "grønnsak", "en", "grønnsaken", "grønnsaker", "grønnsakene",
    ["Barna spiser ikke ___.", "grønnsaker", "неопределённая форма мн. ч."], ["Vi vasker ___ før middag.", "grønnsakene", "определённая форма мн. ч."]);
  W("A1", "s", "kollega", "m", "en kollega|kollegaen|kolleger/kollegaer|kollegene/kollegaene", "коллега", "Коллега. Две нормы мн. ч.: kolleger и kollegaer.",
    ["Hun er en hyggelig kollega.", "Она приятная коллега."],
    ["Hun ^er/være {en|et|a:kollega — общий род.} hyggelig kollega.", "Jeg ^spiser/spise lunsj med {kollegaene|kollegaen|a:Многие коллеги — мн. ч.} mine.", "Vi ^har/ha mange nye {kolleger|kollega|f:Мн. ч. — kolleger/kollegaer.}."]);
  W("A2", "a", "effektiv", null, "effektiv|effektivt|effektive", "эффективный", "Эффективный. Наречие — effektivt.",
    ["Hun jobber effektivt.", "Она работает эффективно."],
    ["Hun ^er/være veldig {effektiv|effektive|a:Один человек — effektiv.}.", "Det ^er/være en {effektiv|effektivt|a:metode — общий род.} metode.", "Vi ^jobber/jobbe {effektivt|effektiv|f:Наречие — effektivt.}."]);
  W("A2", "s", "kaos", "n", "et kaos|kaoset|-|-", "хаос", "Хаос, беспорядок. Средний род, без мн. ч.",
    ["Det er kaos på kjøkkenet.", "На кухне хаос."],
    ["Det ^er/være {kaos|kaoset|f:Здесь без артикля: Det er kaos.} på kjøkkenet.", "{Kaoset|Kaos|f:Конкретный хаос — kaoset.} ^er/være stort.", "Barna ^lager/lage {kaos|kaoser|f:kaos не имеет мн. ч.}."]);
  X("A1", "i godt humør", "в хорошем юморе", "в хорошем настроении", "være i godt humør — быть в хорошем настроении. humør ≠ «юмор».", "n",
    ["Sjefen er i godt humør i dag.", "Начальник сегодня в хорошем настроении."], [["Hun er ____ i dag.", "i godt humør"], ["Etter ferien er alle ____.", "i godt humør"], ["Er du ____?", "i godt humør"]]);
  X("A1", "Vent litt.", "подожди немного", "Подожди минутку.", "Попросить подождать.", "n",
    ["Vent litt, jeg kommer!", "Подожди, иду!"], [["____, jeg er snart ferdig.", "Vent litt"], ["____! Jeg finner ikke nøklene.", "Vent litt"], ["– Kan vi gå? – ____.", "Vent litt"]]);
  X("A1", "ved siden av", "у стороны от", "рядом с", "Положение рядом: ved siden av bordet.", "n",
    ["Stolen står ved siden av bordet.", "Стул стоит рядом со столом."], [["Lampen står ____ senga.", "ved siden av"], ["Hun sitter ____ meg.", "ved siden av"], ["Butikken ligger ____ banken.", "ved siden av"]]);
  X("A2", "å ha dårlig tid", "иметь плохое время", "торопиться, не иметь времени", "Когда времени мало: Jeg har dårlig tid.", "n",
    ["Beklager, jeg har dårlig tid i dag.", "Извини, у меня сегодня мало времени."], [["Jeg ____ i dag.", "har dårlig tid"], ["Om morgenen har vi alltid ____.", "dårlig tid"], ["Hun løper fordi hun ____.", "har dårlig tid"]]);
  X("A1", "å kle på seg", "одевать на себя", "одеваться", "Возвратный: jeg kler på meg, barna kler på seg.", "n",
    ["Barna kler på seg.", "Дети одеваются."], [["Jeg ____ og går ut.", "kler på meg"], ["Barna ____ selv.", "kler på seg"], ["Du må ____ nå.", "kle på deg"]]);
  X("A1", "å være sur", "быть кислым", "быть не в духе, дуться", "sur — и «кислый», и «недовольный».", "c",
    ["Hvorfor er du sur?", "Почему ты дуешься?"], [["Han ____ i dag.", "er sur"], ["Ikke ____!", "vær sur"], ["Hvorfor er du så ____?", "sur"]]);
  X("A1", "til slutt", "к концу", "в конце концов, наконец", "Последний шаг в рассказе. После него V2: Til slutt drikker vi kaffe.", "n",
    ["Til slutt drikker vi kaffe.", "В конце мы пьём кофе."], [["____ vasker vi opp.", "Til slutt"], ["Først spiser vi, og ____ rydder vi.", "til slutt"], ["____ forstår jeg alt.", "Til slutt"]]);
  X("A2", "å jobbe turnus", "работать по турнусу", "работать посменно", "Сменная работа — в больнице, на транспорте.", "n",
    ["Sykepleiere jobber turnus.", "Медсёстры работают посменно."], [["Hun ____ på sykehuset.", "jobber turnus"], ["Liker du å ____?", "jobbe turnus"], ["Vi ____ og har fri på ulike dager.", "jobber turnus"]]);
  X("A2", "å få ros", "получить похвалу", "получить похвалу", "ros — похвала: få ros for noe.", "n",
    ["Hun får ros for arbeidet.", "Её хвалят за работу."], [["Barna ____ av læreren.", "får ros"], ["Jeg ____ for maten.", "får ros"], ["Det er godt å ____.", "få ros"]]);

  /* ================= Kapittel 6 ================= */
  W("A1", "det", "denne – dette – disse", null, "denne|dette|disse", "этот / это / эти", "Указательное: denne — общий род (denne bilen), dette — средний (dette huset), disse — мн. ч. (disse bilene). После него — определённая форма.",
    ["Denne jakka er fin.", "Эта куртка красивая."],
    ["{Denne|Dette|a:jakke — общий/женский род: denne.} jakka ^er/være fin.", "{Dette|Denne|a:hus — средний род: dette.} huset ^er/være stort.", "{Disse|Denne|a:Мн. ч. — disse.} skoene ^koster/koste mye."]);
  T("klaer", "🧥", "пальто", "kåpe", "ei/en", "kåpa/kåpen", "kåper", "kåpene",
    ["Hun henger ___ i gangen.", "kåpa/kåpen", "определённая форма ед. ч."], ["Butikken selger mange ___.", "kåper", "неопределённая форма мн. ч."]);
  W("A1", "s", "skjørt", "n", "et skjørt|skjørtet|skjørt|skjørtene/skjørta", "юбка", "Юбка. skj — «ш». Средний род, мн. ч. без окончания.",
    ["Hun kjøper et nytt skjørt.", "Она покупает новую юбку."],
    ["Hun ^kjøper/kjøpe {et|en|a:skjørt — средний род.} nytt skjørt.", "{Skjørtet|Skjørt|f:Конкретная юбка — skjørtet.} ^er/være for kort.", "Butikken ^har/ha mange {skjørt|skjørter|f:Мн. ч. без окончания: skjørt.}."]);
  W("A1", "s", "solbriller", null, { "ubestemt flertall": "solbriller", "bestemt flertall": "solbrillene" }, "солнечные очки", "Солнечные очки — только во мн. ч., как и briller.",
    ["Jeg trenger nye solbriller.", "Мне нужны новые солнечные очки."],
    ["Jeg ^trenger/trenge nye {solbriller|solbrille|f:Очки — мн. ч.: solbriller.}.", "Hvor ^er/være {solbrillene|solbrillen|f:Конкретные очки — solbrillene (мн. ч.).}?", "{Solbrillene|Solbrillerne|s:Опр. форма — solbrillene.} ^ligger/ligge i bilen."]);
  V("A2", "weak", 1, "ønske|ønsker|ønsket/ønska|har ønsket/har ønska", "хотеть (в подарок), желать себе (ønske seg)",
    "p: Hva ___ du deg til bursdagen? (сейчас) | t: I fjor ___ hun seg en sykkel. (i fjor) | f: Jeg ___ meg dette lenge. (lenge) | u: Du kan ___ deg hva du vil. (kan)", "verb-oenske-seg");
  W("A1", "s", "kø", "m", "en kø|køen|køer|køene", "очередь", "Очередь. Stå i kø — стоять в очереди.",
    ["Vi står i kø.", "Мы стоим в очереди."],
    ["Vi ^står/stå {i kø|på kø|p:Стоять в очереди — stå i kø.}.", "{Køen|Kø|f:Конкретная очередь — køen.} ^er/være lang.", "Det ^er/være lange {køer|kø|f:Мн. ч. — køer.} i butikken."]);
  W("A1", "s", "tilbud", "n", "et tilbud|tilbudet|tilbud|tilbudene/tilbuda", "предложение; скидка", "Предложение, акция. På tilbud — со скидкой.",
    ["Kaffen er på tilbud.", "Кофе продаётся со скидкой."],
    ["Kaffen ^er/være {på tilbud|i tilbud|p:Со скидкой — på tilbud.} i dag.", "Butikken ^har/ha mange {tilbud|tilbuder|f:Мн. ч. без окончания.}.", "{Tilbudet|Tilbud|f:Конкретное предложение — tilbudet.} ^gjelder/gjelde til fredag."]);
  W("A1", "a", "fornøyd", null, "fornøyd|fornøyd|fornøyde", "довольный", "Довольный: fornøyd med noe.",
    ["Jeg er fornøyd med jobben.", "Я доволен работой."],
    ["Jeg ^er/være {fornøyd|fornøyde|a:Один человек — fornøyd.} med jobben.", "Kundene ^er/være {fornøyde|fornøyd|a:Мн. ч. — fornøyde.}.", "^Er/Være du fornøyd {med|på|p:Доволен чем — fornøyd med.} kjolen?"]);
  W("A1", "a", "kjedelig", null, "kjedelig|kjedelig|kjedelige", "скучный", "Скучный. kj — «хь», g не слышно.",
    ["Filmen er kjedelig.", "Фильм скучный."],
    ["Filmen ^er/være {kjedelig|kjedeligt|s:Без -t.}.", "Det ^er/være {kjedelig|kjedelige|a:Det er … — без -e.} å vente.", "Vi ^har/ha {kjedelige|kjedelig|a:Мн. ч. — kjedelige.} timer i dag."]);
  V("A2", "weak", 1, "kikke|kikker|kikket/kikka|har kikket/har kikka", "смотреть, глянуть",
    "p: Jeg bare ___. (сейчас, в магазине) | t: I går ___ vi på kjoler. (i går) | f: Hun ___ i katalogen allerede. (allerede) | u: Vil du ___ på bildene? (vil)");
  V("A1", "weak", 1, "koste|koster|kostet/kosta|har kostet/har kosta", "стоить",
    "p: Hva ___ denne jakka? (сейчас) | t: Billetten ___ 300 kroner i fjor. (i fjor) | f: Reparasjonen ___ mye. (результат) | u: Det vil ___ mye. (vil)");
  W("A1", "s", "størrelse", "m", "en størrelse|størrelsen|størrelser|størrelsene", "размер", "Размер одежды, обуви. Hvilken størrelse? — какой размер?",
    ["Hvilken størrelse bruker du?", "Какой у тебя размер?"],
    ["Hvilken {størrelse|størrelsen|f:После hvilken — неопределённая форма.} ^bruker/bruke du?", "{Størrelsen|Størrelse|f:Конкретный размер — størrelsen.} ^passer/passe ikke.", "Butikken ^har/ha alle {størrelser|størrelse|f:Мн. ч. — størrelser.}."]);
  V("A1", "weak", 1, "passe|passer|passet/passa|har passet/har passa", "подходить; присматривать",
    "p: Buksa ___ godt. (сейчас) | t: Skoene ___ ikke i går. (i går) | f: Hun ___ barna hele dagen. (hele dagen) | u: Kan du ___ på sekken min? (kan)");
  W("A2", "s", "prøverom", "n", "et prøverom|prøverommet|prøverom|prøverommene/prøveromma", "примерочная", "Примерочная: prøve + rom. В опр. форме двойное m: prøverommet.",
    ["Prøverommet er der borte.", "Примерочная вон там."],
    ["{Prøverommet|Prøverom|f:Конкретная примерочная — prøverommet.} ^er/være der borte.", "Butikken ^har/ha tre {prøverom|prøverommer|f:Мн. ч. без окончания.}.", "Hun ^går/gå {inn i|på|p:В примерочную — inn i prøverommet.} prøverommet."]);
  V("A1", "irregular", null, "synes|synes|syntes|har syntes", "считать (о мнении)",
    "p: Hva ___ du om filmen? (сейчас — мнение) | t: Jeg ___ at kurset var bra. (прошлое мнение) | f: Jeg ___ alltid at hun er flink. (alltid) | u: Du kommer til å ___ at det er gøy. (kommer til å)");
  W("A1", "a", "billig", null, "billig|billig|billige", "дешёвый", "Дешёвый. g не слышно. Мн. ч. billige.",
    ["Brødet er billig her.", "Хлеб здесь дешёвый."],
    ["Brødet ^er/være {billig|billigt|s:Без -t.} her.", "Vi ^kjøper/kjøpe {billige|billig|a:Мн. ч. — billige.} klær.", "Det ^er/være en {billig|billige|a:После en — billig.} butikk."]);
  W("A2", "s", "ferskvaredisk", "m", "en ferskvaredisk|ferskvaredisken|ferskvaredisker|ferskvarediskene", "прилавок со свежими продуктами", "Прилавок с мясом, рыбой, сыром на развес: fersk + vare + disk.",
    ["Fisken ligger i ferskvaredisken.", "Рыба лежит на прилавке со свежими продуктами."],
    ["Fisken ^ligger/ligge i {ferskvaredisken|ferskvaredisk|f:Конкретный прилавок — ferskvaredisken.}.", "Butikken ^har/ha {en|et|a:disk — общий род.} stor ferskvaredisk.", "Han ^jobber/jobbe {i|på|p:За прилавком работают i ferskvaredisken.} ferskvaredisken."]);
  W("A1", "s", "kunde", "m", "en kunde|kunden|kunder|kundene", "клиент, покупатель", "Клиент, покупатель в магазине.",
    ["Kunden betaler i kassa.", "Покупатель платит на кассе."],
    ["{Kunden|Kunde|f:Конкретный клиент — kunden.} ^betaler/betale i kassa.", "Butikken ^har/ha mange {kunder|kunde|f:Мн. ч. — kunder.}.", "Hun ^hjelper/hjelpe {en|et|a:kunde — общий род.} kunde."]);
  W("A2", "s", "kilopris", "m", "en kilopris|kiloprisen|kilopriser|kiloprisene", "цена за килограмм", "Цена за килограмм: kilo + pris.",
    ["Kiloprisen står på skiltet.", "Цена за кило указана на табличке."],
    ["{Kiloprisen|Kilopris|f:Конкретная цена — kiloprisen.} ^står/stå på skiltet.", "Hva ^er/være {kiloprisen|kilopris|f:Здесь определённая форма.} på epler?", "Vi ^sammenligner/sammenligne {kilopriser|kilopris|f:Мн. ч. — kilopriser.}."]);
  W("A1", "s", "oppskrift", "f", "ei/en oppskrift|oppskrifta/oppskriften|oppskrifter|oppskriftene", "рецепт", "Кулинарный рецепт. Рецепт врача — resept.",
    ["Jeg følger oppskrifta.", "Я готовлю по рецепту."],
    ["Jeg ^følger/følge {oppskrifta|oppskrift|f:Конкретный рецепт — oppskrifta.}.", "Mormor ^har/ha mange gode {oppskrifter|oppskrift|f:Мн. ч. — oppskrifter.}.", "Hun ^skriver/skrive {ei oppskrift|et oppskrift|a:oppskrift — женский/общий род.} til meg."]);
  W("A2", "s", "ildfast form", "f", "ei/en ildfast form|den ildfaste forma/den ildfaste formen|ildfaste former|de ildfaste formene", "жаропрочная форма", "Форма для запекания в духовке: ildfast — «огнеупорная». Прилагательное + существительное.",
    ["Legg fisken i ei ildfast form.", "Положи рыбу в жаропрочную форму."],
    ["Jeg ^legger/legge fisken i {ei ildfast form|et ildfast form|a:form — женский/общий род.}.", "Vi ^har/ha to {ildfaste former|ildfast former|a:Во мн. ч. — ildfaste former.}.", "Hun ^vasker/vaske {den ildfaste forma|den ildfast forma|f:После den — ildfaste.}."]);
  V("A2", "weak", 2, "oppbevare|oppbevarer|oppbevarte|har oppbevart", "хранить",
    "p: Vi ___ melka i kjøleskapet. (обычно) | t: Han ___ papirene i en eske. (раньше) | f: Jeg ___ alle kvitteringene. (результат) | u: Du skal ___ maten kaldt. (skal)");
  W("A2", "s", "arbeidsoppgave", "f", "ei/en arbeidsoppgave|arbeidsoppgava/arbeidsoppgaven|arbeidsoppgaver|arbeidsoppgavene", "рабочая задача", "Задача, обязанность на работе: arbeid + s + oppgave.",
    ["Jeg har mange arbeidsoppgaver.", "У меня много рабочих задач."],
    ["Jeg ^har/ha mange {arbeidsoppgaver|arbeidsoppgave|f:Мн. ч. — arbeidsoppgaver.}.", "{Arbeidsoppgavene|Arbeidsoppgaver|f:Конкретные задачи — arbeidsoppgavene.} ^er/være varierte.", "Hun ^får/få {ei ny arbeidsoppgave|et nytt arbeidsoppgave|a:oppgave — женский/общий род.}."]);
  W("A2", "s", "ansvar", "n", "et ansvar|ansvaret|-|-", "ответственность", "Ответственность. Ha ansvar for — отвечать за.",
    ["Hun har ansvar for kassa.", "Она отвечает за кассу."],
    ["Hun ^har/ha ansvar {for|på|p:Отвечать за — ha ansvar for.} kassa.", "{Ansvaret|Ansvar|f:Конкретная ответственность — ansvaret.} ^er/være stort.", "Det ^er/være {mitt|min|a:ansvar — средний род: mitt.} ansvar."]);
  W("A1", "a", "viktig", null, "viktig|viktig|viktige", "важный", "Важный. g не слышно. Мн. ч. viktige.",
    ["Det er viktig å lære norsk.", "Важно учить норвежский."],
    ["Det ^er/være {viktig|viktigt|s:Без -t.} å lære norsk.", "Vi ^har/ha {viktige|viktig|a:Мн. ч. — viktige.} oppgaver.", "Det ^er/være et {viktig|viktige|a:После et — viktig.} møte."]);
  W("A1", "s", "spørsmål", "n", "et spørsmål|spørsmålet|spørsmål|spørsmålene/spørsmåla", "вопрос", "Вопрос. Мн. ч. без окончания. Задать вопрос — stille et spørsmål.",
    ["Har du et spørsmål?", "У тебя есть вопрос?"],
    ["^Har/Ha du {et|en|a:spørsmål — средний род.} spørsmål?", "Jeg ^har/ha to {spørsmål|spørsmåler|f:Мн. ч. без окончания.}.", "{Spørsmålet|Spørsmål|f:Конкретный вопрос — spørsmålet.} ^er/være vanskelig."]);
  V("A1", "weak", 2, "svare|svarer|svarte|har svart", "отвечать",
    "p: Hun ___ alltid på e-poster. (alltid) | t: I går ___ jeg på alle spørsmålene. (i går) | f: Han ___ ikke ennå. (ennå) | u: Jeg skal ___ i morgen. (i morgen … skal)");
  X("A1", "Trenger dere hjelp?", "нуждаетесь вы помощь?", "Вам помочь?", "Вопрос продавца покупателям. Одному — Trenger du hjelp?", "n",
    ["Hei! Trenger dere hjelp?", "Здравствуйте! Вам помочь?"], [["Hei! ____?", "Trenger dere hjelp"], ["____ med noe?", "Trenger dere hjelp"], ["– ____? – Nei takk, vi bare kikker.", "Trenger dere hjelp"]]);
  X("A1", "å være på salg", "быть на продаже", "продаваться со скидкой", "på salg — на распродаже.", "n",
    ["Skoene er på salg.", "Обувь продаётся со скидкой."], [["Jakkene ____ i dag.", "er på salg"], ["Er denne kjolen ____?", "på salg"], ["Alt ____ i januar.", "er på salg"]]);
  X("A1", "Den passer akkurat.", "она подходит точно", "Сидит как раз.", "О размере одежды. О слове среднего рода — Det passer akkurat.", "n",
    ["Jakka? Den passer akkurat.", "Куртка? Сидит как раз."], [["Jakka? ____.", "Den passer akkurat"], ["Jeg tar denne. ____!", "Den passer akkurat"], ["– Er buksa for stor? – Nei, ____.", "den passer akkurat"]]);
  X("A1", "Skal det være noe mer?", "должно это быть что-то ещё?", "Что-нибудь ещё?", "Вопрос продавца у кассы.", "n",
    ["Skal det være noe mer? – Nei takk.", "Что-нибудь ещё? — Нет, спасибо."], [["____? – Nei, det var alt.", "Skal det være noe mer"], ["To brød. ____?", "Skal det være noe mer"], ["– Takk. ____? – Ja, en kaffe.", "Skal det være noe mer"]]);
  X("A1", "Jeg er ikke helt sikker.", "я не совсем уверен", "Я не совсем уверен.", "Смягчить ответ, когда сомневаешься.", "n",
    ["Jeg er ikke helt sikker på størrelsen.", "Я не совсем уверен насчёт размера."], [["– Er det riktig? – ____.", "Jeg er ikke helt sikker"], ["____ på størrelsen.", "Jeg er ikke helt sikker"], ["– Kommer hun? – ____.", "Jeg er ikke helt sikker"]]);
  X("A1", "til sammen", "к вместе", "всего, вместе", "Итог суммы или количества: Det blir 200 kroner til sammen.", "n",
    ["Det blir 200 kroner til sammen.", "Всего 200 крон."], [["Det blir 150 kroner ____.", "til sammen"], ["Vi er ti personer ____.", "til sammen"], ["Hvor mye koster det ____?", "til sammen"]]);
  X("A1", "Gå rett fram.", "иди прямо вперёд", "Идите прямо.", "Объяснить дорогу. fram — вперёд.", "n",
    ["Gå rett fram og ta til venstre.", "Идите прямо и поверните налево."], [["____, så ser du butikken.", "Gå rett fram"], ["____ til lyskrysset.", "Gå rett fram"], ["– Hvor er stasjonen? – ____.", "Gå rett fram"]]);
  X("A1", "Bare hyggelig.", "только приятно", "Не за что.", "Ответ на «спасибо».", "n",
    ["– Takk for hjelpen! – Bare hyggelig.", "— Спасибо за помощь! — Не за что."], [["– Takk for hjelpen! – ____.", "Bare hyggelig"], ["– Tusen takk! – ____!", "Bare hyggelig"], ["– Takk for maten. – ____.", "Bare hyggelig"]]);
  X("A2", "å få opplæring", "получить обучение", "пройти обучение (на работе)", "Обучение новому сотруднику: få opplæring i noe.", "n",
    ["Nye ansatte får opplæring.", "Новые сотрудники проходят обучение."], [["Nye ansatte ____ den første uka.", "får opplæring"], ["Jeg ____ i kassa.", "får opplæring"], ["Alle må ____.", "få opplæring"]]);
  X("A1", "et godt råd", "хороший совет", "хороший совет", "Дать совет — gi et råd.", "n",
    ["Hun gir meg et godt råd.", "Она даёт мне хороший совет."], [["Hun gir meg ____.", "et godt råd"], ["Har du ____ til meg?", "et godt råd"], ["Takk for ____!", "et godt råd"]]);
  X("A1", "for eksempel", "для примера", "например", "Сокращение — f.eks.", "n",
    ["Jeg liker frukt, for eksempel epler.", "Я люблю фрукты, например яблоки."], [["Jeg liker frukt, ____ epler.", "for eksempel"], ["Vi kan møtes, ____ på fredag.", "for eksempel"], ["____ kan du ta bussen.", "For eksempel"]]);

  /* ================= Kapittel 7 ================= */
  W("A2", "s", "bolig", "m", "en bolig|boligen|boliger|boligene", "жильё", "Любое жильё: квартира, дом. Официальное слово.",
    ["Det er vanskelig å finne bolig i Oslo.", "В Осло трудно найти жильё."],
    ["Vi ^leter/lete etter {en|et|a:bolig — общий род.} ny bolig.", "{Boligen|Bolig|f:Конкретное жильё — boligen.} ^ligger/ligge sentralt.", "{Boliger|Bolig|f:Мн. ч. — boliger.} ^koster/koste mye i byen."]);
  W("A2", "s", "lokalavis", "f", "ei/en lokalavis|lokalavisa/lokalavisen|lokalaviser|lokalavisene", "местная газета", "Местная газета: lokal + avis.",
    ["Jeg leser lokalavisa.", "Я читаю местную газету."],
    ["Jeg ^leser/lese {lokalavisa|lokalavis|f:Конкретная газета — lokalavisa.} hver dag.", "Byen ^har/ha {ei lokalavis|et lokalavis|a:avis — женский/общий род.}.", "Annonsen ^står/stå {i|på|p:В газете — i lokalavisa.} lokalavisa."]);
  V("A1", "weak", 1, "feire|feirer|feiret/feira|har feiret/har feira", "праздновать",
    "p: Vi ___ bursdagen hjemme. (обычно) | t: I fjor ___ vi 17. mai i Oslo. (i fjor) | f: Vi ___ jul i Norge tre ganger. (опыт) | u: I morgen skal vi ___. (i morgen … skal)");
  W("A1", "s", "etasje", "m", "en etasje|etasjen|etasjer|etasjene", "этаж", "Этаж. Первый этаж — første etasje. sj — «ш».",
    ["Jeg bor i tredje etasje.", "Я живу на третьем этаже."],
    ["Jeg ^bor/bo {i|på|p:На этаже — i tredje etasje.} tredje etasje.", "Huset ^har/ha to {etasjer|etasje|f:Мн. ч. — etasjer.}.", "Kontoret ^ligger/ligge i {første|en|f:Порядковое: første etasje.} etasje."]);
  T("byen", "🛗", "лифт", "heis", "en", "heisen", "heiser", "heisene",
    ["Vi tar ___ til femte etasje.", "heisen", "определённая форма ед. ч."], ["Bygget har to ___.", "heiser", "неопределённая форма мн. ч."]);
  W("A1", "adv", "endelig", null, null, "наконец", "Наконец. В начале предложения — V2: Endelig er det helg!",
    ["Endelig er det helg!", "Наконец выходные!"],
    ["Endelig ^er/være {det|den|w:Безличное — det.} helg!", "Hun ^har/ha endelig {fått|få|f:После har — причастие: fått.} jobb.", "Endelig ^kommer/komme {bussen|buss|f:Конкретный автобус — bussen.}."]);
  W("A1", "prep", "utenfor", null, null, "снаружи, за пределами", "Снаружи, перед, за пределами: utenfor huset — перед домом, utenfor byen — за городом.",
    ["Bilen står utenfor huset.", "Машина стоит перед домом."],
    ["Bilen ^står/stå {utenfor|uttenfor|s:Правописание: utenfor.} huset.", "Vi ^bor/bo litt {utenfor|ute|w:За городом — utenfor byen.} byen.", "Det ^er/være {kaldt|kald|a:Det er — средний род: kaldt.} utenfor."]);
  W("A2", "s", "parkeringsbot", "f", "ei/en parkeringsbot|parkeringsbota/parkeringsboten|parkeringsbøter|parkeringsbøtene", "штраф за парковку", "Штраф за парковку. Мн. ч. с перегласовкой: bøter.",
    ["Jeg får ei parkeringsbot.", "Я получаю штраф за парковку."],
    ["Jeg ^får/få {ei parkeringsbot|et parkeringsbot|a:bot — женский/общий род.}.", "Han ^har/ha tre {parkeringsbøter|parkeringsboter|f:Мн. ч. — bøter (перегласовка).}.", "{Parkeringsbota|Parkeringsbot|f:Конкретный штраф — parkeringsbota.} ^koster/koste 600 kroner."]);
  W("A1", "s", "regel", "m", "en regel|regelen|regler|reglene", "правило", "Правило. Мн. ч. regler — e выпадает.",
    ["Det er mange regler i borettslaget.", "В жилищном кооперативе много правил."],
    ["Vi ^har/ha mange {regler|regeler|f:Мн. ч. — regler.}.", "{Regelen|Regel|f:Конкретное правило — regelen.} ^er/være enkel.", "Du ^må/måer følge {reglene|regelene|f:Опр. мн. ч. — reglene.}."]);
  V("A2", "weak", 1, "spleise|spleiser|spleiset/spleisa/spleiste|har spleiset/har spleisa/har spleist", "скинуться (деньгами)",
    "p: Vi ___ på en gave. (сейчас) | t: I fjor ___ vi på en ny TV. (i fjor) | f: Kollegaene ___ på blomster. (результат) | u: Skal vi ___ på taxien? (skal)");
  W("A2", "s", "halvparten", null, { "bestemt entall": "halvparten" }, "половина", "Половина — всегда в определённой форме: halvparten av.",
    ["Halvparten av klassen er syk.", "Половина класса болеет."],
    ["{Halvparten|Halvpart|f:Всегда определённая форма: halvparten.} av klassen ^er/være syk.", "Jeg ^betaler/betale {halvparten|en halvpart|f:Говорят halvparten.}.", "Vi ^deler/dele regningen, {halvparten|halve|w:Половина — halvparten.} hver."]);
  W("A1", "s", "leilighet", "m", "en leilighet|leiligheten|leiligheter|leilighetene", "квартира", "Квартира. Трудное написание: lei-lig-het.",
    ["Vi bor i en leilighet.", "Мы живём в квартире."],
    ["Vi ^bor/bo i {en|et|a:leilighet — общий род.} leilighet.", "{Leiligheten|Leilighet|f:Конкретная квартира — leiligheten.} ^har/ha tre rom.", "Det ^er/være mange {leiligheter|leilighet|f:Мн. ч. — leiligheter.} i bygget."]);
  W("A2", "s", "kvadratmeter", "m", "en kvadratmeter|kvadratmeteren|kvadratmeter|kvadratmeterne", "квадратный метр", "Квадратный метр, m². Мн. ч. без окончания: 60 kvadratmeter.",
    ["Leiligheten er 60 kvadratmeter.", "Квартира 60 квадратных метров."],
    ["Leiligheten ^er/være 60 {kvadratmeter|kvadratmetere|f:После числа без окончания: kvadratmeter.}.", "Prisen ^er/være 50 000 kroner per {kvadratmeter|kvadratmetere|f:Ед. ч.: per kvadratmeter.}.", "Huset ^har/ha 120 {kvadratmeter|kvadratmeteren|f:После числа — неопределённая форма.}."]);
  W("A1", "a", "koselig", null, "koselig|koselig|koselige", "уютный", "Уютный, приятный — от kos. g не слышно.",
    ["Leiligheten er koselig.", "Квартира уютная."],
    ["Leiligheten ^er/være {koselig|koseligt|s:Без -t.}.", "Vi ^har/ha {koselige|koselig|a:Мн. ч. — koselige.} naboer.", "Det ^er/være en {koselig|koselige|a:После en — koselig.} kafé."]);
  V("A2", "irregular", null, "trives|trives|trivdes|har trivdes", "хорошо себя чувствовать (где-то)",
    "p: Jeg ___ godt i Norge. (сейчас) | t: Hun ___ ikke på den gamle jobben. (раньше) | f: Vi ___ her i mange år. (до сих пор) | u: Du kommer til å ___ her. (kommer til å)");
  W("A2", "s", "husleie", "f", "ei/en husleie|husleia/husleien|husleier|husleiene", "квартплата", "Плата за аренду жилья: hus + leie.",
    ["Husleia er høy.", "Квартплата высокая."],
    ["{Husleia|Husleie|f:Конкретная плата — husleia.} ^er/være høy.", "Vi ^betaler/betale {husleie|husleier|f:Здесь ед. ч.: betale husleie.} hver måned.", "Hun ^deler/dele husleia {med|til|p:Делить с кем — med.} venninna si."]);
  V("A1", "weak", 4, "leie|leier|leide|har leid", "снимать, арендовать",
    "p: Vi ___ en leilighet i sentrum. (сейчас) | t: I fjor ___ de en hytte. (i fjor) | f: Jeg ___ bil mange ganger. (опыт) | u: Neste år skal vi ___ ut huset. (neste år … skal)");
  V("A1", "weak", 2, "spare|sparer|sparte|har spart", "экономить, копить",
    "p: Vi ___ penger til ferie. (сейчас) | t: I fjor ___ hun mye. (i fjor) | f: Jeg ___ 10 000 kroner. (результат) | u: Neste år skal vi ___ mer. (neste år … skal)");
  W("A2", "s", "lån", "n", "et lån|lånet|lån|lånene/låna", "заём, кредит", "Заём, кредит. Ta opp lån — взять кредит.",
    ["Vi har et stort lån.", "У нас большой кредит."],
    ["Vi ^har/ha {et|en|a:lån — средний род.} stort lån.", "{Lånet|Lån|f:Конкретный кредит — lånet.} ^er/være dyrt.", "Mange ^har/ha to {lån|låner|f:Мн. ч. без окончания.}."]);
  V("A1", "irregular", null, "lete|leter|lette|har lett", "искать",
    "p: Jeg ___ etter nøklene. (сейчас) | t: I går ___ vi etter katten. (i går) | f: Hun ___ etter jobb lenge. (lenge) | u: Vi skal ___ etter en ny leilighet. (skal)");
  W("A2", "s", "blokk", "f", "ei/en blokk|blokka/blokken|blokker|blokkene", "многоквартирный дом; блокнот", "Многоквартирный дом или блокнот — два значения.",
    ["Vi bor i ei blokk.", "Мы живём в многоэтажке."],
    ["Vi ^bor/bo i {ei blokk|et blokk|a:blokk — женский/общий род.}.", "{Blokka|Blokk|f:Конкретный дом — blokka.} ^har/ha ti etasjer.", "Det ^er/være mange {blokker|blokk|f:Мн. ч. — blokker.} her."]);
  W("A2", "s", "rekkehus", "n", "et rekkehus|rekkehuset|rekkehus|rekkehusene/rekkehusa", "таунхаус, дом в ряду", "Дом в ряду, таунхаус: rekke (ряд) + hus.",
    ["De bor i et rekkehus.", "Они живут в таунхаусе."],
    ["De ^bor/bo i {et|en|a:hus — средний род.} rekkehus.", "{Rekkehuset|Rekkehus|f:Конкретный дом — rekkehuset.} ^har/ha en liten hage.", "Det ^er/være fem {rekkehus|rekkehuser|f:Мн. ч. без окончания.} i gata."]);
  T("hjemme", "🏠", "частный дом", "enebolig", "en", "eneboligen", "eneboliger", "eneboligene",
    ["Vi bor i ___ ved sjøen.", "eneboligen", "определённая форма ед. ч."], ["Det er mange ___ i området.", "eneboliger", "неопределённая форма мн. ч."]);
  W("A1", "s", "nabo", "m", "en nabo|naboen|naboer|naboene", "сосед", "Сосед, соседка.",
    ["Naboen min er hyggelig.", "Мой сосед приятный."],
    ["{Naboen|Nabo|f:Конкретный сосед — naboen.} ^hjelper/hjelpe meg ofte.", "Vi ^har/ha hyggelige {naboer|nabo|f:Мн. ч. — naboer.}.", "Jeg ^hilser/hilse {på|til|p:Здороваться — hilse på.} naboene."]);
  W("A2", "a", "nysgjerrig", null, "nysgjerrig|nysgjerrig|nysgjerrige", "любопытный", "Любопытный. Трудное написание: gj и rr.",
    ["Barna er nysgjerrige.", "Дети любопытные."],
    ["Barna ^er/være {nysgjerrige|nysgjerrig|a:Мн. ч. — nysgjerrige.}.", "Jeg ^er/være {nysgjerrig|nysjerrig|s:Правописание: nysgjerrig.} på deg.", "Hun ^er/være nysgjerrig {på|om|p:Интересоваться — nysgjerrig på.} jobben."]);
  W("A2", "adv", "foreløpig", null, null, "пока, на данный момент", "Пока, на данный момент. Как прилагательное — «предварительный».",
    ["Foreløpig bor vi hos foreldrene mine.", "Пока мы живём у моих родителей."],
    ["Foreløpig ^bor/bo {vi|oss|f:Подлежащее — vi.} hos foreldrene mine.", "Jeg ^har/ha foreløpig {ikke|ikkje|s:В букмоле — ikke.} jobb.", "Det ^er/være foreløpig {bra|god|w:Det er bra — хорошо.}."]);
  W("A2", "s", "vikar", "m", "en vikar|vikaren|vikarer|vikarene", "временный работник (на замену)", "Работник на замену. Jobbe som vikar.",
    ["Hun jobber som vikar.", "Она работает на замене."],
    ["Hun ^jobber/jobbe som {vikar|vikaren|f:После som — без окончания.}.", "{Vikaren|Vikar|f:Конкретный работник — vikaren.} ^kommer/komme i morgen.", "Skolen ^trenger/trenge to {vikarer|vikar|f:Мн. ч. — vikarer.}."]);
  V("A2", "weak", 2, "tjene|tjener|tjente|har tjent", "зарабатывать",
    "p: Hun ___ godt. (сейчас) | t: I fjor ___ han lite. (i fjor) | f: Vi ___ mye i år. (i år) | u: Du kommer til å ___ mer. (kommer til å)");
  W("A1", "a", "forsiktig", null, "forsiktig|forsiktig|forsiktige", "осторожный", "Осторожный. Vær forsiktig! — осторожно!",
    ["Vær forsiktig!", "Осторожно!"],
    ["Han ^kjører/kjøre {forsiktig|forsiktigt|s:Без -t.}.", "Barna ^er/være {forsiktige|forsiktig|a:Мн. ч. — forsiktige.} i trafikken.", "Du ^må/måer være {forsiktig|forsiktige|a:Один человек — forsiktig.}."]);
  V("A2", "irregular", null, "ødelegge|ødelegger|ødela|har ødelagt", "ломать, портить",
    "p: Regnet ___ planene. (сейчас) | t: I går ___ han telefonen. (i går) | f: Barna ___ leken. (результат) | u: Du skal ikke ___ den. (skal)");
  W("A2", "s", "budsjett", "n", "et budsjett|budsjettet|budsjetter|budsjettene", "бюджет", "Бюджет. Lage budsjett — составить бюджет.",
    ["Vi lager et budsjett.", "Мы составляем бюджет."],
    ["Vi ^lager/lage {et|en|a:budsjett — средний род.} budsjett.", "{Budsjettet|Budsjett|f:Конкретный бюджет — budsjettet.} ^er/være lite.", "Familien ^holder/holde {budsjettet|budsjettene|f:Один бюджет — budsjettet.}."]);
  V("A1", "weak", 1, "håpe|håper|håpet/håpa|har håpet/har håpa", "надеяться",
    "p: Jeg ___ du kommer. (сейчас) | t: Hun ___ på sol i går. (i går) | f: Vi ___ på dette lenge. (lenge) | u: Du kan ___ på det. (kan)");
  X("A1", "parkering forbudt", "парковка запрещена", "парковка запрещена", "Надпись на знаке.", "n",
    ["Her står det «parkering forbudt».", "Здесь написано «парковка запрещена»."], [["Det står «____» på skiltet.", "parkering forbudt"], ["Du kan ikke stå her. Det er ____.", "parkering forbudt"], ["Skiltet sier: ____.", "parkering forbudt"]]);
  X("A1", "Er det noe galt?", "есть это что-то неправильно?", "Что-то не так?", "Спросить, всё ли в порядке.", "n",
    ["Du ser lei deg ut. Er det noe galt?", "Ты грустный. Что-то не так?"], [["Du er stille. ____?", "Er det noe galt"], ["____ med bilen?", "Er det noe galt"], ["– ____? – Nei, alt er bra.", "Er det noe galt"]]);
  X("A1", "med én gang", "с одного раза", "сразу", "Немедленно: Jeg kommer med én gang.", "n",
    ["Jeg kommer med én gang!", "Я сейчас приду!"], [["Jeg kommer ____!", "med én gang / med en gang"], ["Hun svarer ____.", "med én gang / med en gang"], ["Kan du komme ____?", "med én gang / med en gang"]]);
  X("A1", "å ha råd til", "иметь совет на", "иметь деньги на, мочь себе позволить", "råd здесь — средства. Ha råd til noe.", "n",
    ["Vi har ikke råd til ny bil.", "Мы не можем позволить себе новую машину."], [["Vi har ikke ____ ny bil.", "råd til"], ["Jeg ____ en ferie i år.", "har råd til"], ["Har du ____ å kjøpe leilighet?", "råd til"]]);
  X("A1", "Det er min skyld.", "это моя вина", "Это моя вина.", "Признать вину.", "n",
    ["Beklager, det er min skyld.", "Извини, это моя вина."], [["Beklager, ____.", "det er min skyld"], ["____, ikke din.", "Det er min skyld"], ["– Hvem ødela koppen? – ____.", "Det er min skyld"]]);
  X("A1", "Så rart!", "так странно!", "Как странно!", "Реакция удивления.", "c",
    ["Bussen kommer ikke? Så rart!", "Автобус не идёт? Как странно!"], [["Lyset er på? ____!", "Så rart"], ["– Døra er åpen. – ____!", "Så rart"], ["____, han svarer ikke.", "Så rart"]]);
  X("A1", "Det er ikke sant!", "это не правда!", "Не может быть!", "Сильное удивление (не обязательно «это неправда»).", "c",
    ["Vant du? Det er ikke sant!", "Ты выиграл? Не может быть!"], [["– Jeg fikk jobben! – ____!", "Det er ikke sant"], ["____! Er du gravid?", "Det er ikke sant"], ["– Vi skal flytte til Tromsø. – ____!", "Det er ikke sant"]]);
  X("A2", "en fast jobb", "твёрдая работа", "постоянная работа", "fast — постоянный; противоположность — vikariat.", "n",
    ["Hun har fått en fast jobb.", "Она получила постоянную работу."], [["Jeg ønsker meg ____.", "en fast jobb"], ["Han har ____ på sykehuset.", "en fast jobb"], ["Det er vanskelig å få ____.", "en fast jobb"]]);
})(typeof window !== "undefined" ? window : globalThis);

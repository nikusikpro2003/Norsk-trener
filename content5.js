/* Norsk Trener — Luketekst по темам (SPEC-4 §2.2). Все предложения оригинальные.
 * Каждое задание: [абзацы, ответы, лишние слова]. Ответ в банке один на пропуск; набор подобран так,
 * чтобы правильная расстановка была единственной. Задание темы попадает на все уровни из levels.
 * Strilamål выводится из нюнорска (NT_STRIL.aInf), verified:false. */
(function (root) {
  var C3 = root.NT_CONTENT3, D = root.NT_STRIL;

  var TOPICS = [
    { id: "konj", order: 1, titleRu: "Союзы og / men / eller / fordi / så", titleNo: "Konjunksjoner", levels: ["A1", "A2"] },
    { id: "subj", order: 2, titleRu: "Подчинительные союзы at / fordi / når / hvis / som / selv om / mens", titleNo: "Subjunksjoner", levels: ["A2", "B1", "B2"] },
    { id: "naar-da", order: 3, titleRu: "når, da или hvis", titleNo: "Når – da – hvis", levels: ["A2", "B1"] },
    { id: "prep", order: 4, titleRu: "Предлоги места и времени", titleNo: "Preposisjoner", levels: ["A1", "A2", "B1", "B2"] },
    { id: "tid", order: 5, titleRu: "Наречия времени nå / ofte / alltid / aldri / snart / allerede / ennå", titleNo: "Tidsadverb", levels: ["A1", "A2", "B1"] },
    { id: "pron", order: 6, titleRu: "Местоимения и притяжательные: ham / seg / sin / hans", titleNo: "Pronomen", levels: ["A1", "A2", "B1"] },
    { id: "modal", order: 7, titleRu: "Модальные глаголы kan / må / skal / vil / bør", titleNo: "Modalverb", levels: ["A1", "A2", "B1"] },
    { id: "konn", order: 8, titleRu: "Связки в тексте derfor / likevel / dessuten / først / etterpå", titleNo: "Bindeord", levels: ["B1", "B2"] },
    { id: "tider", order: 9, titleRu: "Времена глаголов в рассказе", titleNo: "Verbtider", levels: [] },
    { id: "uttr", order: 10, titleRu: "Устойчивые выражения", titleNo: "Faste uttrykk", levels: [] },
    { id: "tekst", order: 11, titleRu: "Длинный текст", titleNo: "Lengre tekst", levels: [] }
  ];
  /* тексты этапа 3 → темы */
  var OLD = { "luke-prep-a1": "prep", "luke-konj-a2": "subj", "luke-ida-a1": "tider", "luke-maria-a2": "tider", "luke-ali-b1": "tider",
    "luke-konn-b1": "konn", "luke-uttr-b2": "uttr", "luke-hjemmekontor-b2": "tekst", "luke-heimekontor-b2": "tekst" };
  C3.luke.forEach(function (t) { t.topicId = OLD[t.id] || "tekst"; });

  /* объяснения после «Показать ответ»: по слову ответа */
  var EXPL = {
    "da": "da — одно событие или период в прошлом", "då": "då — одно событие или период в прошлом",
    "når": "når — настоящее, будущее или действие, которое повторялось в прошлом",
    "hvis": "hvis — условие «если»", "viss": "viss — условие «если»",
    "sin": "sin/si/sitt/sine — принадлежит подлежащему этого же предложения", "si": "sin/si/sitt/sine — принадлежит подлежащему этого же предложения",
    "sitt": "sin/si/sitt/sine — принадлежит подлежащему этого же предложения", "sine": "sin/si/sitt/sine — принадлежит подлежащему этого же предложения",
    "hans": "hans — «его», когда владелец не подлежащее", "hennes": "hennes — «её», когда владелец не подлежащее", "hennar": "hennar — «её», когда владелец не подлежащее",
    "ham": "ham — объектная форма от han", "henne": "henne — объектная форма от hun/ho", "seg": "seg — возвратное местоимение (себя)",
    "kan": "kan — уметь, мочь, можно", "må": "må — должен, надо", "skal": "skal — план или обещание", "vil": "vil — хотеть", "bør": "bør — совет: стоит, следует"
  };
  var ru = {};   /* переводы задания (общие для nb и nn) */
  var out = [];
  /* T(topic, n, kind, titleRu, nb, nn, translationRu); nb/nn = [абзацы, ответы, лишние] */
  function T(topic, n, kind, titleRu, nb, nn, tr) {
    var tp = TOPICS.find(function (x) { return x.id === topic; });
    [["bokmal", nb], ["nynorsk", nn]].forEach(function (pair) {
      var v = pair[0], d = pair[1];
      tp.levels.forEach(function (lvl) {
        out.push({ id: "lk-" + topic + "-" + n + "-" + lvl.toLowerCase(), variant: v, level: lvl, kind: kind, topic: tp.titleNo, topicId: topic,
          titleRu: titleRu, paragraphs: d[0], answers: d[1], distractors: d[2], translationRu: tr,
          explanationsRu: d[1].map(function (a) { return EXPL[a] || ""; }) });
      });
    });
  }

  /* ---------- Союзы og / men / eller / fordi / så ---------- */
  T("konj", 1, "sentences", "Союзы: кофе или чай",
    [["Vil du ha kaffe {{1}} te?", "Jeg er sulten, {{2}} jeg lager mat.", "Hun liker fisk, {{3}} hun liker ikke kjøtt.", "Vi blir hjemme {{4}} det regner.", "Per {{5}} Kari bor i Bergen."], ["eller", "så", "men", "fordi", "og"], ["at"]],
    [["Vil du ha kaffi {{1}} te?", "Eg er svolten, {{2}} eg lagar mat.", "Ho likar fisk, {{3}} ho likar ikkje kjøt.", "Vi blir heime {{4}} det regnar.", "Per {{5}} Kari bur i Bergen."], ["eller", "så", "men", "fordi", "og"], ["at"]],
    "Хочешь кофе или чай? Я голоден, так что готовлю еду. Она любит рыбу, но не любит мясо. Мы остаёмся дома, потому что идёт дождь. Пер и Кари живут в Бергене.");
  T("konj", 2, "sentences", "Союзы: брат и сестра",
    [["Jeg tar bussen, {{1}} det er kaldt ute.", "Han har en bror {{2}} en søster.", "Skal vi gå på kino {{3}} se film hjemme?", "Butikken var stengt, {{4}} vi kjøpte ikke melk.", "Jeg vil reise til Spania, {{5}} jeg har ikke penger."], ["fordi", "og", "eller", "så", "men"], ["som"]],
    [["Eg tek bussen, {{1}} det er kaldt ute.", "Han har ein bror {{2}} ei syster.", "Skal vi gå på kino {{3}} sjå film heime?", "Butikken var stengd, {{4}} vi kjøpte ikkje mjølk.", "Eg vil reise til Spania, {{5}} eg har ikkje pengar."], ["fordi", "og", "eller", "så", "men"], ["som"]],
    "Я еду на автобусе, потому что на улице холодно. У него есть брат и сестра. Пойдём в кино или посмотрим фильм дома? Магазин был закрыт, так что мы не купили молоко. Я хочу поехать в Испанию, но у меня нет денег.");
  T("konj", 3, "story", "История: Лисе опаздывает",
    [["Lise står opp klokka sju {{1}} spiser frokost. Hun vil gå til jobben, {{2}} det regner mye. Hun tar bussen, {{3}} hun vil ikke bli våt. Bussen er sen, {{4}} Lise kommer for sent. Sjefen spør: «Var det bussen {{5}} vekkerklokka?»"], ["og", "men", "fordi", "så", "eller"], ["at"]],
    [["Lise står opp klokka sju {{1}} et frukost. Ho vil gå til jobben, {{2}} det regnar mykje. Ho tek bussen, {{3}} ho vil ikkje bli våt. Bussen er sein, {{4}} Lise kjem for seint. Sjefen spør: «Var det bussen {{5}} vekkjarklokka?»"], ["og", "men", "fordi", "så", "eller"], ["at"]],
    "Лисе встаёт в семь и завтракает. Она хочет пойти на работу пешком, но идёт сильный дождь. Она едет на автобусе, потому что не хочет промокнуть. Автобус опаздывает, так что Лисе приходит поздно. Начальник спрашивает: «Это был автобус или будильник?»");
  T("konj", 4, "sentences", "Союзы: утро и квартира",
    [["Jeg drikker kaffe {{1}} leser avisen hver morgen.", "Er du norsk {{2}} svensk?", "Leiligheten er fin, {{3}} den er dyr.", "Det var sent, {{4}} vi gikk hjem.", "Hun lærer norsk {{5}} hun vil jobbe i Norge."], ["og", "eller", "men", "så", "fordi"], ["at"]],
    [["Eg drikk kaffi {{1}} les avisa kvar morgon.", "Er du norsk {{2}} svensk?", "Leilegheita er fin, {{3}} ho er dyr.", "Det var seint, {{4}} vi gjekk heim.", "Ho lærer norsk {{5}} ho vil jobbe i Noreg."], ["og", "eller", "men", "så", "fordi"], ["at"]],
    "Каждое утро я пью кофе и читаю газету. Ты норвежец или швед? Квартира хорошая, но дорогая. Было поздно, так что мы пошли домой. Она учит норвежский, потому что хочет работать в Норвегии.");
  T("konj", 5, "story", "История: вечеринка Ахмеда и Сары",
    [["Ahmed og Sara skal ha fest på lørdag. Sara vil lage pizza, {{1}} Ahmed vil heller lage taco. De kan ikke bestemme seg, {{2}} de lager begge deler. Ahmed kjøper brus {{3}} chips. Sara spør: «Skal vi invitere naboene {{4}} bare vennene våre?» De inviterer naboene også, {{5}} de vil ikke ha bråk."], ["men", "så", "og", "eller", "fordi"], ["at"]],
    [["Ahmed og Sara skal ha fest på laurdag. Sara vil lage pizza, {{1}} Ahmed vil heller lage taco. Dei kan ikkje bestemme seg, {{2}} dei lagar begge delar. Ahmed kjøper brus {{3}} chips. Sara spør: «Skal vi invitere naboane {{4}} berre venene våre?» Dei inviterer naboane òg, {{5}} dei vil ikkje ha bråk."], ["men", "så", "og", "eller", "fordi"], ["at"]],
    "Ахмед и Сара устраивают вечеринку в субботу. Сара хочет сделать пиццу, а Ахмед — тако. Они не могут решить, так что делают и то и другое. Ахмед покупает газировку и чипсы. Сара спрашивает: «Пригласим соседей или только друзей?» Они приглашают и соседей, потому что не хотят ссор.");

  /* ---------- Подчинительные союзы ---------- */
  T("subj", 1, "sentences", "Подчинительные: погода и сосед",
    [["Jeg tror {{1}} det blir sol i morgen.", "{{2}} du har tid, kan du ringe meg.", "Mannen {{3}} bor ved siden av, er lege.", "{{4}} det var kaldt, badet vi i sjøen.", "Barna lekte ute {{5}} foreldrene lagde mat."], ["at", "hvis", "som", "selv om", "mens"], ["eller"]],
    [["Eg trur {{1}} det blir sol i morgon.", "{{2}} du har tid, kan du ringje meg.", "Mannen {{3}} bur ved sida av, er lege.", "{{4}} det var kaldt, bada vi i sjøen.", "Borna leikte ute {{5}} foreldra laga mat."], ["at", "viss", "som", "sjølv om", "medan"], ["eller"]],
    "Думаю, завтра будет солнце. Если у тебя есть время, позвони мне. Мужчина, который живёт по соседству, — врач. Хотя было холодно, мы купались в море. Дети играли на улице, пока родители готовили еду.");
  T("subj", 2, "sentences", "Подчинительные: такси и подкаст",
    [["Hun sa {{1}} hun ikke kunne komme.", "Vi tok taxi {{2}} bussen var full.", "{{3}} jeg er ferdig med jobben, går jeg på trening.", "Boka {{4}} du ga meg, er veldig spennende.", "Jeg hører på podkast {{5}} jeg vasker opp."], ["at", "fordi", "når", "som", "mens"], ["eller"]],
    [["Ho sa {{1}} ho ikkje kunne kome.", "Vi tok taxi {{2}} bussen var full.", "{{3}} eg er ferdig med jobben, går eg på trening.", "Boka {{4}} du gav meg, er veldig spennande.", "Eg høyrer på podkast {{5}} eg vaskar opp."], ["at", "fordi", "når", "som", "medan"], ["eller"]],
    "Она сказала, что не сможет прийти. Мы взяли такси, потому что автобус был полон. Когда я заканчиваю работу, я иду на тренировку. Книга, которую ты мне дал, очень интересная. Я слушаю подкаст, пока мою посуду.");
  T("subj", 3, "story", "История: Ольга в Тромсё",
    [["Olga flyttet til Tromsø i fjor. Hun visste {{1}} vinteren ville bli mørk, men hun var ikke redd. {{2}} det er mørketid, går hun ofte på ski med lys på hodet. Venninnen {{3}} hun bor sammen med, synes hun er gal. «Du kan bli med {{4}} du vil», sier Olga. Venninnen blir med, {{5}} hun egentlig hater kulde."], ["at", "når", "som", "hvis", "selv om"], ["eller"]],
    [["Olga flytte til Tromsø i fjor. Ho visste {{1}} vinteren ville bli mørk, men ho var ikkje redd. {{2}} det er mørketid, går ho ofte på ski med lys på hovudet. Venninna {{3}} ho bur saman med, synest ho er galen. «Du kan bli med {{4}} du vil», seier Olga. Venninna blir med, {{5}} ho eigentleg hatar kulde."], ["at", "når", "som", "viss", "sjølv om"], ["eller"]],
    "Ольга переехала в Тромсё в прошлом году. Она знала, что зима будет тёмной, но не боялась. Когда наступает полярная ночь, она часто катается на лыжах с фонариком на голове. Подруга, с которой она живёт, считает её сумасшедшей. «Можешь пойти со мной, если хочешь», — говорит Ольга. Подруга идёт, хотя на самом деле ненавидит холод.");
  T("subj", 4, "sentences", "Подчинительные: работа и дом",
    [["Det er viktig {{1}} alle får informasjonen.", "Han fikk ikke jobben {{2}} han manglet erfaring.", "{{3}} jeg hadde visst det, ville jeg sagt fra.", "Huset {{4}} vi kjøpte, trenger nytt tak.", "{{5}} hun har mye å gjøre, tar hun seg alltid tid til familien."], ["at", "fordi", "hvis", "som", "selv om"], ["eller"]],
    [["Det er viktig {{1}} alle får informasjonen.", "Han fekk ikkje jobben {{2}} han mangla erfaring.", "{{3}} eg hadde visst det, ville eg sagt frå.", "Huset {{4}} vi kjøpte, treng nytt tak.", "{{5}} ho har mykje å gjere, tek ho seg alltid tid til familien."], ["at", "fordi", "viss", "som", "sjølv om"], ["eller"]],
    "Важно, чтобы все получили информацию. Он не получил работу, потому что ему не хватало опыта. Если бы я знал, я бы сообщил. Дому, который мы купили, нужна новая крыша. Хотя у неё много дел, она всегда находит время для семьи.");
  T("subj", 5, "story", "Текст: велодорожки в городе",
    [["Mange mener {{1}} byen trenger flere sykkelveier. {{2}} kommunen bygger nye veier, blir det mindre kø, hevder forkjemperne. Bilistene, {{3}} ofte må vente i trafikken, er likevel skeptiske, {{4}} de frykter at parkeringsplassene forsvinner. {{5}} debatten pågår, fortsetter byggearbeidet."], ["at", "hvis", "som", "fordi", "mens"], ["eller"]],
    [["Mange meiner {{1}} byen treng fleire sykkelvegar. {{2}} kommunen byggjer nye vegar, blir det mindre kø, hevdar forkjemparane. Bilistane, {{3}} ofte må vente i trafikken, er likevel skeptiske, {{4}} dei fryktar at parkeringsplassane forsvinn. {{5}} debatten går føre seg, held byggjearbeidet fram."], ["at", "viss", "som", "fordi", "medan"], ["eller"]],
    "Многие считают, что городу нужно больше велодорожек. Если коммуна построит новые дороги, пробок станет меньше, утверждают сторонники. Водители, которым часто приходится стоять в пробках, всё же настроены скептически, потому что боятся, что исчезнут парковки. Пока идут споры, стройка продолжается.");

  /* ---------- når / da / hvis ---------- */
  T("naar-da", 1, "sentences", "når, da, hvis: детство и лотерея",
    [["{{1}} jeg var liten, bodde jeg i Kyiv.", "{{2}} jeg kommer hjem i kveld, ringer jeg deg.", "{{3}} jeg vinner i Lotto, kjøper jeg en båt.", "{{4}} vi kom fram, var butikken allerede stengt.", "{{5}} vi er på hytta, fisker vi alltid."], ["da", "når", "hvis", "da", "når"], ["som"]],
    [["{{1}} eg var liten, budde eg i Kyiv.", "{{2}} eg kjem heim i kveld, ringjer eg deg.", "{{3}} eg vinn i Lotto, kjøper eg ein båt.", "{{4}} vi kom fram, var butikken allereie stengd.", "{{5}} vi er på hytta, fiskar vi alltid."], ["då", "når", "viss", "då", "når"], ["som"]],
    "Когда я был маленьким, я жил в Киеве. Когда приду домой вечером, позвоню тебе. Если выиграю в лотерею, куплю лодку. Когда мы пришли, магазин был уже закрыт. Когда мы на даче, мы всегда рыбачим.");
  T("naar-da", 2, "sentences", "når, da, hvis: Париж и бабушка",
    [["{{1}} vi var i Paris i fjor, så vi Eiffeltårnet.", "{{2}} vi besøkte bestemor, fikk vi alltid boller.", "Hva gjør du {{3}} du mister jobben?", "{{4}} filmen var slutt, gikk vi hjem.", "{{5}} sommeren kommer, skal vi reise til Lofoten."], ["da", "når", "hvis", "da", "når"], ["mens"]],
    [["{{1}} vi var i Paris i fjor, såg vi Eiffeltårnet.", "{{2}} vi besøkte bestemor, fekk vi alltid bollar.", "Kva gjer du {{3}} du mistar jobben?", "{{4}} filmen var slutt, gjekk vi heim.", "{{5}} sommaren kjem, skal vi reise til Lofoten."], ["då", "når", "viss", "då", "når"], ["medan"]],
    "Когда мы были в Париже в прошлом году, мы видели Эйфелеву башню. Каждый раз, когда мы ездили к бабушке, нам давали булочки. Что ты будешь делать, если потеряешь работу? Когда фильм кончился, мы пошли домой. Когда придёт лето, мы поедем на Лофотены.");
  T("naar-da", 3, "story", "История: Тор переезжает в Осло",
    [["{{1}} Tor var tjue år, flyttet han til Oslo. Det første året var vanskelig. {{2}} han kom hjem fra jobben, var han alltid sliten. {{3}} han møtte Anna på et kurs, ble alt bedre. Nå sier han: «{{4}} jeg ser tilbake, er jeg glad for at jeg flyttet. Men {{5}} Anna ikke hadde vært der, hadde jeg kanskje reist hjem.»"], ["da", "når", "da", "når", "hvis"], ["som"]],
    [["{{1}} Tor var tjue år, flytte han til Oslo. Det første året var vanskeleg. {{2}} han kom heim frå jobben, var han alltid sliten. {{3}} han møtte Anna på eit kurs, vart alt betre. No seier han: «{{4}} eg ser tilbake, er eg glad for at eg flytte. Men {{5}} Anna ikkje hadde vore der, hadde eg kanskje reist heim.»"], ["då", "når", "då", "når", "viss"], ["som"]],
    "Когда Тору было двадцать, он переехал в Осло. Первый год был трудным. Когда он приходил с работы, он всегда был уставшим. Когда он встретил Анну на курсах, всё стало лучше. Теперь он говорит: «Когда я оглядываюсь назад, я рад, что переехал. Но если бы Анны там не было, я бы, может, уехал домой».");
  T("naar-da", 4, "sentences", "når, da, hvis: новость и машина",
    [["Hva gjorde du {{1}} du var ferdig med skolen?", "Jeg blir alltid glad {{2}} sola skinner.", "Du kan låne bilen min {{3}} du kjører forsiktig.", "Hun gråt {{4}} hun fikk høre nyheten.", "Vi spiser middag {{5}} pappa kommer hjem."], ["da", "når", "hvis", "da", "når"], ["mens"]],
    [["Kva gjorde du {{1}} du var ferdig med skulen?", "Eg blir alltid glad {{2}} sola skin.", "Du kan låne bilen min {{3}} du køyrer forsiktig.", "Ho gret {{4}} ho fekk høyre nyheita.", "Vi et middag {{5}} pappa kjem heim."], ["då", "når", "viss", "då", "når"], ["medan"]],
    "Что ты делал, когда окончил школу? Я всегда радуюсь, когда светит солнце. Можешь взять мою машину, если будешь ехать осторожно. Она заплакала, когда услышала новость. Мы поужинаем, когда папа придёт домой.");
  T("naar-da", 5, "story", "История: Эва и сын",
    [["Eva husker godt dagen {{1}} hun fikk sitt første barn. Hun var nervøs, men {{2}} hun holdt babyen for første gang, glemte hun alt. Nå er sønnen fem år. {{3}} han skal legge seg, vil han alltid høre en historie. Pappa leser ofte for ham. {{4}} pappa ikke hadde gjort det, hadde gutten aldri sovnet. «{{5}} du blir stor, kan du lese selv», sier Eva."], ["da", "da", "når", "hvis", "når"], ["som"]],
    [["Eva hugsar godt dagen {{1}} ho fekk sitt første barn. Ho var nervøs, men {{2}} ho heldt babyen for første gong, gløymde ho alt. No er sonen fem år. {{3}} han skal leggje seg, vil han alltid høyre ei forteljing. Pappa les ofte for han. {{4}} pappa ikkje hadde gjort det, hadde guten aldri sovna. «{{5}} du blir stor, kan du lese sjølv», seier Eva."], ["då", "då", "når", "viss", "når"], ["som"]],
    "Эва хорошо помнит день, когда у неё родился первый ребёнок. Она нервничала, но когда впервые взяла малыша на руки, забыла обо всём. Сейчас сыну пять лет. Когда ему пора спать, он всегда хочет послушать историю. Папа часто читает ему. Если бы папа этого не делал, мальчик никогда бы не засыпал. «Когда вырастешь, сможешь читать сам», — говорит Эва.");

  /* ---------- Предлоги ---------- */
  T("prep", 1, "sentences", "Предлоги: откуда и куда",
    [["Jeg kommer {{1}} Ukraina, men nå bor jeg i Norge.", "Vi reiser {{2}} Bergen i morgen.", "Hun jobber {{3}} et sykehus.", "Koppen er laget {{4}} glass.", "Jeg står opp tidlig {{5}} morgenen."], ["fra", "til", "på", "av", "om"], ["under"]],
    [["Eg kjem {{1}} Ukraina, men no bur eg i Noreg.", "Vi reiser {{2}} Bergen i morgon.", "Ho jobbar {{3}} eit sjukehus.", "Koppen er laga {{4}} glas.", "Eg står opp tidleg {{5}} morgonen."], ["frå", "til", "på", "av", "om"], ["under"]],
    "Я из Украины, но сейчас живу в Норвегии. Мы едем в Берген завтра. Она работает в больнице. Чашка сделана из стекла. Я рано встаю по утрам.");
  T("prep", 2, "sentences", "Предлоги времени",
    [["Vi skal på ferie {{1}} juli.", "Butikken åpner {{2}} mandag.", "Kan du vaske opp {{3}} middagen?", "Jeg må pusse tennene {{4}} jeg legger meg.", "Takk {{5}} hjelpen!"], ["i", "på", "etter", "før", "for"], ["med"]],
    [["Vi skal på ferie {{1}} juli.", "Butikken opnar {{2}} måndag.", "Kan du vaske opp {{3}} middagen?", "Eg må pusse tennene {{4}} eg legg meg.", "Takk {{5}} hjelpa!"], ["i", "på", "etter", "før", "for"], ["med"]],
    "Мы поедем в отпуск в июле. Магазин открывается в понедельник. Можешь помыть посуду после ужина? Я должен почистить зубы, прежде чем лечь спать. Спасибо за помощь!");
  T("prep", 3, "story", "История: день Майи",
    [["Maja bor {{1}} en liten leilighet {{2}} Grünerløkka. Hver morgen sykler hun {{3}} jobben. Hun jobber {{4}} et kontor. {{5}} jobb trener hun {{6}} venninnen sin."], ["i", "på", "til", "på", "etter", "med"], ["av"]],
    [["Maja bur {{1}} ei lita leilegheit {{2}} Grünerløkka. Kvar morgon syklar ho {{3}} jobben. Ho jobbar {{4}} eit kontor. {{5}} jobb trenar ho {{6}} venninna si."], ["i", "på", "til", "på", "etter", "med"], ["av"]],
    "Майя живёт в маленькой квартире на Грюнерлёкке. Каждое утро она едет на работу на велосипеде. Она работает в офисе. После работы она тренируется с подругой.");
  T("prep", 4, "sentences", "Предлоги после слов: interessert i, redd for",
    [["Hun er interessert {{1}} kunst.", "Vi snakket {{2}} problemet i timevis.", "Jeg er redd {{3}} hunder.", "Han er glad {{4}} jobben sin.", "Det kommer an {{5}} været."], ["i", "om", "for", "i", "på"], ["til"]],
    [["Ho er interessert {{1}} kunst.", "Vi snakka {{2}} problemet i timevis.", "Eg er redd {{3}} hundar.", "Han er glad {{4}} jobben sin.", "Det kjem an {{5}} vêret."], ["i", "om", "for", "i", "på"], ["til"]],
    "Она интересуется искусством. Мы часами говорили о проблеме. Я боюсь собак. Он любит свою работу. Это зависит от погоды.");
  T("prep", 5, "story", "Текст: лёд в Арктике",
    [["Rapporten handler {{1}} klimaendringer {{2}} Arktis. Ifølge forskerne har isen smeltet raskere enn ventet {{3}} løpet av de siste tjue årene. Mange dyr er avhengige {{4}} isen for å finne mat. Forskerne oppfordrer politikerne til å ta ansvar {{5}} framtiden."], ["om", "i", "i", "av", "for"], ["på"]],
    [["Rapporten handlar {{1}} klimaendringar {{2}} Arktis. Ifølgje forskarane har isen smelta raskare enn venta {{3}} løpet av dei siste tjue åra. Mange dyr er avhengige {{4}} isen for å finne mat. Forskarane oppmodar politikarane til å ta ansvar {{5}} framtida."], ["om", "i", "i", "av", "for"], ["på"]],
    "Доклад посвящён изменениям климата в Арктике. По данным учёных, за последние двадцать лет лёд таял быстрее, чем ожидалось. Многие животные зависят от льда, чтобы находить пищу. Учёные призывают политиков взять ответственность за будущее.");

  /* ---------- Наречия времени ---------- */
  T("tid", 1, "sentences", "Наречия времени: уже, ещё, скоро",
    [["Jeg har {{1}} spist, takk.", "Han drikker {{2}} kaffe. Han liker det ikke.", "Vi er {{3}} ferdige – bare fem minutter til!", "Hun er ikke kommet {{4}}.", "Jeg pusser {{5}} tennene før jeg legger meg."], ["allerede", "aldri", "snart", "ennå", "alltid"], ["i går"]],
    [["Eg har {{1}} ete, takk.", "Han drikk {{2}} kaffi. Han likar det ikkje.", "Vi er {{3}} ferdige – berre fem minutt til!", "Ho har ikkje kome {{4}}.", "Eg pussar {{5}} tennene før eg legg meg."], ["allereie", "aldri", "snart", "enno", "alltid"], ["i går"]],
    "Я уже поел, спасибо. Он никогда не пьёт кофе. Ему не нравится. Мы скоро закончим — ещё пять минут! Она ещё не пришла. Я всегда чищу зубы перед сном.");
  T("tid", 2, "sentences", "Наречия времени: сейчас и часто",
    [["Hvor er du {{1}}? – Jeg er på butikken.", "Vi går {{2}} på kino, minst en gang i uka.", "Bussen kommer {{3}}, om to minutter.", "Toget har {{4}} gått. Vi kom for sent.", "Jeg har {{5}} ikke fått svar fra dem."], ["nå", "ofte", "snart", "allerede", "ennå"], ["i fjor"]],
    [["Kvar er du {{1}}? – Eg er på butikken.", "Vi går {{2}} på kino, minst ein gong i veka.", "Bussen kjem {{3}}, om to minutt.", "Toget har {{4}} gått. Vi kom for seint.", "Eg har {{5}} ikkje fått svar frå dei."], ["no", "ofte", "snart", "allereie", "enno"], ["i fjor"]],
    "Где ты сейчас? — Я в магазине. Мы часто ходим в кино, минимум раз в неделю. Автобус скоро придёт, через две минуты. Поезд уже ушёл. Мы опоздали. Я ещё не получил от них ответа.");
  T("tid", 3, "story", "История: бабушка Кари",
    [["Kari er pensjonist. Hun står {{1}} opp klokka seks, hver eneste dag. Hun går {{2}} tur i skogen, nesten hver dag. Hun har {{3}} vært syk, ikke en eneste dag. {{4}} er hun åtti år, men hun føler seg ung. Barnebarnet skal {{5}} begynne på skolen, og Kari gleder seg."], ["alltid", "ofte", "aldri", "nå", "snart"], ["i går"]],
    [["Kari er pensjonist. Ho står {{1}} opp klokka seks, kvar einaste dag. Ho går {{2}} tur i skogen, nesten kvar dag. Ho har {{3}} vore sjuk, ikkje ein einaste dag. {{4}} er ho åtti år, men ho kjenner seg ung. Barnebarnet skal {{5}} byrje på skulen, og Kari gler seg."], ["alltid", "ofte", "aldri", "no", "snart"], ["i går"]],
    "Кари на пенсии. Она всегда встаёт в шесть, каждый день. Она часто гуляет в лесу, почти каждый день. Она никогда не болела, ни единого дня. Сейчас ей восемьдесят, но она чувствует себя молодой. Внук скоро пойдёт в школу, и Кари этому радуется.");
  T("tid", 4, "sentences", "Наречия времени: традиции и привычки",
    [["Er du {{1}} ferdig? Du begynte for fem minutter siden!", "Jeg har bodd her i to år, men jeg har {{2}} ikke lært navnene til naboene.", "Vi spiser {{3}} fisk på fredager. Det er tradisjon.", "Han kommer {{4}} for sent. Det har skjedd mange ganger.", "Vent litt, jeg kommer {{5}}!"], ["allerede", "ennå", "alltid", "ofte", "nå"], ["i fjor"]],
    [["Er du {{1}} ferdig? Du byrja for fem minutt sidan!", "Eg har budd her i to år, men eg har {{2}} ikkje lært namna til naboane.", "Vi et {{3}} fisk på fredagar. Det er tradisjon.", "Han kjem {{4}} for seint. Det har skjedd mange gonger.", "Vent litt, eg kjem {{5}}!"], ["allereie", "enno", "alltid", "ofte", "no"], ["i fjor"]],
    "Ты уже закончил? Ты начал пять минут назад! Я живу здесь два года, но ещё не выучил имена соседей. По пятницам мы всегда едим рыбу. Это традиция. Он часто опаздывает. Это случалось много раз. Подожди, я сейчас приду!");
  T("tid", 5, "story", "История: Йонас получает права",
    [["Jonas skal ta førerkort. Han har {{1}} tatt teoriprøven, og den gikk bra. Men han har {{2}} ikke kjørt så mye. Han øver {{3}}, tre ganger i uka. Han har {{4}} kjørt på motorveien, så det gruer han seg til. Oppkjøringen er {{5}}, om bare to uker."], ["allerede", "ennå", "ofte", "aldri", "snart"], ["i går"]],
    [["Jonas skal ta førarkort. Han har {{1}} teke teoriprøva, og ho gjekk bra. Men han har {{2}} ikkje køyrt så mykje. Han øver {{3}}, tre gonger i veka. Han har {{4}} køyrt på motorvegen, så det gruar han seg til. Oppkøyringa er {{5}}, om berre to veker."], ["allereie", "enno", "ofte", "aldri", "snart"], ["i går"]],
    "Йонас получает права. Он уже сдал теорию, и всё прошло хорошо. Но он ещё мало ездил. Он часто тренируется, три раза в неделю. Он никогда не ездил по автомагистрали, поэтому боится этого. Экзамен по вождению скоро, всего через две недели.");

  /* ---------- Местоимения ---------- */
  T("pron", 1, "sentences", "Местоимения: Пер и Кари",
    [["Dette er Per. Jeg kjenner {{1}} godt.", "Kari vasker {{2}} før hun går ut.", "Per besøker moren {{3}} hver søndag.", "Lise og Per er gift. Per elsker {{4}}.", "Kari er syk. Mannen {{5}} lager middag i dag."], ["ham", "seg", "sin", "henne", "hennes"], ["dem"]],
    [["Dette er Per. Eg kjenner {{1}} godt.", "Kari vaskar {{2}} før ho går ut.", "Per besøkjer mora {{3}} kvar sundag.", "Lise og Per er gifte. Per elskar {{4}}.", "Kari er sjuk. Mannen {{5}} lagar middag i dag."], ["han", "seg", "si", "henne", "hennar"], ["dei"]],
    "Это Пер. Я его хорошо знаю. Кари умывается, прежде чем выйти. Пер навещает свою маму каждое воскресенье. Лисе и Пер женаты. Пер любит её. Кари болеет. Её муж сегодня готовит ужин.");
  T("pron", 2, "sentences", "Местоимения: Али и Сара",
    [["Ali har mistet nøklene {{1}}.", "Ali og Sara er venner. Sara låner sykkelen {{2}}.", "Hvor er Sara? Jeg har ikke sett {{3}} i dag.", "Han setter {{4}} i sofaen.", "Barna leker med huset {{5}}."], ["sine", "hans", "henne", "seg", "sitt"], ["ham"]],
    [["Ali har mista nøklane {{1}}.", "Ali og Sara er vener. Sara lånar sykkelen {{2}}.", "Kvar er Sara? Eg har ikkje sett {{3}} i dag.", "Han set {{4}} i sofaen.", "Borna leikar med huset {{5}}."], ["sine", "hans", "henne", "seg", "sitt"], ["han"]],
    "Али потерял свои ключи. Али и Сара друзья. Сара берёт его велосипед. Где Сара? Я её сегодня не видел. Он садится на диван. Дети играют со своим домиком.");
  T("pron", 3, "story", "История: Эмма и брат",
    [["Emma har en bror som heter Leo. {{1}} bor i Trondheim. Emma ringer {{2}} hver uke. Leo har en katt, og katten {{3}} heter Pus. Emma liker katten, men hun er allergisk, så hun kan ikke klappe {{4}}. Når Leo kommer på besøk, tar han med seg barna {{5}}."], ["han", "ham", "hans", "den", "sine"], ["hun"]],
    [["Emma har ein bror som heiter Leo. {{1}} bur i Trondheim. Emma ringjer {{2}} kvar veke. Leo har ein katt, og katten {{3}} heiter Pus. Emma likar katten, men ho er allergisk, så ho kan ikkje klappe {{4}}. Når Leo kjem på besøk, tek han med seg borna {{5}}."], ["han", "han", "hans", "han", "sine"], ["ho"]],
    "У Эммы есть брат Лео. Он живёт в Тронхейме. Эмма звонит ему каждую неделю. У Лео есть кот, его кота зовут Пус. Эмме нравится кот, но у неё аллергия, так что она не может его погладить. Когда Лео приезжает в гости, он берёт с собой своих детей.");
  T("pron", 4, "sentences", "sin или hans/hennes",
    [["Per tok bilen {{1}} til jobben.", "Per og Ola er naboer. Ola lånte bilen {{2}}.", "Kari ringte til søsteren {{3}}. Søsteren {{4}} bor i Tromsø.", "De gleder {{5}} til ferien."], ["sin", "hans", "sin", "hennes", "seg"], ["ham"]],
    [["Per tok bilen {{1}} til jobben.", "Per og Ola er naboar. Ola lånte bilen {{2}}.", "Kari ringde til syster {{3}}. Syster {{4}} bur i Tromsø.", "Dei gler {{5}} til ferien."], ["sin", "hans", "si", "hennar", "seg"], ["han"]],
    "Пер поехал на работу на своей машине. Пер и Ула соседи. Ула одолжил его машину. Кари позвонила своей сестре. Её сестра живёт в Тромсё. Они радуются отпуску.");
  T("pron", 5, "story", "История: Софи, Матс и кошка",
    [["Sofie og Mats flyttet sammen i fjor. Sofie tok med {{1}} katt, og Mats tok med {{2}} gamle sofa. Katten til Sofie liker ikke Mats, og den biter {{3}} ofte. Mats synes det er morsomt, men Sofie skammer {{4}}. «Katten {{5}} er sjalu», tror Mats."], ["sin", "sin", "ham", "seg", "hennes"], ["hans"]],
    [["Sofie og Mats flytte saman i fjor. Sofie tok med katten {{1}}, og Mats tok med den gamle sofaen {{2}}. Katten til Sofie likar ikkje Mats, og han bit {{3}} ofte. Mats synest det er morosamt, men Sofie skammar {{4}}. «Katten {{5}} er sjalu», trur Mats."], ["sin", "sin", "han", "seg", "hennar"], ["hans"]],
    "Софи и Матс съехались в прошлом году. Софи взяла с собой свою кошку, а Матс — свой старый диван. Кошка Софи не любит Матса и часто его кусает. Матсу смешно, а Софи стыдно. «Её кошка ревнует», — думает Матс.");

  /* ---------- Модальные глаголы ---------- */
  T("modal", 1, "sentences", "Модальные: умею, надо, хочу",
    [["{{1}} du snakke engelsk? – Ja, litt.", "Jeg {{2}} gå nå, ellers kommer jeg for sent.", "I morgen {{3}} vi reise til Bergen. Billettene er kjøpt.", "Barnet {{4}} ikke spise grønnsaker. Hun hater brokkoli.", "Du er syk. Du {{5}} gå til legen."], ["kan", "må", "skal", "vil", "bør"], ["liker"]],
    [["{{1}} du snakke engelsk? – Ja, litt.", "Eg {{2}} gå no, elles kjem eg for seint.", "I morgon {{3}} vi reise til Bergen. Billettane er kjøpte.", "Barnet {{4}} ikkje ete grønsaker. Ho hatar brokkoli.", "Du er sjuk. Du {{5}} gå til legen."], ["kan", "må", "skal", "vil", "bør"], ["likar"]],
    "Ты говоришь по-английски? — Да, немного. Мне надо идти, иначе опоздаю. Завтра мы едем в Берген. Билеты куплены. Ребёнок не хочет есть овощи. Она ненавидит брокколи. Ты болен. Тебе стоит сходить к врачу.");
  T("modal", 2, "sentences", "Модальные: правила и советы",
    [["Jeg {{1}} ikke svømme. Jeg har aldri lært det.", "Alle {{2}} ha billett på bussen. Det er regelen.", "{{3}} du ha kaffe eller te?", "Det er bare et råd: du {{4}} spise mer frukt.", "Hva {{5}} vi gjøre i helgen? Har du en plan?"], ["kan", "må", "vil", "bør", "skal"], ["liker"]],
    [["Eg {{1}} ikkje symje. Eg har aldri lært det.", "Alle {{2}} ha billett på bussen. Det er regelen.", "{{3}} du ha kaffi eller te?", "Det er berre eit råd: du {{4}} ete meir frukt.", "Kva {{5}} vi gjere i helga? Har du ein plan?"], ["kan", "må", "vil", "bør", "skal"], ["likar"]],
    "Я не умею плавать. Никогда не учился. Все обязаны иметь билет в автобусе. Таково правило. Хочешь кофе или чай? Это просто совет: тебе стоит есть больше фруктов. Что будем делать на выходных? У тебя есть план?");
  T("modal", 3, "story", "История: Нура идёт в университет",
    [["Nora {{1}} begynne på universitetet til høsten. Hun {{2}} gjerne bli lege, det har hun drømt om lenge. Men først {{3}} hun finne et sted å bo. Hun har ikke mye penger, så hun {{4}} ikke betale mer enn 6000 kroner i måneden. Moren sier at hun {{5}} søke om studentbolig med en gang."], ["skal", "vil", "må", "kan", "bør"], ["liker"]],
    [["Nora {{1}} byrje på universitetet til hausten. Ho {{2}} gjerne bli lege, det har ho drøymt om lenge. Men først {{3}} ho finne ein stad å bu. Ho har ikkje mykje pengar, så ho {{4}} ikkje betale meir enn 6000 kroner i månaden. Mora seier at ho {{5}} søkje om studentbustad med ein gong."], ["skal", "vil", "må", "kan", "bør"], ["likar"]],
    "Нура осенью начинает учёбу в университете. Она очень хочет стать врачом, давно об этом мечтала. Но сначала ей нужно найти жильё. Денег у неё немного, так что она не может платить больше 6000 крон в месяц. Мама говорит, что ей стоит сразу подать заявку на студенческое общежитие.");
  T("modal", 4, "sentences", "Модальные: просьбы и обещания",
    [["{{1}} jeg låne telefonen din? Min er tom for strøm.", "Toget går klokka åtte. Vi {{2}} være på stasjonen før det.", "Jeg {{3}} ringe deg i morgen, jeg lover.", "Hun {{4}} ikke snakke med ham. Hun er sint.", "Det er glatt. Et godt råd: dere {{5}} gå forsiktig."], ["kan", "må", "skal", "vil", "bør"], ["liker"]],
    [["{{1}} eg låne telefonen din? Min er tom for straum.", "Toget går klokka åtte. Vi {{2}} vere på stasjonen før det.", "Eg {{3}} ringje deg i morgon, eg lovar.", "Ho {{4}} ikkje snakke med han. Ho er sint.", "Det er glatt. Eit godt råd: de {{5}} gå forsiktig."], ["kan", "må", "skal", "vil", "bør"], ["likar"]],
    "Можно одолжить твой телефон? Мой разрядился. Поезд в восемь. Нам надо быть на станции раньше. Я позвоню тебе завтра, обещаю. Она не хочет с ним разговаривать. Она злится. Скользко. Хороший совет: идите осторожно.");
  T("modal", 5, "story", "История: отпуск семьи Хансен",
    [["Familien Hansen {{1}} på ferie neste uke. Barna {{2}} gjerne reise til Syden, men pappa {{3}} ikke ta fri så lenge. Derfor {{4}} de nøye seg med en uke på hytta. Mamma mener at alle {{5}} legge bort mobilen i ferien."], ["skal", "vil", "kan", "må", "bør"], ["liker"]],
    [["Familien Hansen {{1}} på ferie neste veke. Borna {{2}} gjerne reise til Syden, men pappa {{3}} ikkje ta fri så lenge. Difor {{4}} dei nøye seg med ei veke på hytta. Mamma meiner at alle {{5}} leggje bort mobilen i ferien."], ["skal", "vil", "kan", "må", "bør"], ["likar"]],
    "Семья Хансен на следующей неделе едет в отпуск. Дети очень хотят поехать на юг, но папа не может взять такой длинный отпуск. Поэтому им придётся довольствоваться неделей на даче. Мама считает, что всем стоит отложить телефоны в отпуске.");

  /* ---------- Связки ---------- */
  T("konn", 1, "sentences", "Связки: поэтому, тем не менее",
    [["Det regnet hele dagen. {{1}} ble vi inne.", "Han hadde lite tid. {{2}} hjalp han oss.", "{{3}} vasket vi huset, og {{4}} spiste vi middag.", "Leiligheten er billig. {{5}} ligger den nær sentrum."], ["derfor", "likevel", "først", "etterpå", "dessuten"], ["fordi"]],
    [["Det regna heile dagen. {{1}} vart vi inne.", "Han hadde lite tid. {{2}} hjelpte han oss.", "{{3}} vaska vi huset, og {{4}} åt vi middag.", "Leilegheita er billig. {{5}} ligg ho nær sentrum."], ["difor", "likevel", "først", "etterpå", "dessutan"], ["fordi"]],
    "Весь день шёл дождь. Поэтому мы остались дома. У него было мало времени. Тем не менее он нам помог. Сначала мы убрали дом, а потом поужинали. Квартира дешёвая. К тому же она близко к центру.");
  T("konn", 2, "story", "Рецепт: блины",
    [["Slik lager du pannekaker. {{1}} blander du mel og melk. {{2}} tilsetter du egg og litt salt. Røren bør hvile en halvtime; {{3}} blir pannekakene tynnere. Stek dem i smør. {{4}} kan du servere dem med syltetøy. Mange liker {{5}} sukker på toppen."], ["først", "deretter", "på den måten", "til slutt", "i tillegg"], ["fordi"]],
    [["Slik lagar du pannekaker. {{1}} blandar du mjøl og mjølk. {{2}} tilset du egg og litt salt. Røra bør kvile ein halvtime; {{3}} blir pannekakene tynnare. Steik dei i smør. {{4}} kan du servere dei med syltetøy. Mange likar {{5}} sukker på toppen."], ["først", "deretter", "på den måten", "til slutt", "i tillegg"], ["fordi"]],
    "Вот как приготовить блины. Сначала смешай муку с молоком. Затем добавь яйца и немного соли. Тесту стоит постоять полчаса — так блины получатся тоньше. Жарь их на сливочном масле. Наконец, подай их с вареньем. Многие любят ещё и сахар сверху.");
  T("konn", 3, "sentences", "Связки: проект и город",
    [["Prosjektet ble dyrere enn planlagt. {{1}} ble det godkjent.", "Byen har mange parker. {{2}} har den et rikt kulturliv.", "Strømprisene steg kraftig. {{3}} sparte mange på strømmen.", "Mange yrker krever utdanning, {{4}} sykepleier og lærer.", "Først diskuterte vi saken, og {{5}} stemte vi."], ["likevel", "i tillegg", "derfor", "for eksempel", "til slutt"], ["selv om"]],
    [["Prosjektet vart dyrare enn planlagt. {{1}} vart det godkjent.", "Byen har mange parkar. {{2}} har han eit rikt kulturliv.", "Straumprisane steig kraftig. {{3}} sparte mange på straumen.", "Mange yrke krev utdanning, {{4}} sjukepleiar og lærar.", "Først diskuterte vi saka, og {{5}} røysta vi."], ["likevel", "i tillegg", "difor", "til dømes", "til slutt"], ["sjølv om"]],
    "Проект оказался дороже запланированного. Тем не менее его одобрили. В городе много парков. Кроме того, там богатая культурная жизнь. Цены на электричество резко выросли. Поэтому многие стали экономить. Многие профессии требуют образования, например медсестра и учитель. Сначала мы обсудили вопрос, а в конце проголосовали.");
  T("konn", 4, "story", "Текст: телефоны в школе",
    [["Skal skolen forby mobiltelefoner? {{1}} mener mange lærere at mobilen forstyrrer undervisningen. {{2}} viser forskning at forbud kan føre til mer lek i friminuttene. {{3}} er ikke alle enige. Noen foreldre vil kunne nå barna sine, og {{4}} er mobilen et nyttig verktøy i enkelte fag. {{5}} handler saken om å finne en balanse."], ["for det første", "for det andre", "likevel", "dessuten", "kort sagt"], ["fordi"]],
    [["Skal skulen forby mobiltelefonar? {{1}} meiner mange lærarar at mobilen forstyrrar undervisninga. {{2}} viser forsking at forbod kan føre til meir leik i friminutta. {{3}} er ikkje alle samde. Nokre foreldre vil kunne nå borna sine, og {{4}} er mobilen eit nyttig verktøy i enkelte fag. {{5}} handlar saka om å finne ein balanse."], ["for det første", "for det andre", "likevel", "dessutan", "kort sagt"], ["fordi"]],
    "Должна ли школа запрещать мобильные телефоны? Во-первых, многие учителя считают, что телефон мешает урокам. Во-вторых, исследования показывают, что запрет может привести к большему количеству игр на переменах. Тем не менее не все согласны. Некоторые родители хотят иметь связь с детьми, и, кроме того, телефон полезен на некоторых предметах. Короче говоря, речь о поиске баланса.");
  T("konn", 5, "sentences", "Связки: тренировка и поезд",
    [["Jeg var trøtt. {{1}} gikk jeg på trening.", "Vi har ikke bil. {{2}} tar vi alltid toget.", "Hun snakker norsk og engelsk. {{3}} kan hun litt fransk.", "{{4}} lager vi mat, og {{5}} ser vi en film."], ["likevel", "derfor", "i tillegg", "først", "etterpå"], ["men"]],
    [["Eg var trøytt. {{1}} gjekk eg på trening.", "Vi har ikkje bil. {{2}} tek vi alltid toget.", "Ho snakkar norsk og engelsk. {{3}} kan ho litt fransk.", "{{4}} lagar vi mat, og {{5}} ser vi ein film."], ["likevel", "difor", "i tillegg", "først", "etterpå"], ["men"]],
    "Я устал. Тем не менее пошёл на тренировку. У нас нет машины. Поэтому мы всегда ездим на поезде. Она говорит по-норвежски и по-английски. Кроме того, немного знает французский. Сначала мы готовим еду, а потом смотрим фильм.");

  /* Strilamål из нюнорска */
  out.filter(function (t) { return t.variant === "nynorsk"; }).forEach(function (t) {
    var c = JSON.parse(JSON.stringify(t)); c.variant = "stril"; c.verified = false;
    c.paragraphs = c.paragraphs.map(D.aInf); c.titleRu = t.titleRu + " (стрильский, не проверено)";
    out.push(c);
  });
  Array.prototype.push.apply(C3.luke, out);
  C3.lukeTopics = TOPICS;
})(typeof window !== "undefined" ? window : globalThis);

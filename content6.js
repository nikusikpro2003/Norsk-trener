/* Norsk Trener — дополнительные глаголы для Verb (Verb i setninger и Bøyningstabell).
 * Цель: 20 глаголов на каждом уровне A1–B2 для каждого варианта.
 * Глагол может стоять на нескольких уровнях (levels): на первом уровне id обычный, на остальных — с суффиксом уровня.
 * Bokmål и Nynorsk написаны вручную, Strilamål выводится из нюнорска (verified:false). */
(function (root) {
  var C3 = root.NT_CONTENT3, D = root.NT_STRIL;
  var P = "presens", T = "preteritum", F = "perfektum", U = "futurum";
  var TYPE_RU = { strong: "сильный", weak: "слабый", irregular: "неправильный" };
  function slug(s) {
    return String(s).toLowerCase().replace(/å/g, "aa").replace(/æ/g, "ae").replace(/ø/g, "oe").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
  }
  /* VB(вариант, уровни, тип, класс, "inf|presens|preteritum|perfektum", перевод, предложения [[текст, время, маркер] ×4]) */
  var out = [];
  function VB(v, levels, type, wc, forms, tr, sents) {
    var f = forms.split("|");
    var pattern = TYPE_RU[type] + (wc ? ", " + wc + "-й класс" : "") + ": " + f[0].split("/")[0] + " — " + f[2].split("/")[0] + " — " + f[3].split("/")[0];
    levels.forEach(function (lvl, i) {
      var base = "verb-" + slug(f[0].split("/")[0]);
      out.push({ id: i === 0 ? base : base + "-" + lvl.toLowerCase(), variant: v, level: lvl, type: type, weakClass: wc,
        forms: { infinitiv: f[0], presens: f[1], preteritum: f[2], perfektum: f[3] }, translationRu: tr, patternRu: pattern, sentences: sents });
    });
  }
  var B = "bokmal", N = "nynorsk";
  var A1 = ["A1"], A12 = ["A1", "A2"], A2 = ["A2"], A2B1 = ["A2", "B1"], B1 = ["B1"], B12 = ["B1", "B2"], B2 = ["B2"];

  /* ===================== A1 ===================== */
  VB(B, A12, "irregular", null, "gjøre|gjør|gjorde|har gjort", "делать",
    [["Hva ___ du nå?", P, "nå"], ["I går ___ jeg ingenting.", T, "i går"], ["Jeg ___ leksene allerede.", F, "allerede"], ["I morgen skal vi ___ rent i huset.", U, "i morgen … skal"]]);
  VB(N, A12, "irregular", null, "gjere|gjer|gjorde|har gjort", "делать",
    [["Kva ___ du no?", P, "no"], ["I går ___ eg ingenting.", T, "i går"], ["Eg ___ leksene allereie.", F, "allereie"], ["I morgon skal vi ___ reint i huset.", U, "i morgon … skal"]]);
  VB(B, A12, "irregular", null, "si|sier|sa|har sagt", "сказать, говорить",
    [["Hun ___ alltid hei til naboen.", P, "alltid"], ["I går ___ han at han var syk.", T, "i går"], ["Du ___ det tre ganger hittil i dag.", F, "hittil i dag"], ["I morgen skal jeg ___ ja til jobben.", U, "i morgen … skal"]]);
  VB(N, A12, "irregular", null, "seie|seier|sa|har sagt", "сказать, говорить",
    [["Ho ___ alltid hei til naboen.", P, "alltid"], ["I går ___ han at han var sjuk.", T, "i går"], ["Du ___ det tre gonger hittil i dag.", F, "hittil i dag"], ["I morgon skal eg ___ ja til jobben.", U, "i morgon … skal"]]);
  VB(B, A12, "strong", null, "få|får|fikk|har fått", "получать",
    [["Jeg ___ alltid en gave på bursdagen.", P, "alltid"], ["I fjor ___ hun en ny jobb.", T, "i fjor"], ["Vi ___ mange e-poster hittil i dag.", F, "hittil i dag"], ["I morgen skal du ___ svar.", U, "i morgen … skal"]]);
  VB(N, A12, "strong", null, "få|får|fekk|har fått", "получать",
    [["Eg ___ alltid ei gåve på bursdagen.", P, "alltid"], ["I fjor ___ ho ein ny jobb.", T, "i fjor"], ["Vi ___ mange e-postar hittil i dag.", F, "hittil i dag"], ["I morgon skal du ___ svar.", U, "i morgon … skal"]]);
  VB(B, A1, "strong", null, "sove|sover|sov|har sovet", "спать",
    [["Babyen ___ nå.", P, "nå"], ["I går ___ jeg i ti timer.", T, "i går"], ["Han ___ siden klokka ti.", F, "siden klokka ti"], ["I kveld skal jeg ___ hos mormor.", U, "i kveld … skal"]]);
  VB(N, A1, "strong", null, "sove|søv|sov|har sove", "спать",
    [["Babyen ___ no.", P, "no"], ["I går ___ eg i ti timar.", T, "i går"], ["Han ___ sidan klokka ti.", F, "sidan klokka ti"], ["I kveld skal eg ___ hos mormor.", U, "i kveld … skal"]]);
  VB(B, A1, "weak", 2, "kjøpe|kjøper|kjøpte|har kjøpt", "покупать",
    [["Jeg ___ melk hver dag.", P, "hver dag"], ["I går ___ vi en ny sofa.", T, "i går"], ["Vi ___ mye mat hittil denne uka.", F, "hittil denne uka"], ["I morgen skal jeg ___ billetter.", U, "i morgen … skal"]]);
  VB(N, A1, "weak", null, "kjøpe|kjøper|kjøpte|har kjøpt", "покупать",
    [["Eg ___ mjølk kvar dag.", P, "kvar dag"], ["I går ___ vi ein ny sofa.", T, "i går"], ["Vi ___ mykje mat hittil denne veka.", F, "hittil denne veka"], ["I morgon skal eg ___ billettar.", U, "i morgon … skal"]]);
  VB(B, A1, "weak", 2, "lese|leser|leste|har lest", "читать",
    [["Hun ___ alltid avisa om morgenen.", P, "alltid"], ["I går ___ jeg en lang artikkel.", T, "i går"], ["Jeg ___ fem bøker hittil i år.", F, "hittil i år"], ["I kveld skal jeg ___ for barna.", U, "i kveld … skal"]]);
  VB(N, A1, "strong", null, "lese|les/leser|las/leste|har lese/har lest", "читать",
    [["Ho ___ alltid avisa om morgonen.", P, "alltid"], ["I går ___ eg ein lang artikkel.", T, "i går"], ["Eg ___ fem bøker hittil i år.", F, "hittil i år"], ["I kveld skal eg ___ for borna.", U, "i kveld … skal"]]);
  VB(B, A1, "weak", 2, "høre|hører|hørte|har hørt", "слышать, слушать",
    [["Jeg ___ musikk hver kveld.", P, "hver kveld"], ["I går ___ vi en konsert på radio.", T, "i går"], ["Jeg ___ ikke noe fra ham siden mai.", F, "siden mai"], ["I morgen skal vi ___ på foredraget.", U, "i morgen … skal"]]);
  VB(N, A1, "weak", null, "høyre|høyrer|høyrde|har høyrt", "слышать, слушать",
    [["Eg ___ musikk kvar kveld.", P, "kvar kveld"], ["I går ___ vi ein konsert på radio.", T, "i går"], ["Eg ___ ikkje noko frå han sidan mai.", F, "sidan mai"], ["I morgon skal vi ___ på foredraget.", U, "i morgon … skal"]]);
  VB(B, A1, "weak", 2, "like|liker|likte|har likt", "нравиться, любить",
    [["Barna ___ alltid is.", P, "alltid"], ["Som barn ___ jeg ikke fisk.", T, "som barn"], ["Jeg ___ denne byen siden første dag.", F, "siden første dag"], ["Jeg tror du vil ___ filmen.", U, "vil"]]);
  VB(N, A1, "weak", null, "like|liker|likte|har likt", "нравиться, любить",
    [["Borna ___ alltid is.", P, "alltid"], ["Som barn ___ eg ikkje fisk.", T, "som barn"], ["Eg ___ denne byen sidan første dag.", F, "sidan første dag"], ["Eg trur du vil ___ filmen.", U, "vil"]]);
  VB(B, A1, "weak", 1, "jobbe|jobber|jobbet/jobba|har jobbet/har jobba", "работать",
    [["Jeg ___ hjemme hver fredag.", P, "hver fredag"], ["I fjor ___ hun i en bank.", T, "i fjor"], ["Han ___ her siden 2015.", F, "siden 2015"], ["I helga skal jeg ___ ekstra.", U, "i helga … skal"]]);
  VB(N, A1, "weak", null, "jobbe|jobbar|jobba|har jobba", "работать",
    [["Eg ___ heime kvar fredag.", P, "kvar fredag"], ["I fjor ___ ho i ein bank.", T, "i fjor"], ["Han ___ her sidan 2015.", F, "sidan 2015"], ["I helga skal eg ___ ekstra.", U, "i helga … skal"]]);
  VB(B, A1, "weak", 3, "lage|lager|lagde/laget/laga|har lagd/har laget/har laga", "делать, готовить",
    [["Pappa ___ middag hver dag.", P, "hver dag"], ["I går ___ vi pizza selv.", T, "i går"], ["Jeg ___ tre kaker hittil denne uka.", F, "hittil denne uka"], ["I kveld skal jeg ___ suppe.", U, "i kveld … skal"]]);
  VB(N, A1, "weak", null, "lage|lagar|laga|har laga", "делать, готовить",
    [["Pappa ___ middag kvar dag.", P, "kvar dag"], ["I går ___ vi pizza sjølve.", T, "i går"], ["Eg ___ tre kaker hittil denne veka.", F, "hittil denne veka"], ["I kveld skal eg ___ suppe.", U, "i kveld … skal"]]);
  /* только нюнорск: в букмоле ta и spise уже есть на A1 */
  VB(N, A1, "strong", null, "ta|tek|tok|har teke", "брать; ехать (на транспорте)",
    [["Eg ___ bussen kvar morgon.", P, "kvar morgon"], ["I går ___ eg toget.", T, "i går"], ["Ho ___ medisinen sidan måndag.", F, "sidan måndag"], ["I morgon skal vi ___ ferja.", U, "i morgon … skal"]]);
  VB(N, A1, "strong", null, "ete|et|åt|har ete", "есть",
    [["Borna ___ frukost kvar dag klokka sju.", P, "kvar dag"], ["I går ___ vi pizza.", T, "i går"], ["Eg ___ fisk tre gonger hittil denne veka.", F, "hittil denne veka"], ["I kveld skal vi ___ ute.", U, "i kveld … skal"]]);

  /* ===================== A2 ===================== */
  VB(B, A2B1, "weak", 2, "tenke|tenker|tenkte|har tenkt", "думать",
    [["Jeg ___ ofte på familien min.", P, "ofte"], ["I går ___ jeg mye på deg.", T, "i går"], ["Vi ___ på dette siden i fjor.", F, "siden i fjor"], ["I morgen skal jeg ___ over tilbudet.", U, "i morgen … skal"]]);
  VB(N, A2B1, "weak", null, "tenkje|tenkjer|tenkte|har tenkt", "думать",
    [["Eg ___ ofte på familien min.", P, "ofte"], ["I går ___ eg mykje på deg.", T, "i går"], ["Vi ___ på dette sidan i fjor.", F, "sidan i fjor"], ["I morgon skal eg ___ over tilbodet.", U, "i morgon … skal"]]);
  VB(B, A2, "weak", 2, "glemme|glemmer|glemte|har glemt", "забывать",
    [["Han ___ alltid paraplyen.", P, "alltid"], ["I går ___ jeg nøklene hjemme.", T, "i går"], ["Jeg ___ passordet mitt igjen!", F, "igjen (результат)"], ["Du skal ikke ___ å ringe mamma.", U, "skal"]]);
  VB(N, A2, "weak", null, "gløyme|gløymer|gløymde|har gløymt", "забывать",
    [["Han ___ alltid paraplyen.", P, "alltid"], ["I går ___ eg nøklane heime.", T, "i går"], ["Eg ___ passordet mitt igjen!", F, "igjen (результат)"], ["Du skal ikkje ___ å ringje mamma.", U, "skal"]]);
  VB(B, A2, "weak", 1, "huske|husker|husket/huska|har husket/har huska", "помнить",
    [["Jeg ___ aldri navn.", P, "aldri (обычно)"], ["I går ___ hun endelig koden.", T, "i går"], ["Jeg ___ alle bursdagene hittil i år.", F, "hittil i år"], ["Jeg skal ___ det til neste gang.", U, "skal"]]);
  VB(N, A2, "weak", null, "hugse|hugsar|hugsa|har hugsa", "помнить",
    [["Eg ___ aldri namn.", P, "aldri (обычно)"], ["I går ___ ho endeleg koden.", T, "i går"], ["Eg ___ alle bursdagane hittil i år.", F, "hittil i år"], ["Eg skal ___ det til neste gong.", U, "skal"]]);
  VB(B, A2, "weak", 2, "møte|møter|møtte|har møtt", "встречать",
    [["Vi ___ alltid venner på fredager.", P, "alltid"], ["I fjor ___ jeg kona mi.", T, "i fjor"], ["Jeg ___ mange hyggelige folk siden jeg flyttet hit.", F, "siden"], ["I morgen skal vi ___ kunden.", U, "i morgen … skal"]]);
  VB(N, A2, "weak", null, "møte|møter|møtte|har møtt", "встречать",
    [["Vi ___ alltid vener på fredagar.", P, "alltid"], ["I fjor ___ eg kona mi.", T, "i fjor"], ["Eg ___ mange hyggelege folk sidan eg flytta hit.", F, "sidan"], ["I morgon skal vi ___ kunden.", U, "i morgon … skal"]]);
  VB(B, A2, "weak", 2, "sende|sender|sendte|har sendt", "отправлять",
    [["Hun ___ meg en melding hver morgen.", P, "hver morgen"], ["I går ___ jeg pakken.", T, "i går"], ["Jeg ___ ti søknader hittil denne måneden.", F, "hittil denne måneden"], ["I morgen skal jeg ___ fakturaen.", U, "i morgen … skal"]]);
  VB(N, A2, "weak", null, "sende|sender|sende|har sendt", "отправлять",
    [["Ho ___ meg ei melding kvar morgon.", P, "kvar morgon"], ["I går ___ eg pakken.", T, "i går"], ["Eg ___ ti søknader hittil denne månaden.", F, "hittil denne månaden"], ["I morgon skal eg ___ fakturaen.", U, "i morgon … skal"]]);
  VB(B, A2B1, "irregular", null, "selge|selger|solgte|har solgt", "продавать",
    [["Butikken ___ alltid ferske brød.", P, "alltid"], ["I fjor ___ vi den gamle bilen.", T, "i fjor"], ["Firmaet ___ tusen telefoner hittil i år.", F, "hittil i år"], ["Neste år skal vi ___ huset.", U, "neste år … skal"]]);
  VB(N, A2B1, "irregular", null, "selje|sel|selde|har selt", "продавать",
    [["Butikken ___ alltid ferske brød.", P, "alltid"], ["I fjor ___ vi den gamle bilen.", T, "i fjor"], ["Firmaet ___ tusen telefonar hittil i år.", F, "hittil i år"], ["Neste år skal vi ___ huset.", U, "neste år … skal"]]);
  VB(B, A2, "irregular", null, "legge|legger|la|har lagt", "класть",
    [["Jeg ___ alltid telefonen på bordet.", P, "alltid"], ["I går ___ hun barna klokka åtte.", T, "i går"], ["Jeg ___ fram alle papirene allerede.", F, "allerede"], ["I kveld skal jeg ___ meg tidlig.", U, "i kveld … skal"]]);
  VB(N, A2, "irregular", null, "leggje|legg|la|har lagt", "класть",
    [["Eg ___ alltid telefonen på bordet.", P, "alltid"], ["I går ___ ho borna klokka åtte.", T, "i går"], ["Eg ___ fram alle papira allereie.", F, "allereie"], ["I kveld skal eg ___ meg tidleg.", U, "i kveld … skal"]]);
  VB(B, A2B1, "weak", 2, "begynne|begynner|begynte|har begynt", "начинать",
    [["Kurset ___ alltid klokka ni.", P, "alltid"], ["I fjor ___ hun på universitetet.", T, "i fjor"], ["Det ___ å snø allerede.", F, "allerede"], ["I morgen skal jeg ___ på ny jobb.", U, "i morgen … skal"]]);
  VB(N, A2B1, "weak", null, "byrje|byrjar|byrja|har byrja", "начинать",
    [["Kurset ___ alltid klokka ni.", P, "alltid"], ["I fjor ___ ho på universitetet.", T, "i fjor"], ["Det ___ å snø allereie.", F, "allereie"], ["I morgon skal eg ___ i ny jobb.", U, "i morgon … skal"]]);
  VB(B, A2B1, "weak", 2, "bruke|bruker|brukte|har brukt", "использовать",
    [["Jeg ___ sykkelen hver dag.", P, "hver dag"], ["I fjor ___ vi mye penger på reiser.", T, "i fjor"], ["Vi ___ denne appen siden 2021.", F, "siden 2021"], ["Neste gang skal jeg ___ en annen metode.", U, "neste gang … skal"]]);
  VB(N, A2B1, "weak", null, "bruke|bruker|brukte|har brukt", "использовать",
    [["Eg ___ sykkelen kvar dag.", P, "kvar dag"], ["I fjor ___ vi mykje pengar på reiser.", T, "i fjor"], ["Vi ___ denne appen sidan 2021.", F, "sidan 2021"], ["Neste gong skal eg ___ ein annan metode.", U, "neste gong … skal"]]);
  VB(B, A2, "weak", 2, "kjøre|kjører|kjørte|har kjørt", "ехать, водить машину",
    [["Han ___ til jobben hver dag.", P, "hver dag"], ["I går ___ vi til Lillehammer.", T, "i går"], ["Jeg ___ bil siden jeg var atten.", F, "siden"], ["I morgen skal du ___ meg til flyplassen.", U, "i morgen … skal"]]);
  VB(N, A2, "weak", null, "køyre|køyrer|køyrde|har køyrt", "ехать, водить машину",
    [["Han ___ til jobben kvar dag.", P, "kvar dag"], ["I går ___ vi til Lillehammer.", T, "i går"], ["Eg ___ bil sidan eg var atten.", F, "sidan"], ["I morgon skal du ___ meg til flyplassen.", U, "i morgon … skal"]]);
  VB(B, A2B1, "weak", 2, "lære|lærer|lærte|har lært", "учить, учиться",
    [["Barna ___ noe nytt hver dag.", P, "hver dag"], ["I fjor ___ jeg å svømme.", T, "i fjor"], ["Jeg ___ mye norsk siden august.", F, "siden august"], ["Neste år skal jeg ___ å kjøre bil.", U, "neste år … skal"]]);
  VB(N, A2B1, "weak", null, "lære|lærer|lærte|har lært", "учить, учиться",
    [["Borna ___ noko nytt kvar dag.", P, "kvar dag"], ["I fjor ___ eg å symje.", T, "i fjor"], ["Eg ___ mykje norsk sidan august.", F, "sidan august"], ["Neste år skal eg ___ å køyre bil.", U, "neste år … skal"]]);
  VB(B, A2, "strong", null, "gi|gir|ga/gav|har gitt", "давать",
    [["Hun ___ alltid gode råd.", P, "alltid"], ["I går ___ jeg ham en gave.", T, "i går"], ["Vi ___ mye penger til veldedighet hittil i år.", F, "hittil i år"], ["I morgen skal jeg ___ deg svaret.", U, "i morgen … skal"]]);
  VB(N, A2, "strong", null, "gi/gje|gir/gjev|gav/ga|har gitt/har gjeve", "давать",
    [["Ho ___ alltid gode råd.", P, "alltid"], ["I går ___ eg han ei gåve.", T, "i går"], ["Vi ___ mykje pengar til veldedig arbeid hittil i år.", F, "hittil i år"], ["I morgon skal eg ___ deg svaret.", U, "i morgon … skal"]]);
  /* только нюнорск: в букмоле prøve уже есть на A2 */
  VB(N, A2, "weak", null, "prøve|prøver|prøvde|har prøvd", "пробовать, пытаться",
    [["Eg ___ å trene kvar veke no.", P, "no, kvar veke"], ["I går ___ ho ei ny oppskrift.", T, "i går"], ["Vi ___ å ringje deg sidan klokka åtte.", F, "sidan klokka åtte"], ["Neste gong skal eg ___ igjen.", U, "neste gong … skal"]]);

  /* ===================== B1 ===================== */
  VB(B, B1, "weak", 2, "anbefale|anbefaler|anbefalte|har anbefalt", "рекомендовать",
    [["Legen ___ alltid mye søvn.", P, "alltid"], ["I fjor ___ hun denne boka til meg.", T, "i fjor"], ["Ekspertene ___ denne løsningen siden 2019.", F, "siden 2019"], ["Hvilken film skal du ___ meg?", U, "skal"]]);
  VB(N, B1, "weak", null, "tilrå|tilrår|tilrådde|har tilrådd", "рекомендовать",
    [["Legen ___ alltid mykje søvn.", P, "alltid"], ["I fjor ___ ho denne boka til meg.", T, "i fjor"], ["Ekspertane ___ denne løysinga sidan 2019.", F, "sidan 2019"], ["Kva film skal du ___ meg?", U, "skal"]]);
  VB(B, B1, "strong", null, "foreslå|foreslår|foreslo/foreslod|har foreslått", "предлагать",
    [["Sjefen ___ alltid nye ideer på møtene.", P, "alltid"], ["I går ___ jeg en tur til fjellet.", T, "i går"], ["Regjeringen ___ flere endringer hittil i år.", F, "hittil i år"], ["På møtet skal jeg ___ en ny plan.", U, "skal"]]);
  VB(N, B1, "strong", null, "føreslå|føreslår|føreslo|har føreslått", "предлагать",
    [["Sjefen ___ alltid nye idear på møta.", P, "alltid"], ["I går ___ eg ein tur til fjellet.", T, "i går"], ["Regjeringa ___ fleire endringar hittil i år.", F, "hittil i år"], ["På møtet skal eg ___ ein ny plan.", U, "skal"]]);
  VB(B, B12, "weak", 1, "oppdage|oppdager|oppdaget/oppdaga|har oppdaget/har oppdaga", "обнаруживать, открывать",
    [["Jeg ___ stadig nye steder i byen.", P, "stadig"], ["I går ___ vi en feil i systemet.", T, "i går"], ["Forskerne ___ tre nye arter hittil i år.", F, "hittil i år"], ["På turen skal vi ___ nye stier.", U, "skal"]]);
  VB(N, B12, "weak", null, "oppdage|oppdagar|oppdaga|har oppdaga", "обнаруживать, открывать",
    [["Eg ___ stadig nye stader i byen.", P, "stadig"], ["I går ___ vi ein feil i systemet.", T, "i går"], ["Forskarane ___ tre nye artar hittil i år.", F, "hittil i år"], ["På turen skal vi ___ nye stigar.", U, "skal"]]);
  VB(B, B12, "weak", 1, "utvikle|utvikler|utviklet/utvikla|har utviklet/har utvikla", "развивать, разрабатывать",
    [["Firmaet ___ alltid nye produkter.", P, "alltid"], ["I fjor ___ de en ny app.", T, "i fjor"], ["Byen ___ seg mye siden 2000.", F, "siden 2000"], ["Neste år skal vi ___ en bedre tjeneste.", U, "neste år … skal"]]);
  VB(N, B12, "weak", null, "utvikle|utviklar|utvikla|har utvikla", "развивать, разрабатывать",
    [["Firmaet ___ alltid nye produkt.", P, "alltid"], ["I fjor ___ dei ein ny app.", T, "i fjor"], ["Byen ___ seg mykje sidan 2000.", F, "sidan 2000"], ["Neste år skal vi ___ ei betre teneste.", U, "neste år … skal"]]);
  VB(B, B12, "strong", null, "beskrive|beskriver|beskrev/beskreiv|har beskrevet", "описывать",
    [["Han ___ alltid ting veldig nøye.", P, "alltid"], ["I går ___ vitnet hva som skjedde.", T, "i går"], ["Forskere ___ dette fenomenet siden 1800-tallet.", F, "siden 1800-tallet"], ["I oppgaven skal du ___ hjembyen din.", U, "skal"]]);
  VB(N, B12, "weak", null, "skildre|skildrar|skildra|har skildra", "описывать",
    [["Han ___ alltid ting svært nøye.", P, "alltid"], ["I går ___ vitnet kva som skjedde.", T, "i går"], ["Forskarar ___ dette fenomenet sidan 1800-talet.", F, "sidan 1800-talet"], ["I oppgåva skal du ___ heimbyen din.", U, "skal"]]);
  VB(B, B1, "weak", 3, "oppleve|opplever|opplevde|har opplevd", "переживать, испытывать",
    [["Turister ___ alltid noe spesielt i Nord-Norge.", P, "alltid"], ["I fjor ___ vi nordlyset for første gang.", T, "i fjor"], ["Jeg ___ mye siden jeg kom til Norge.", F, "siden"], ["På ferien skal vi ___ midnattssola.", U, "skal"]]);
  VB(N, B1, "weak", null, "oppleve|opplever|opplevde|har opplevd", "переживать, испытывать",
    [["Turistar ___ alltid noko spesielt i Nord-Noreg.", P, "alltid"], ["I fjor ___ vi nordlyset for første gong.", T, "i fjor"], ["Eg ___ mykje sidan eg kom til Noreg.", F, "sidan"], ["I ferien skal vi ___ midnattssola.", U, "skal"]]);
  VB(B, B12, "strong", null, "unngå|unngår|unngikk|har unngått", "избегать",
    [["Jeg ___ alltid rushtiden.", P, "alltid"], ["I går ___ vi en ulykke på veien.", T, "i går"], ["Vi ___ store problemer hittil i år.", F, "hittil i år"], ["Vi skal ___ de samme feilene neste gang.", U, "skal"]]);
  VB(N, B12, "strong", null, "unngå|unngår|unngjekk|har unngått", "избегать",
    [["Eg ___ alltid rushtida.", P, "alltid"], ["I går ___ vi ei ulukke på vegen.", T, "i går"], ["Vi ___ store problem hittil i år.", F, "hittil i år"], ["Vi skal ___ dei same feila neste gong.", U, "skal"]]);
  VB(B, B1, "strong", null, "delta|deltar|deltok|har deltatt", "участвовать",
    [["Hun ___ alltid i diskusjonene.", P, "alltid"], ["I fjor ___ jeg i et maraton.", T, "i fjor"], ["Over hundre personer ___ i undersøkelsen hittil.", F, "hittil"], ["Neste uke skal vi ___ på et seminar.", U, "neste uke … skal"]]);
  VB(N, B1, "strong", null, "delta|deltek|deltok|har delteke", "участвовать",
    [["Ho ___ alltid i diskusjonane.", P, "alltid"], ["I fjor ___ eg i eit maraton.", T, "i fjor"], ["Over hundre personar ___ i undersøkinga hittil.", F, "hittil"], ["Neste veke skal vi ___ på eit seminar.", U, "neste veke … skal"]]);
  VB(B, B1, "weak", 2, "søke|søker|søkte|har søkt", "искать; подавать заявку",
    [["Mange ___ jobb hos oss hvert år.", P, "hvert år"], ["I fjor ___ hun om statsborgerskap.", T, "i fjor"], ["Jeg ___ på tjue jobber siden januar.", F, "siden januar"], ["Neste år skal jeg ___ studieplass.", U, "neste år … skal"]]);
  VB(N, B1, "weak", null, "søkje|søkjer|søkte|har søkt", "искать; подавать заявку",
    [["Mange ___ jobb hos oss kvart år.", P, "kvart år"], ["I fjor ___ ho om statsborgarskap.", T, "i fjor"], ["Eg ___ på tjue jobbar sidan januar.", F, "sidan januar"], ["Neste år skal eg ___ studieplass.", U, "neste år … skal"]]);
  VB(B, B12, "strong", null, "tilby|tilbyr|tilbød|har tilbudt", "предлагать (услугу, работу)",
    [["Kafeen ___ alltid gratis påfyll.", P, "alltid"], ["I fjor ___ de meg en fast stilling.", T, "i fjor"], ["Kommunen ___ norskkurs siden 2010.", F, "siden 2010"], ["Neste år skal vi ___ flere kurs på nett.", U, "neste år … skal"]]);
  VB(N, B12, "strong", null, "tilby|tilbyr|tilbaud|har tilbode", "предлагать (услугу, работу)",
    [["Kafeen ___ alltid gratis påfyll.", P, "alltid"], ["I fjor ___ dei meg ei fast stilling.", T, "i fjor"], ["Kommunen ___ norskkurs sidan 2010.", F, "sidan 2010"], ["Neste år skal vi ___ fleire kurs på nett.", U, "neste år … skal"]]);
  VB(B, B1, "weak", 1, "endre|endrer|endret/endra|har endret/har endra", "менять, изменять",
    [["Været ___ seg hele tiden her.", P, "hele tiden"], ["I fjor ___ vi planene våre.", T, "i fjor"], ["Teknologien ___ hverdagen vår siden 2000.", F, "siden 2000"], ["Neste år skal vi ___ reglene.", U, "neste år … skal"]]);
  VB(N, B1, "weak", null, "endre|endrar|endra|har endra", "менять, изменять",
    [["Vêret ___ seg heile tida her.", P, "heile tida"], ["I fjor ___ vi planane våre.", T, "i fjor"], ["Teknologien ___ kvardagen vår sidan 2000.", F, "sidan 2000"], ["Neste år skal vi ___ reglane.", U, "neste år … skal"]]);

  /* ===================== B2 ===================== */
  VB(B, B2, "weak", 2, "vurdere|vurderer|vurderte|har vurdert", "оценивать, рассматривать",
    [["Banken ___ alltid søknaden nøye.", P, "alltid"], ["I fjor ___ vi å flytte til utlandet.", T, "i fjor"], ["Komiteen ___ saken siden mars.", F, "siden mars"], ["Neste uke skal styret ___ forslaget.", U, "neste uke … skal"]]);
  VB(N, B2, "weak", null, "vurdere|vurderer|vurderte|har vurdert", "оценивать, рассматривать",
    [["Banken ___ alltid søknaden nøye.", P, "alltid"], ["I fjor ___ vi å flytte til utlandet.", T, "i fjor"], ["Komiteen ___ saka sidan mars.", F, "sidan mars"], ["Neste veke skal styret ___ framlegget.", U, "neste veke … skal"]]);
  VB(B, B2, "weak", 2, "innføre|innfører|innførte|har innført", "вводить (правило, систему)",
    [["Skolen ___ stadig nye regler.", P, "stadig"], ["I fjor ___ regjeringen en ny skatt.", T, "i fjor"], ["Mange land ___ forbud mot plastposer siden 2015.", F, "siden 2015"], ["Neste år skal kommunen ___ gratis buss.", U, "neste år … skal"]]);
  VB(N, B2, "weak", null, "innføre|innfører|innførte|har innført", "вводить (правило, систему)",
    [["Skulen ___ stadig nye reglar.", P, "stadig"], ["I fjor ___ regjeringa ein ny skatt.", T, "i fjor"], ["Mange land ___ forbod mot plastposar sidan 2015.", F, "sidan 2015"], ["Neste år skal kommunen ___ gratis buss.", U, "neste år … skal"]]);
  VB(B, B2, "irregular", null, "utsette|utsetter|utsatte|har utsatt", "откладывать",
    [["Han ___ alltid de vanskelige oppgavene.", P, "alltid"], ["I går ___ de møtet til fredag.", T, "i går"], ["Vi ___ prosjektet to ganger hittil i år.", F, "hittil i år"], ["Styret vil ___ avgjørelsen til neste år.", U, "vil"]]);
  VB(N, B2, "irregular", null, "utsetje|utset|utsette|har utsett", "откладывать",
    [["Han ___ alltid dei vanskelege oppgåvene.", P, "alltid"], ["I går ___ dei møtet til fredag.", T, "i går"], ["Vi ___ prosjektet to gonger hittil i år.", F, "hittil i år"], ["Styret vil ___ avgjerda til neste år.", U, "vil"]]);
  VB(B, B2, "weak", 1, "tilpasse|tilpasser|tilpasset/tilpassa|har tilpasset/har tilpassa", "приспосабливать, адаптировать",
    [["Læreren ___ alltid undervisningen til elevene.", P, "alltid"], ["I fjor ___ bedriften seg til nye krav.", T, "i fjor"], ["Vi ___ oss godt siden flyttingen.", F, "siden flyttingen"], ["Vi skal ___ planen etter budsjettet.", U, "skal"]]);
  VB(N, B2, "weak", null, "tilpasse|tilpassar|tilpassa|har tilpassa", "приспосабливать, адаптировать",
    [["Læraren ___ alltid undervisninga til elevane.", P, "alltid"], ["I fjor ___ bedrifta seg til nye krav.", T, "i fjor"], ["Vi ___ oss godt sidan flyttinga.", F, "sidan flyttinga"], ["Vi skal ___ planen etter budsjettet.", U, "skal"]]);
  VB(B, B2, "weak", 2, "avsløre|avslører|avslørte|har avslørt", "разоблачать, раскрывать",
    [["Journalister ___ ofte skandaler.", P, "ofte"], ["I fjor ___ avisen en stor svindel.", T, "i fjor"], ["Undersøkelsen ___ flere feil hittil.", F, "hittil"], ["I morgen skal politiet ___ nye detaljer.", U, "i morgen … skal"]]);
  VB(N, B2, "weak", null, "avsløre|avslører|avslørte|har avslørt", "разоблачать, раскрывать",
    [["Journalistar ___ ofte skandalar.", P, "ofte"], ["I fjor ___ avisa ein stor svindel.", T, "i fjor"], ["Undersøkinga ___ fleire feil hittil.", F, "hittil"], ["I morgon skal politiet ___ nye detaljar.", U, "i morgon … skal"]]);
  VB(B, B2, "weak", 3, "kreve|krever|krevde|har krevd", "требовать",
    [["Jobben ___ alltid mye tålmodighet.", P, "alltid"], ["I fjor ___ fagforeningen høyere lønn.", T, "i fjor"], ["Innbyggerne ___ en ny skole siden 2018.", F, "siden 2018"], ["Vi skal ___ pengene tilbake.", U, "skal"]]);
  VB(N, B2, "weak", null, "krevje|krev|kravde|har kravt", "требовать",
    [["Jobben ___ alltid mykje tolmod.", P, "alltid"], ["I fjor ___ fagforeininga høgare løn.", T, "i fjor"], ["Innbyggjarane ___ ein ny skule sidan 2018.", F, "sidan 2018"], ["Vi skal ___ pengane tilbake.", U, "skal"]]);
  VB(B, B2, "weak", 2, "redusere|reduserer|reduserte|har redusert", "сокращать, уменьшать",
    [["Fabrikken ___ stadig utslippene.", P, "stadig"], ["I fjor ___ vi strømforbruket med ti prosent.", T, "i fjor"], ["Byen ___ trafikken siden 2015.", F, "siden 2015"], ["Neste år skal vi ___ kostnadene.", U, "neste år … skal"]]);
  VB(N, B2, "weak", null, "redusere|reduserer|reduserte|har redusert", "сокращать, уменьшать",
    [["Fabrikken ___ stadig utsleppa.", P, "stadig"], ["I fjor ___ vi straumforbruket med ti prosent.", T, "i fjor"], ["Byen ___ trafikken sidan 2015.", F, "sidan 2015"], ["Neste år skal vi ___ kostnadene.", U, "neste år … skal"]]);
  VB(B, B2, "weak", 2, "øke|øker|økte|har økt", "увеличивать(ся), расти",
    [["Prisene ___ hvert år.", P, "hvert år"], ["I fjor ___ salget kraftig.", T, "i fjor"], ["Antallet elever ___ siden 2010.", F, "siden 2010"], ["Neste år skal vi ___ budsjettet.", U, "neste år … skal"]]);
  VB(N, B2, "weak", null, "auke|aukar|auka|har auka", "увеличивать(ся), расти",
    [["Prisane ___ kvart år.", P, "kvart år"], ["I fjor ___ salet kraftig.", T, "i fjor"], ["Talet på elevar ___ sidan 2010.", F, "sidan 2010"], ["Neste år skal vi ___ budsjettet.", U, "neste år … skal"]]);
  VB(B, B2, "weak", 2, "analysere|analyserer|analyserte|har analysert", "анализировать",
    [["Forskerne ___ alltid dataene grundig.", P, "alltid"], ["I fjor ___ vi tusen svar.", T, "i fjor"], ["Vi ___ halvparten av materialet hittil.", F, "hittil"], ["I neste kapittel skal vi ___ resultatene.", U, "skal"]]);
  VB(N, B2, "weak", null, "analysere|analyserer|analyserte|har analysert", "анализировать",
    [["Forskarane ___ alltid dataa grundig.", P, "alltid"], ["I fjor ___ vi tusen svar.", T, "i fjor"], ["Vi ___ halvparten av materialet hittil.", F, "hittil"], ["I neste kapittel skal vi ___ resultata.", U, "skal"]]);
  VB(B, B2, "weak", 2, "overbevise|overbeviser|overbeviste|har overbevist", "убеждать",
    [["Hun ___ alltid publikum med gode argumenter.", P, "alltid"], ["I går ___ han sjefen om planen.", T, "i går"], ["Kampanjen ___ mange velgere hittil.", F, "hittil"], ["Jeg skal ___ deg om at jeg har rett.", U, "skal"]]);
  VB(N, B2, "weak", null, "overtyde|overtyder|overtydde|har overtydd", "убеждать",
    [["Ho ___ alltid publikum med gode argument.", P, "alltid"], ["I går ___ han sjefen om planen.", T, "i går"], ["Kampanjen ___ mange veljarar hittil.", F, "hittil"], ["Eg skal ___ deg om at eg har rett.", U, "skal"]]);
  VB(B, B2, "weak", 1, "forhandle|forhandler|forhandlet/forhandla|har forhandlet/har forhandla", "вести переговоры",
    [["Fagforeningen ___ om lønn hvert år.", P, "hvert år"], ["I fjor ___ vi fram en ny avtale.", T, "i fjor"], ["Partene ___ siden januar.", F, "siden januar"], ["I morgen skal vi ___ om prisen.", U, "i morgen … skal"]]);
  VB(N, B2, "weak", null, "forhandle|forhandlar|forhandla|har forhandla", "вести переговоры",
    [["Fagforeininga ___ om løn kvart år.", P, "kvart år"], ["I fjor ___ vi fram ei ny avtale.", T, "i fjor"], ["Partane ___ sidan januar.", F, "sidan januar"], ["I morgon skal vi ___ om prisen.", U, "i morgon … skal"]]);

  /* ===================== Strilamål из нюнорска ===================== */
  function verbAParts(s) { return String(s).split("/").map(function (w) { return w.length >= 4 ? D.verbA(w) : w; }).join("/"); }
  function strilVerb(v) {
    var c = JSON.parse(JSON.stringify(v)); c.variant = "stril"; c.verified = false;
    c.forms.infinitiv = verbAParts(c.forms.infinitiv);
    c.patternRu = v.patternRu + ". Инфинитив на -a. Не проверено носителем.";
    c.sentences = c.sentences.map(function (s) { return [D.aInf(s[0]), s[1], s[2]]; });
    return c;
  }
  out.filter(function (v) { return v.variant === "nynorsk"; }).forEach(function (v) { out.push(strilVerb(v)); });
  out.forEach(function (v) { C3.verbs.push(v); });
})(typeof window !== "undefined" ? window : globalThis);

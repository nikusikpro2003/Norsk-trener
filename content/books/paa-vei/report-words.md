# Отчёт по обработке words.json (SPEC-5, шаг 5)

Результат — `lexicon.json` рядом с этим файлом. Проверку делают `book-logic.js` (validateLexicon) и tests.html.

## Итого

- **Слова:** 446 уникальных записей (в words.json 447 строк; «tung» встречается в главах 3 и 13 и заведён в главе 3).
  - По типу: 310 word, 115 verb, 21 ting (только конкретные предметы с однозначным эмодзи).
  - По уровню: A1 — 162, A2 — 284.
- **Выражения:** 149. Из них 12 — грамматические модели, а не выражения. Они уйдут в блоки Grammatikk:
  - kvart på / kvart over / halv;
  - både – og;
  - foran / bak / under / over;
  - til høyre / til venstre;
  - for … siden;
  - for å – fordi;
  - å se … ut;
  - stor – større – størst;
  - liten – mindre – minst;
  - Det er lov å …;
  - derfor – fordi;
  - min egen / mitt eget / mine egne.
- **Уже были в общей базе:** 20 слов.
  - Глаголы: bo, snakke, forstå, skrive, lage, bruke, bestemme, anbefale, søke, redusere, selge, velge, kreve.
  - Ting: tallerken, flaske, skjerf, kvittering.
  - Ord: ofte, avtale, dessverre, mens.
- **Уже были в общей базе (выражения):** 6 — ha lyst til å, være glad i, legge merke til, Takk for sist, legge vekt på, ta det med ro.
- **Новые (шаг 6, главы 1–16):** все остальные слова и выражения добавлены в общую базу (букмол, A1/A2):
  - слова с 3 карточками выбора — `content8.js` (главы 1–3), `content9.js` (4–7), `content10.js` (8–11), `content11.js` (12–16);
  - глаголы с 4 предложениями;
  - 20 предметов Ting;
  - выражения с 3 пропусками.

  Каждое слово из words.json теперь связано с записью общей базы, это проверяет tests.html.
- **Изменения против words.json.** «solbriller» переведено из ting в word: слово только во мн. ч., задание «что это?» с артиклем для него невозможно.
- **Пары «Hør og velg».** Все помечены `ttsOk: true`, но вручную на голосе браузера не прослушаны.
- **Глаголы с частицей** не связываются с простым глаголом: å ta imot, å hilse på, å slappe av, å grue seg и другие.

## Сомнительные и исправленные слова

| Глава | Слово в списке | Что сделано |
|---|---|---|
| 4 | en presskanne | род в словаре: en/ei (kanne — женского рода); оставлены оба артикля |
| 13 | en sankthanskveld | слово существует, но чаще говорят *sankthansaften*; оставлено как есть |
| 16 | norskprøven | в списке определённая форма (название экзамена); словарная форма — *en norskprøve* |

Явных опечаток (несуществующих слов) не найдено.

Отдельной сверки с Norsk ordbank из этой среды не было: формы указаны по норме букмола и требуют выборочной проверки.

## Формы

У всех слов указаны все нормативные формы умеренного букмола, частотная — первой:
- слабые глаголы 1-го класса: *-et/-a* (snakket/snakka);
- существительные женского рода: *ei/en*, *-a/-en* (vekkerklokka/vekkerklokken);
- средний род во мн. ч.: *-ene/-a* (landene/landa).

Где формы нет, стоит «-»: например, у *kaos*, *ansvar*, *halvparten*.

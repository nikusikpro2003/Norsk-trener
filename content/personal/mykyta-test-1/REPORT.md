# Mykyta test 1 — отчёт об обработке

Исходник `../mykyta-test-1.json` не менялся. Результат: `deck.json` (заголовок) + `verbs.json` (37), `words.json` (49), `expressions.json` (15).
К каждому элементу добавлены объяснение, 1–2 примера, 3 неверных значения для выбора. У слов и глаголов есть 2–3 пропуска (всего 184), у выражений пропусков нет (SPEC-7 §3.3).
id элементов те же, что получаются из исходника, поэтому прогресс не потеряется.

## Исправлено в формах

| Элемент | Было | Стало | Почему |
|---|---|---|---|
| å si ifra | только *si ifra* | + *si fra* во всех формах | обе записи нормативны |
| å forsvinne | perfektum *har forsvunnet* | + *er forsvunnet* | обе допустимы (er — о результате) |
| et skilt | мн. ч. *skilt*, опр. *skiltene* | *skilt / skilter*, *skilta / skiltene* | допустимы оба варианта |
| et lager | мн. ч. *lagre*, опр. *lagrene* | *lager / lagre*, *lagra / lagrene* | допустимы оба варианта |
| et skift | опр. мн. *skiftene* | *skifta / skiftene* | допустимы оба |
| bred | *bred – bredt – brede* | + *brei – breitt – breie* | вариант brei нормативен |
| mange – flere – flest | pos *adjektiv* | pos *determinativ* | в грамматике это определитель (как *mye* — наречие) |
| vår – vårt – våre | pos *pronomen* | pos *determinativ* | притяжательные — определители |

## Уточнено в переводах и пометках

- **å pakke opp** — «развернуть (подарок, покупку)». Распаковать чемодан — чаще *pakke ut*. Добавлена пометка.
- **å veie** — «весить; взвешивать». Было только «взвешивать», а самое частое значение — «весить» (*Kofferten veier 20 kilo*).
- **endelig** — пометка «не окончательно» верна для наречия. Прилагательное *endelig* как раз значит «окончательный» (*et endelig svar*). Добавлено в пометку.
- **å klemme** — «обнимать; сжимать».
- **et skilt** — не путать с прилагательным *skilt* «разведённый». В общей базе есть только оно, поэтому связи нет.

## Сомнительное — проверь, пожалуйста

1. **å forandre**, **å krangle** — повелительное наклонение оставил как в исходнике: *forandre!*, *krangle!*. Укороченные *forandr!* и *krangl!* в словаре есть, но в речи почти не встречаются. Глаголы в таблице форм повелительное не спрашивают.
2. **å kunne** — повелительного наклонения нет, и это правильно. Таблица форм его не спрашивает.
3. **bekymret** — во мн. ч. после *være* оставил *bekymret* (*De er bekymret*). Форма *bekymrede* — только перед существительным.
4. **i stedet (for)** — в пропусках принимаются и раздельное, и слитное написание (*i stedet for / istedenfor*, *i stedet / istedet*).
5. **Пропуски, где ответ — парная форма, а не само слово**: *bort → borte*, *hit → her*, *ned → nede*. Так проверяется именно разница «куда / где» (как требует скилл), но ответ в таких пропусках — другое слово. В подсказке это сказано.

## Связи с общей базой (linkedItemId) — 25

Глаголы: gjenta, skjønne, forsvinne, hente, skifte, miste, krangle.
Слова: ansvar, endelig, flyktning, trygg, bekymret, deprimert, redd, lykkelig, selvstendig, utenfor, likevel, kjedelig, mulig, enig.
Выражения: ha lyst til å, det går bra, jeg vet ikke, ha rett.
Новых слов в общую базу не добавлено: набор личный.

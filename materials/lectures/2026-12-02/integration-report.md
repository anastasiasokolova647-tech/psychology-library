# Синхронізація бібліотеки · 02.12.2026

Джерело — [остання версія конспекту з шести записів](notes.md) у коміті `6d5fa84536841487b1b6582f53984c9d0c936287`. Версія враховує уточнення в [issue №3](https://github.com/anastasiasokolova647-tech/psychology-library/issues/3#issuecomment-7353868644).

**415 → 423 матеріали у 25 розділах.** Додано 8 карток, доповнено 10. Перші 415 об’єктів каталогу та вихідні конспекти збережено. Ідентифікатори й нормалізовані назви унікальні.

## Джерела попередніх лекцій

Зіставлено дерево `materials/lectures` з [попереднім пофайловим аудитом](../../../study/_work/sync-2026-11-29/audit.md) і перевірено, що його цільові ID є в каталозі. 112 попередніх файлів уже враховано в картках, зведених конспектах або службових покажчиках. Після цього аудиту додано лише грудневий конспект. Уточнення 25–28 листопада про четвертий рівень допомоги вже інтегроване в картку про реабілітацію, консультування та першу допомогу.

## Зіставлення грудневих тем

| Поняття | Картка на сайті | Дія |
| --- | --- | --- |
| Психогігієна психолога | [Самодопомога як професійна необхідність](https://anastasiasokolova647-tech.github.io/psychology-library/#note=n19-1) | Доповнено |
| Острівці відновлення | [Відновлення: життя поза роботою та невеликі приємні дії](https://anastasiasokolova647-tech.github.io/psychology-library/#note=lecture-20261028-11) | Доповнено |
| Тілесна усвідомленість | [Тіло як джерело інформації](https://anastasiasokolova647-tech.github.io/psychology-library/#note=n5-15) | Доповнено |
| Безоцінне слухання | [Активне слухання і контакт](https://anastasiasokolova647-tech.github.io/psychology-library/#note=n16-1) | Доповнено |
| Факт та інтерпретація | [Факт і інтерпретація — розрізнення](https://anastasiasokolova647-tech.github.io/psychology-library/#note=n6-1) | Доповнено |
| Автономія клієнта | [Порада, вправа і відповідальність клієнта](https://anastasiasokolova647-tech.github.io/psychology-library/#note=n14-2) | Доповнено |
| Емоційна грамотність | [Емоційна грамотність](https://anastasiasokolova647-tech.github.io/psychology-library/#note=dec02-literacy) | Додано |
| Вітальність | [Вітальність](https://anastasiasokolova647-tech.github.io/psychology-library/#note=dec02-vitality) | Додано |
| Афіліація | [Афіліація](https://anastasiasokolova647-tech.github.io/psychology-library/#note=dec02-affiliation) | Додано |
| Витривалість | [Стійкість](https://anastasiasokolova647-tech.github.io/psychology-library/#note=n11-12) | Доповнено |
| Вправа Позитивне слово | [Вправа Позитивне слово](https://anastasiasokolova647-tech.github.io/psychology-library/#note=dec02-positive-word) | Додано |
| Внутрішня посмішка | [Токсична позитивність](https://anastasiasokolova647-tech.github.io/psychology-library/#note=n14-18) | Доповнено |
| Ікігай | [Цінності як опора у невизначеності](https://anastasiasokolova647-tech.github.io/psychology-library/#note=n5-20) | Доповнено |
| Співведення тренінгу | [Співведення тренінгу](https://anastasiasokolova647-tech.github.io/psychology-library/#note=dec02-facilitation) | Додано |
| Підтримувальна спільнота | [Підтримувальна спільнота](https://anastasiasokolova647-tech.github.io/psychology-library/#note=dec02-community) | Додано |
| Нагадування про самодопомогу | [Щоденник як інструмент рефлексії](https://anastasiasokolova647-tech.github.io/psychology-library/#note=n11-15) | Доповнено |
| Мікропаузи та баланс праці й відпочинку | [Мікропаузи та баланс праці й відпочинку](https://anastasiasokolova647-tech.github.io/psychology-library/#note=dec02-microbreaks) | Додано |
| Готовність до навчання | [Готовність до навчання](https://anastasiasokolova647-tech.github.io/psychology-library/#note=dec02-learning) | Додано |

## Межі джерела

- Облік охоплює шість записів, перелічених у конспекті. Побутовий фрагмент 08:37:54 не дав окремої методики.
- Фізіологічні припущення з 09:43, нерозбірливі імена й цифри з 10:01:26 та приватні історії залишено поза картками. Невпізнані методики потребують звірки з презентаціями.
- Групові вправи, авторські ідеї та редакторські приклади мають навчальний характер. Відсутні процедури й ключі не реконструювалися.
- Пошук локальний. Розмовні формулювання додано до метаданих, назви та зміст доповнень — до текстового індексу.

## Перевірки

- Виконано всі 13 скриптів перевірки в `tests/`. Додано контроль збереження 415 наявних записів, джерела шести записів і ранжування 17 запитів, включно з 12 новими.
- Публікація статична. GitHub Pages обслуговує `index.html` та супутні файли без окремого компілятора. Перевірено версію офлайн-кешу та наявність локальних файлів, що завантажуються.
- Резервна копія перед змінами — [backup/main-before-2026-12-02-sync](https://github.com/anastasiasokolova647-tech/psychology-library/tree/backup/main-before-2026-12-02-sync).

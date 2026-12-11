# ScaleSetSwitcher

Перемикач набору шкал даних карти й діаграм: CARTOColors (за замовчуванням) або ColorBrewer.

## Правила

- Застосовуйте вибір через `applyAppearance({ scales })`: він ставить `data-scales` на `<html>`.
- Набір шкал змінює лише кольори даних: послідовні шкали (`map-seq-*`), карту зміни (`map-div-change-*`, крім нейтральної середини), категорії (`map-cat-*`) і серії діаграм (`chart-bar`, `chart-bar-selected`). Палітра інтерфейсу не змінюється, і навпаки.
- Ставте перемикач поруч із шарами чи легендою, а не серед налаштувань інтерфейсу: він стосується даних.
- Тримайте вибір в URL (`?scales=colorbrewer`), щоб посилання відкривалося з тими самими шкалами.
- Для Canvas-шарів передайте набір у `choroplethCanvasStyle(index, state, theme, palette, scales)`.

| Шкала | CARTOColors | ColorBrewer |
| --- | --- | --- |
| Основна послідовна | Teal | YlGnBu |
| Потреба або ризик | BurgYl | YlOrRd |
| Карта зміни | Earth | PuOr |
| Категорії | Safe | Dark2 (світла), Set2 (темна) |

## Пропси

`value`, `onChange`. Також `SCALE_SET_LABELS`, `SCALE_SETS`.

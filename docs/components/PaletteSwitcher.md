# PaletteSwitcher

Перемикач палітри кольорів інтерфейсу: Blueprint (за замовчуванням), Carbon або Astro UXDS.

## Правила

- Застосовуйте вибір через `applyAppearance({ palette })`: він ставить `data-palette` на `<html>`.
- Палітра змінює фони, текст, межі, кнопки, статуси й нейтральні кольори карти. Шкали даних не змінюються, щоб карти лишалися порівнянними: їх вибирає окремий `ScaleSetSwitcher`.
- Тримайте вибір в URL (`?palette=carbon`, `?palette=astro`), щоб посилання відкривалося з тією самою палітрою.

## Пропси

`value`, `onChange`. Також `applyAppearance`, `readAppearance`, `PALETTE_LABELS`.

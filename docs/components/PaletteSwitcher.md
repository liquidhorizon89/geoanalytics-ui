# PaletteSwitcher

Перемикач палітри кольорів інтерфейсу: Blueprint (за замовчуванням) або Carbon.

## Правила

- Застосовуйте вибір через `applyAppearance({ palette })`: він ставить `data-palette` на `<html>`.
- Палітра змінює фони, текст, межі, кнопки, статуси й нейтральні кольори карти. Шкали даних (CARTOColors, ColorBrewer) не змінюються, щоб карти лишалися порівнянними.
- Тримайте вибір в URL (`?palette=carbon`), щоб посилання відкривалося з тією самою палітрою.

## Пропси

`value`, `onChange`. Також `applyAppearance`, `readAppearance`, `PALETTE_LABELS`.

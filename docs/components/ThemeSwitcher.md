# ThemeSwitcher

Перемикач теми: світла або темна.

## Правила

- Застосовуйте вибір через `applyTheme(theme)`: він ставить `data-theme` на `<html>`. Поточну тему читає `readTheme()`.
- Для компактного заголовка достатньо IconButton зі значком сонця чи місяця; ThemeSwitcher — для налаштувань.

## Пропси

`value`, `onChange`. Також `THEME_LABELS`.

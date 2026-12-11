# CLAUDE.md — дизайн-система «Геоаналітика»

Бібліотека токенів і React-компонентів для геоаналітичного застосунку на Leaflet. Мова інтерфейсу — українська.

## Команди

- `npm run tokens:build` — після будь-якої зміни в `tokens/`.
- `npm run tokens:check` — контраст WCAG у всіх комбінаціях (Blueprint/Carbon/Astro × світла/темна × шкали CARTOColors/ColorBrewer); має бути 0 failures.
- `npm run lint:colors` — жодних літеральних кольорів поза згенерованими файлами.
- `npm run typecheck`, `npm run build`, `npm run dev` (демо).

Перед завершенням роботи: `npm run build && npm run typecheck && npm run lint:colors`.

## Правила

- **Єдине джерело значень — `tokens/*.tokens.json` (DTCG).** Не редагуйте `src/styles/tokens-*.css`, `src/tokens/tokens.ts`, `design-system/tokens.json`: їх генерує `npm run tokens:build`.
- **Жодних hex/rgb/hsl/oklch у компонентах, CSS і стилях карти.** Кольори — класи Tailwind з `src/styles/index.css` (`bg-panel`, `text-fg-secondary`, `border-line`…) або `var(--ga-…)`.
- **Новий колір = новий токен** з `$description` (для чого він), заданий для всіх палітр (Blueprint, `tokens/palettes/carbon/`, `tokens/palettes/astro/`) у світлій і темній темах, з перевіркою контрасту.
- **Шкали даних** (`map-seq-*`, `map-div-change-*` крім середини, `map-cat-*`, `chart-bar*`) задає набір шкал, а не палітра: CARTOColors у `tokens/semantic/` і `tokens/themes/dark/`, ColorBrewer у `tokens/scales/colorbrewer/`. Новий токен шкали додайте в обидва набори; збірка зупиниться, якщо ColorBrewer його не задає.
- **Палітра, тема й шкали — лише атрибути на `<html>`** (`data-palette`, `data-theme`, `data-scales`) через `applyAppearance()`; не ставте їх на вкладені елементи.
- **Текст — утиліти `type-*`** (`type-body`, `type-kpi`…). Не поєднуйте їх з `font-*` чи `text-[size]`.
- **Leaflet, SVG-шари:** клас через `choroplethStyle()` / `className`, колір через CSS `var(--ga-map-…)`. **Canvas-шари:** лише `choroplethCanvasStyle()` з кольорами з `tokens.ts`.
- **Порядок шарів:** панелі з `createMapPanes()`: choropleth → boundaries → labels → selection. Оверлеї над картою — `z-panel` і вище; контроли Leaflet мають z-index 1000.
- **Кожен KPI, легенда й таблиця мають `SourceFootnote`** (джерело, дата, покриття) і, де є оцінка, `DataQualityBadge`.
- **Хороплета — до 5 класів**; «Немає даних» — окремий клас зі штрихуванням; виділення — контуром, а не заливкою.
- **Статуси — лише `StatusBadge` / `StatusSymbol`**: колір + форма + підпис.
- **Без градієнтів, неону, тіней більших за `shadow-sm` на сторінці (`shadow-md` — лише меню й поповери), анімацій довших за `duration-base` (200 мс).**
- **UI спершу з цієї бібліотеки, потім shadcn/ui (`npx shadcn@latest add`).** Нових UI-бібліотек без запиту не додавати. Після додавання компонента shadcn приберіть змінні, які CLI допише в `src/styles/index.css`: вони вже прив'язані до токенів.
- **Компоненти мають працювати на React 18 і 19**: `forwardRef` для елементів із ref, без API лише з React 19.
- **Новий компонент:** файл у `src/components/<група>/`, експорт у `src/index.ts`, `src/stories/<Назва>.stories.tsx` (title «Група/Назва»), правила в `docs/components/<Назва>.md` (перше речення — суть).
- **Стан фільтрів, вибору й часу** в застосунку тримайте в URL.

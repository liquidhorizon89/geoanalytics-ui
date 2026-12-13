# CLAUDE.md — дизайн-система «Геоаналітика»

Бібліотека токенів і React-компонентів для геоаналітичного застосунку на Leaflet. Мова інтерфейсу — українська.

Документація дизайн-системи англійською: `design-system/README.md`, `design-system/cover.html`, `docs/components/*.md`, `$description` токенів і назви груп у stories. Тексти інтерфейсу в компонентах, stories і демо лишаються українськими; у документації українські приклади тексту дають із перекладом у дужках.

## Команди

- `npm run tokens:build` — після будь-якої зміни в `tokens/`.
- `npm run tokens:check` — контраст WCAG в обох темах (світла, темна); має бути 0 failures.
- `npm run lint:colors` — жодних літеральних кольорів поза згенерованими файлами.
- `npm run typecheck`, `npm run build`, `npm run dev` (демо).
- `npm run design-system:build` — файли дизайн-системи Claude в `design-system/project/` (не комітяться): токени, зібрані компоненти, картки зі stories, правила з `docs/components/`.

Перед завершенням роботи: `npm run build && npm run typecheck && npm run lint:colors`.

## Правила

- **Єдине джерело значень — `tokens/*.tokens.json` (DTCG).** Не редагуйте `src/styles/tokens-*.css`, `src/tokens/tokens.ts`, `design-system/tokens.json`: їх генерує `npm run tokens:build`.
- **Жодних hex/rgb/hsl/oklch у компонентах, CSS і стилях карти.** Кольори — класи Tailwind з `src/styles/index.css` (`bg-panel`, `text-fg-secondary`, `border-line`…) або `var(--ga-…)`.
- **Новий колір = новий токен** з `$description` англійською (для чого він): значення світлої теми в `tokens/semantic/`, темної — у `tokens/themes/dark/`, з перевіркою контрасту.
- **Кольори інтерфейсу — лише кроки IBM Carbon** (`{carbon.*}` у `tokens/primitives/color.tokens.json`); **шкали даних** (`map-seq-*`, `map-div-change-*`, `map-cat-*`, `chart-bar`, `chart-bar-selected`) — лише ColorBrewer (`{dataviz.*}`). Інших палітр і наборів шкал не додавати без запиту.
- **Тема — лише атрибут `data-theme` на `<html>`** через `applyTheme()`; не ставте його на вкладені елементи.
- **Текст — утиліти `type-*`** (`type-body`, `type-kpi`…). Не поєднуйте їх з `font-*` чи `text-[size]`.
- **Leaflet, SVG-шари:** клас через `choroplethStyle()` / `className`, колір через CSS `var(--ga-map-…)`. **Canvas-шари:** лише `choroplethCanvasStyle()` з кольорами з `tokens.ts`.
- **Порядок шарів:** панелі з `createMapPanes()`: choropleth → boundaries → labels → selection. Оверлеї над картою — `z-panel` і вище; контроли Leaflet мають z-index 1000. Легенду, перемикач підкладки й `CompareTray` передавайте в `mapOverlay` оболонки `AppShell`, а не в `children`: у макеті `floating` вони стають у вільну від панелей область карти.
- **Кожен KPI, легенда й таблиця мають `SourceFootnote`** (джерело, дата, покриття) і, де є оцінка, `DataQualityBadge`.
- **Хороплета — до 5 класів**; «Немає даних» — окремий клас зі штрихуванням; виділення — контуром, а не заливкою.
- **Напівпрозорих фонів два, обидва разом із `backdrop-blur-md`.** `bg-on-map` — легенда й контроли над картою; на ньому лише `text-fg` і `text-fg-secondary`, а посилання, поля й статуси над картою — на суцільному `bg-raised`. `bg-panel-floating` — лише панелі макета `floating` в `AppShell` (ставить сама оболонка); на ньому можна все, що й на `bg-panel`, крім серій діаграм (вони в `Card`). Прозорішими ці токени не робити: `npm run tokens:check` перевіряє обидва над кожною заливкою карти. Модифікаторів прозорості на фонах (`bg-raised/80`) не додавати.
- **Діаграми — лише `ChartContainer`** (shadcn Chart на Recharts) у `Card` із `SourceFootnote`. Одна серія — `var(--ga-chart-bar)`, кілька — `var(--chart-1)`…`var(--chart-4)`, до 4 серій; осям, сітці й `ReferenceLine` кольорів не задавати; на кожній серії `isAnimationActive={false}`. Інших бібліотек діаграм не додавати.
- **Статуси — лише `StatusBadge` / `StatusSymbol`**: колір + форма + підпис.
- **Без градієнтів, неону, тіней більших за `shadow-sm` на сторінці (`shadow-md` — лише меню й поповери), анімацій довших за `duration-base` (200 мс).**
- **Базові компоненти (`src/components/ui/`) — це код shadcn/ui (new-york-v4) з API оригіналу.** Не міняйте назви пропсів, варіантів і `data-slot`; відмінності від оригіналу записуйте в коментарі на початку файлу. Власні зручності (IconButton, TooltipValues) — окремими компонентами поверх них.
- **UI спершу з цієї бібліотеки, потім shadcn/ui (`npx shadcn@latest add`).** Нових UI-бібліотек без запиту не додавати. Після додавання компонента shadcn:
  - приберіть змінні, які CLI допише в `src/styles/index.css`: вони вже прив'язані до токенів;
  - загорніть елементи з ref у `forwardRef` (React 18);
  - замініть `z-50` на `z-overlay` (меню, поповери, діалоги) або `z-tooltip`: інакше вони опиняться під панелями й картою;
  - висоти — `h-control`, `h-control-sm`, `h-control-lg` замість `h-9`/`h-8`/`h-10`; текст — `type-*` замість `text-sm font-medium`;
  - стани — токени (`hover:bg-primary-hover`, `disabled:bg-disabled disabled:text-fg-disabled`) замість прозорості; приберіть `outline-none` і `focus-visible:ring-*` (фокус дає глобальна рамка 2 px), `dark:`-класи, `bg-white`/`text-white`;
  - імпорти всередині `src/` — відносні (`../../lib/cn`), не `@/…`: бібліотека публікує типи;
  - додайте коментар про відмінності, експорт у `src/index.ts`, story й `docs/components/<Назва>.md`.
- **Компоненти мають працювати на React 18 і 19**: `forwardRef` для елементів із ref, без API лише з React 19.
- **Новий компонент:** файл у `src/components/<група>/`, експорт у `src/index.ts`, `src/stories/<Назва>.stories.tsx` (title «Група/Назва», група — `Base`, `Data`, `Map` або `Shell`), правила англійською в `docs/components/<Назва>.md` (перше речення — суть).
- **Stories — це картки галереї дизайн-системи.** Кожна story має рендеритися сама, без застосунку; якщо компонент розтягується на ширину контейнера або відкриває список, задайте `parameters: { preview: { itemWidth, layout, height } }`. Правила користування системою для галереї — у `design-system/README.md`, обкладинка — `design-system/cover.html` (кольори лише `var(--<токен>)`).
- **Стан фільтрів, вибору й часу** в застосунку тримайте в URL.

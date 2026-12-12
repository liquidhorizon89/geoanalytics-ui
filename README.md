# Геоаналітика — дизайн-система

Токени, React-компоненти й стилі Leaflet для вебзастосунку геопросторової аналітики, на основі якого ухвалюють бізнес-рішення. Інтерфейс стриманий і щільний: колір лише для даних і статусів, поруч із кожним числом видно джерело й дату.

- **Токени:** DTCG-файли в `tokens/` → Style Dictionary → CSS-змінні `--ga-*`, TypeScript-об'єкт і файл для дизайн-системи Claude.
- **Компоненти:** 32 компоненти: базові — код shadcn/ui (Radix + Tailwind v4) з нашими розмірами й кольорами, решта — власні для геоаналітики. Кольори лише з токенів.
- **Карта:** стилі й помічники для Leaflet: хороплета класами CSS, штрихування «Немає даних», порядок шарів.
- **Демо:** екран «Огляд області» на умовних територіях.

## Швидкий старт

```bash
npm install
npm run dev          # демо на http://localhost:5173
npm run build        # токени → перевірка контрасту → бібліотека в dist/
npm run typecheck
npm run lint:colors  # жодних літеральних кольорів поза токенами
```

## Демо на GitHub Pages

Демо публікується автоматично при кожному push у `main` (`.github/workflows/deploy-pages.yml`): https://liquidhorizon89.github.io/geoanalytics-ui/

Один раз увімкніть публікацію: **Settings → Pages → Build and deployment → Source: GitHub Actions**. Збірка також перевіряє контраст токенів і відсутність літеральних кольорів.

**Підкладка CARTO.** Растрові тайли CARTO потребують безкоштовного ключа (carto.com/basemaps/apikey). Додайте його як секрет репозиторію `CARTO_BASEMAP_KEY` (Settings → Secrets and variables → Actions), а для локальної роботи — у `.env.local` (зразок у `.env.example`). З ключем демо типово показує підкладку в тон темі: Dark Matter у темній, Positron у світлій; іншу або «Без підкладки» вибирають перемикачем на карті. Без ключа демо працює без підкладки. Ключ видно в адресах тайлів у браузері — це нормально для ключа підкладки; не комітьте його в репозиторій.

## Підключення в застосунку

```tsx
import "leaflet/dist/leaflet.css";
import "geoanalytics-ui/styles.css";          // токени, утиліти, стилі Leaflet
import { AppShell, KpiCard, MapLegend } from "geoanalytics-ui";
import { choroplethStyle, classIndex, quantileBreaks, installNodataPattern } from "geoanalytics-ui/leaflet";

import { applyTheme } from "geoanalytics-ui";
applyTheme("dark"); // атрибут data-theme на <html>
```

Якщо застосунок сам використовує Tailwind, імпортуйте `src/styles/index.css` у свій CSS і додайте свої файли: `@source "../app";`.

## Кольори

**Інтерфейс — палітра IBM Carbon** (`@carbon/colors` 11.63.0, `@carbon/themes` 11.87.0): фони, текст, межі, кнопки, статуси й нейтральні кольори карти. Світла тема — Carbon g10, темна — g100. Тему вмикає атрибут `data-theme="dark"` на `<html>` (`applyTheme()`); перемикач — `ThemeSwitcher`. Демо відкривається в темній темі; світла зберігається в URL: `?theme=light`.

**Дані на карті й у діаграмах — шкали ColorBrewer** (`colorbrewer` 1.7.0):

| Шкала | ColorBrewer | Токени |
| --- | --- | --- |
| Основна послідовна | YlGnBu, 5 класів | `map-seq-default-1`…`5`, `chart-bar`, `chart-bar-selected` |
| Потреба або ризик | YlOrRd, 5 класів | `map-seq-alert-1`…`5` |
| Карта зміни | PuOr, 5 класів | `map-div-change-m2`…`p2` |
| Категорії | Dark2 (світла тема), Set2 (темна) | `map-cat-1`…`8` |

- У темній темі порядок послідовних шкал обернено, щоб більші значення були світлішими.
- Нейтральна середина карти зміни у світлій темі — світло-сіра з PuOr, у темній — сірий крок Carbon.
- Де офіційні кольори Carbon не проходять контраст на наших фонах, взято сусідній крок того ж відтінку: посилання світлої теми — `blue70`, статуси «Серйозно» й «Увага» у світлій темі — `orange60` і `yellow60`.
- Перевірка контрасту проходить обидві теми.

## Принципи

1. **Колір — лише для даних і статусів.** Інтерфейс сірий, один акцент (`intent-primary`) для основної дії.
2. **Поруч із кожним числом — джерело, дата й покриття** (`SourceFootnote`), а також якість (`DataQualityBadge`).
3. **«Немає даних» — окремий клас** зі штрихуванням, ніколи не нульовий клас шкали.
4. **Хороплета — до 5 класів**, одна змінна на карті одночасно; метод класифікації видно в легенді.
5. **Виділення — контуром, не заливкою.** Вибір на карті й у таблиці — один стан.
6. **Статуси — шість рівнів за моделлю Astro UXDS**, завжди колір + форма значка + підпис.
7. **Тиша:** без градієнтів, неону, тіней більших за `shadow-sm` на сторінці, анімацій довших за 200 мс; табличні цифри в KPI й таблицях.
8. **Порівняння — спільна шкала**, до 4 територій з номерами 1–4.

## Токени

| Файл | Що всередині |
| --- | --- |
| `tokens/primitives/color.tokens.json` | Кроки палітри Carbon і шкали ColorBrewer |
| `tokens/semantic/ui.tokens.json` | Фони, текст, межі, фокус, інтенти, статуси, якість |
| `tokens/semantic/map.tokens.json` | Підкладка, межі, шкали даних, «Немає даних», стани карти, графіки |
| `tokens/themes/dark/*.tokens.json` | Перевизначення для темної теми |
| `tokens/size.tokens.json` | Відступи, радіуси, лінії, прозорість якості, висоти, шари, брейкпоінти, рух, тіні |
| `tokens/typography.tokens.json` | Шрифти й 10 текстових стилів |

`npm run tokens:build` генерує:

- `src/styles/tokens-light.css` і `tokens-dark.css` — змінні `--ga-<назва>` для світлої й темної теми;
- `src/tokens/tokens.ts` — кольори як рядки для Leaflet Canvas, PNG-експорту й тестів;
- `design-system/tokens.json` — той самий набір у форматі сторінки дизайн-системи Claude.

**Щоб змінити колір:** правте лише `tokens/*.tokens.json`, потім `npm run tokens:build` і `npm run tokens:check` (контраст WCAG в обох темах: текст ≥ 4.5:1, межі полів, фокус, статуси й графіки ≥ 3:1).

## Карта (Leaflet)

- **SVG-рендерер (за замовчуванням):** `choroplethStyle(classIndex(value, breaks), { scale, quality })` ставить класи, кольори дає CSS. Тема перемикається без перемальовування шарів.
- **Canvas-рендерер (`preferCanvas`, тисячі полігонів):** CSS не діє — `choroplethCanvasStyle(index, state, theme)` бере кольори з `tokens.ts`; при зміні теми викликайте `setStyle`.
- **Стани:** `setPathState(layer, { hovered, selected, compared })` — без перестворення шару.
- **«Немає даних»:** `installNodataPattern(map)` після додавання першого векторного шару.
- **Порядок шарів:** `createMapPanes(map)` → панелі `choropleth` → `boundaries` → `labels` → `selection`.
- **Контроли:** рідні контроли Leaflet уже стилізовані токенами; `BasemapSwitcher` — з бібліотеки. Контроли Leaflet мають z-index 1000, тож `AppShell` ізолює область карти.
- **Плаваючий макет:** `<AppShell layout="floating">` кладе карту на весь екран, а панелі плавають над нею. Легенду й перемикач підкладки передавайте в `mapOverlay`; зум, масштаб і атрибуція Leaflet самі стають у вільну область (змінні `--ga-map-inset-*`), а у `fitBounds` додайте ті самі відступи.
- **Фон над картою:** легенда, зум, перемикач підкладки й масштаб мають напівпрозорий фон `surface-on-map` (клас `bg-on-map`, непрозорість 90%). На ньому лише основний і другорядний текст; атрибуція й `CompareTray` лишаються на суцільному `surface-raised`. Панелі плаваючого макета мають фон `surface-panel-floating` (непрозорість 85% у світлій темі, 90% у темній): це межа, за якої текст, посилання, статуси й рамки полів на панелі ще проходять контраст над будь-якою картою. Під обома фонами карта розмита (`backdrop-blur-md`). `npm run tokens:check` перевіряє обидва над кожною заливкою карти, чорним і білим.
- **Підкладка:** для хороплет найчистіше без підкладки. Демо вміє CARTO Positron і Dark Matter з ключем `VITE_CARTO_BASEMAP_KEY` і типово бере ту, що в тон темі; перевірте умови CARTO Basemaps для свого використання.

## Компоненти

| Група | Компоненти |
| --- | --- |
| Основні (shadcn/ui) | Button, Input, Label, Field, Select, Checkbox, Switch, Tabs, Breadcrumb, Tooltip, Slider, Separator, Card, ChartContainer (+ ChartTooltip, ChartLegend); власний IconButton поверх Button і Tooltip |
| Дані | StatusBadge (+ StatusSymbol), DataQualityBadge, SourceFootnote, KpiCard, AttributeTable, EmptyState, TooltipValues |
| Карта | MapLegend, LayerListItem, MapControls (+ BasemapSwitcher, ScaleBar), IndicatorPicker, TimeSlider |
| Оболонка | AppShell, SidePanel, FilterChip, CompareTray (+ CompareNumber), ThemeSwitcher |

Правила кожного — у `docs/components/<Назва>.md`, приклади — у `src/stories/<Назва>.stories.tsx`.

### Основні компоненти — це shadcn/ui

Файли в `src/components/ui/` — код компонентів shadcn/ui (стиль new-york-v4, Radix через пакет `radix-ui`) з тим самим API, що й у документації shadcn: `<Button variant="outline">`, `<Select><SelectTrigger>…`, `<Field><FieldLabel>…`. Вигляд наш: кожен файл починається з коментаря, чим він відрізняється від оригіналу.

| Що | shadcn/ui за замовчуванням | У «Геоаналітиці» |
| --- | --- | --- |
| Висота контролів | 36 px (`sm` 32, `xs` 24, `lg` 40) | 32 px (`sm` і `xs` 24, `lg` 40), з токенів `size-control-*` |
| Стани кнопок | прозорість кольору (`/90`), вимкнено — 50% прозорості | окремі токени hover / active і сірі токени вимкненого стану |
| Фокус | розмите кільце 3 px | чітка рамка 2 px кольору `focus-ring` |
| Помилка поля | червоний текст і рамка | значок-ромб і рамка; текст основного кольору |
| Вкладки | сегменти на сірому тлі | підкреслення (`variant="line"` за замовчуванням); сегменти — `variant="default"` |
| Підказка | темна плашка зі стрілкою | світла плашка з рамкою, затримка 300 мс |
| Список Select | поверх поля | під полем від лівого краю; шар `z-overlay`, щоб бути над картою |
| Refs | React 19 (ref як проп) | `forwardRef`, працює на React 18 і 19 |
| Картка | кут 12 px, відступи 24 px, тінь | кут `radius-md`, відступи 16 px, без тіні |
| Діаграми | кольори серій `--chart-1…5`, підписи осей сірі за замовчуванням Recharts | серії з ColorBrewer (`--chart-1…4` = `map-cat-1…4`), осі, сітка й лінії-орієнтири з токенів `chart-*`, числа у форматі uk-UA |

**Додати ще один компонент shadcn** (Dialog, Popover, DropdownMenu, Table…): `npx shadcn@latest add <назва>`. Він одразу візьме наші кольори, радіуси й кнопки, бо стандартні змінні shadcn (`--color-background`, `--color-primary`, `--color-chart-1`, `--color-sidebar`…) прив'язані до токенів у `src/styles/index.css`, а `tw-animate-css` уже підключено. Після цього підженіть файл під систему (перелік — у [CLAUDE.md](CLAUDE.md)): `forwardRef`, шар `z-overlay` замість `z-50`, висоти й текст із токенів, відносні імпорти, story й правила.

Код shadcn копіюється в репозиторій і сам не оновлюється. Щоб підтягнути зміни з оригіналу, порівняйте файл із поточною версією в [shadcn-ui/ui](https://github.com/shadcn-ui/ui) (`apps/v4/registry/new-york-v4/ui/`) і перенесіть потрібне, зберігши відмінності з коментаря на початку файлу. Поточний код узято з коміту `c666d3c` (8 грудня 2026).

### Діаграми

`ChartContainer`, `ChartTooltip` і `ChartLegend` — це компонент Chart із shadcn/ui на [Recharts](https://recharts.org) 3.8.0. Діаграму складають із примітивів Recharts усередині контейнера:

```tsx
import { Bar, BarChart, CartesianGrid, XAxis } from "recharts";
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from "geoanalytics-ui";

const config = { coverage: { label: "Покриття, %", color: "var(--ga-chart-bar)" } } satisfies ChartConfig;

<ChartContainer config={config} className="aspect-auto h-44 w-full">
  <BarChart accessibilityLayer data={rows}>
    <CartesianGrid vertical={false} />
    <XAxis dataKey="year" tickLine={false} axisLine={false} />
    <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
    <Bar dataKey="coverage" fill="var(--color-coverage)" radius={2} isAnimationActive={false} />
  </BarChart>
</ChartContainer>
```

- Приклади з документації shadcn працюють без змін: `color: "var(--chart-1)"` бере категоріальний колір даних.
- Готові приклади: стовпчики, рейтинг із вибраною територією й медіаною, лінії порівняння, складені площі, кільцева діаграма — у `src/stories/ChartContainer.stories.tsx`; правила — у `docs/components/ChartContainer.md`.
- Приклад у застосунку — `demo/trend-chart.tsx`: динаміка вибраної громади проти медіани області в профілі громади (лінія `chart-bar-selected`, медіана — пунктир `chart-reference`, точка поточного періоду підписана).
- `recharts` встановлюється разом із бібліотекою. На React 18 додайте в застосунок `react-is` тієї ж версії, що й React: цього вимагає Recharts.
- Легенда переноситься на новий рядок у вузьких панелях: `ChartLegend` перевимірює її після зміни ширини.

## Дизайн-система в Claude

`npm run design-system:build` збирає з репозиторію файли дизайн-системи Claude в `design-system/project/` (тека не комітиться):

| Файл дизайн-системи | Звідки |
| --- | --- |
| `tokens.json` | `design-system/tokens.json`: дві теми, світла й темна |
| `README.md` | `design-system/README.md` — правила користування системою для того, хто з неї будує |
| `components/bundle.js`, `bundle.css`, `index.d.ts` | `src/index.ts` і Recharts одним скриптом (`window.GeoanalyticsUI`, примітиви діаграм у `GeoanalyticsUI.Recharts`, React 18 зі сторінки), стилі й типи |
| `components/<Назва>/preview.html` | `src/stories/<Назва>.stories.tsx`: кожна story — приклад на картці |
| `components/<Назва>/README.md` | `docs/components/<Назва>.md` |
| `components/Cover/preview.html` | `design-system/cover.html` — обкладинка |

- **Теми на сторінці.** Сторінка оголошує токени як `--<назва>` для кожної теми, тому в зібраному `bundle.css` змінні компонентів посилаються на них: `--ga-<назва>: var(--<назва>)`. Тема й правки токенів на сторінці одразу видно в прев'ю.
- **Вигляд картки** задає story: `parameters: { preview: { layout: "column", itemWidth: 280, height: 200 } }` (усі поля необов'язкові; опис — у `scripts/build-design-system.mjs`).
- **Оновити систему після змін у коді:** зберіть файли й попросіть Claude опублікувати `design-system/project/` у дизайн-систему (або синхронізуйте кнопкою GitHub на її сторінці). Файл-індекс `design-system.json` пише той, хто публікує.

## Атрибуція

Джерела кольорів і ліцензії — у [NOTICE.md](NOTICE.md). Кольори інтерфейсу — IBM Carbon, Apache 2.0. This product includes color specifications and designs developed by Cynthia Brewer (http://colorbrewer.org/).

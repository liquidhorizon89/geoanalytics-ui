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

**Підкладка CARTO.** Растрові тайли CARTO потребують безкоштовного ключа (carto.com/basemaps/apikey). Додайте його як секрет репозиторію `CARTO_BASEMAP_KEY` (Settings → Secrets and variables → Actions), а для локальної роботи — у `.env.local` (зразок у `.env.example`). Без ключа демо працює без підкладки. Ключ видно в адресах тайлів у браузері — це нормально для ключа підкладки; не комітьте його в репозиторій.

## Підключення в застосунку

```tsx
import "leaflet/dist/leaflet.css";
import "geoanalytics-ui/styles.css";          // токени, утиліти, стилі Leaflet
import { AppShell, KpiCard, MapLegend } from "geoanalytics-ui";
import { choroplethStyle, classIndex, quantileBreaks, installNodataPattern } from "geoanalytics-ui/leaflet";

import { applyAppearance } from "geoanalytics-ui";
applyAppearance({ palette: "carbon", theme: "dark", scales: "colorbrewer" }); // атрибути data-palette, data-theme, data-scales на <html>
```

## Палітри й шкали

Вигляд задають три незалежні вибори, кожен — атрибут на `<html>` (через `applyAppearance()`):

**Палітра інтерфейсу** (`data-palette`) — фони, текст, межі, кнопки, статуси й нейтральні кольори карти:

| Палітра | Атрибут | Звідки значення |
| --- | --- | --- |
| Blueprint (за замовчуванням) | — | `@blueprintjs/colors` 5.1.16 |
| Carbon | `data-palette="carbon"` | `@carbon/colors` 11.63.0, теми g10 і g100 з `@carbon/themes` 11.87.0 |
| Astro UXDS | `data-palette="astro"` | `@astrouxds/tokens` 1.14.0: темна тема Astro (основна) і light-theme |

**Тема** (`data-theme="dark"`) — світла або темна, для будь-якої палітри.

**Набір шкал даних** (`data-scales`) — кольори даних на карті й у діаграмах, незалежно від палітри:

| Шкала | CARTOColors (за замовчуванням) | ColorBrewer (`data-scales="colorbrewer"`) |
| --- | --- | --- |
| Основна послідовна | Teal | YlGnBu |
| Потреба або ризик | BurgYl | YlOrRd |
| Карта зміни | Earth | PuOr |
| Категорії | Safe | Dark2 (світла), Set2 (темна) |

- Перемикачі: `PaletteSwitcher`, `ThemeSwitcher`, `ScaleSetSwitcher`. У демо вибір зберігається в URL: `?palette=astro&theme=dark&scales=colorbrewer`.
- Нейтральна середина карти зміни належить палітрі й темі, а не набору шкал.
- Де оригінальні кольори не проходять контраст на наших фонах, взято сусідній крок того ж відтінку, і це описано в `$description` токена. Carbon: посилання світлої теми — `blue70`, статуси «Серйозно» й «Увага» у світлій темі — `orange60` і `yellow60`. Astro: статуси світлої теми на кілька кроків темніші за офіційні (яскраві статуси Astro розраховані на темний фон).
- Перевірка контрасту проходить усі шість комбінацій палітра × тема з обома наборами шкал.

Якщо застосунок сам використовує Tailwind, імпортуйте `src/styles/index.css` у свій CSS і додайте свої файли: `@source "../app";`.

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
| `tokens/primitives/color.tokens.json` | Палітри Blueprint, Carbon, Astro і шкали CARTOColors / ColorBrewer |
| `tokens/semantic/ui.tokens.json` | Фони, текст, межі, фокус, інтенти, статуси, якість |
| `tokens/semantic/map.tokens.json` | Підкладка, межі, шкали даних, «Немає даних», стани карти, графіки |
| `tokens/themes/dark/*.tokens.json` | Перевизначення для темної теми |
| `tokens/palettes/carbon/`, `tokens/palettes/astro/` (`light`, `dark`) | Палітри Carbon і Astro: перевизначення кольорів інтерфейсу для світлої й темної тем |
| `tokens/scales/colorbrewer/` (`light`, `dark`) | Набір шкал ColorBrewer: усі токени шкал даних |
| `tokens/size.tokens.json` | Відступи, радіуси, лінії, прозорість якості, висоти, шари, брейкпоінти, рух, тіні |
| `tokens/typography.tokens.json` | Шрифти й 10 текстових стилів |

`npm run tokens:build` генерує:

- `src/styles/tokens-*.css` — змінні `--ga-<назва>`: базові (`light`, `dark`), палітри (`carbon-*`, `astro-*`) і набори шкал (`scales-colorbrewer-*`);
- `src/tokens/tokens.ts` — кольори як рядки для Leaflet Canvas, PNG-експорту й тестів;
- `design-system/tokens.json` — той самий набір у форматі сторінки дизайн-системи Claude.

**Щоб змінити колір:** правте лише `tokens/*.tokens.json`, потім `npm run tokens:build` і `npm run tokens:check` (контраст WCAG у всіх комбінаціях палітра × тема × шкали: текст ≥ 4.5:1, межі полів, фокус, статуси й графіки ≥ 3:1).

## Карта (Leaflet)

- **SVG-рендерер (за замовчуванням):** `choroplethStyle(classIndex(value, breaks), { scale, quality })` ставить класи, кольори дає CSS. Тема перемикається без перемальовування шарів.
- **Canvas-рендерер (`preferCanvas`, тисячі полігонів):** CSS не діє — `choroplethCanvasStyle(index, state, theme)` бере кольори з `tokens.ts`; при зміні теми викликайте `setStyle`.
- **Стани:** `setPathState(layer, { hovered, selected, compared })` — без перестворення шару.
- **«Немає даних»:** `installNodataPattern(map)` після додавання першого векторного шару.
- **Порядок шарів:** `createMapPanes(map)` → панелі `choropleth` → `boundaries` → `labels` → `selection`.
- **Контроли:** рідні контроли Leaflet уже стилізовані токенами; `BasemapSwitcher` — з бібліотеки. Контроли Leaflet мають z-index 1000, тож `AppShell` ізолює область карти.
- **Підкладка:** для хороплет найчистіше без підкладки. Демо вміє CARTO Positron і Dark Matter з ключем `VITE_CARTO_BASEMAP_KEY`; перевірте умови CARTO Basemaps для свого використання.

## Компоненти

| Група | Компоненти |
| --- | --- |
| Основні (shadcn/ui) | Button, Input, Label, Field, Select, Checkbox, Switch, Tabs, Breadcrumb, Tooltip, Slider, Separator; власний IconButton поверх Button і Tooltip |
| Дані | StatusBadge (+ StatusSymbol), DataQualityBadge, SourceFootnote, KpiCard, AttributeTable, EmptyState, TooltipValues |
| Карта | MapLegend, LayerListItem, MapControls (+ BasemapSwitcher, ScaleBar), IndicatorPicker, TimeSlider |
| Оболонка | AppShell, SidePanel, FilterChip, CompareTray (+ CompareNumber), PaletteSwitcher, ThemeSwitcher, ScaleSetSwitcher |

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

**Додати ще один компонент shadcn** (Dialog, Popover, DropdownMenu, Table…): `npx shadcn@latest add <назва>`. Він одразу візьме наші кольори, радіуси й кнопки, бо стандартні змінні shadcn (`--color-background`, `--color-primary`, `--color-chart-1`, `--color-sidebar`…) прив'язані до токенів у `src/styles/index.css`, а `tw-animate-css` уже підключено. Після цього підженіть файл під систему (перелік — у [CLAUDE.md](CLAUDE.md)): `forwardRef`, шар `z-overlay` замість `z-50`, висоти й текст із токенів, відносні імпорти, story й правила.

Код shadcn копіюється в репозиторій і сам не оновлюється. Щоб підтягнути зміни з оригіналу, порівняйте файл із поточною версією в [shadcn-ui/ui](https://github.com/shadcn-ui/ui) (`apps/v4/registry/new-york-v4/ui/`) і перенесіть потрібне, зберігши відмінності з коментаря на початку файлу. Поточний код узято з коміту `c666d3c` (8 грудня 2026).

## Дизайн-система в Claude

`npm run design-system:build` збирає з репозиторію файли дизайн-системи Claude в `design-system/project/` (тека не комітиться):

| Файл дизайн-системи | Звідки |
| --- | --- |
| `tokens.json` | `design-system/tokens.json`: шість тем (Blueprint, Carbon і Astro, світла й темна); набір шкал ColorBrewer — токенами `colorbrewer-*` |
| `README.md` | `design-system/README.md` — правила користування системою для того, хто з неї будує |
| `components/bundle.js`, `bundle.css`, `index.d.ts` | `src/index.ts` одним скриптом (`window.GeoanalyticsUI`, React 18 зі сторінки), стилі й типи |
| `components/<Назва>/preview.html` | `src/stories/<Назва>.stories.tsx`: кожна story — приклад на картці |
| `components/<Назва>/README.md` | `docs/components/<Назва>.md` |
| `components/Cover/preview.html` | `design-system/cover.html` — обкладинка |

- **Теми на сторінці.** Сторінка оголошує токени як `--<назва>` для кожної теми, тому в зібраному `bundle.css` змінні компонентів посилаються на них: `--ga-<назва>: var(--<назва>)`. Перемикання теми й правки токенів на сторінці одразу видно в прев'ю.
- **Вигляд картки** задає story: `parameters: { preview: { layout: "column", itemWidth: 280, height: 200 } }` (усі поля необов'язкові; опис — у `scripts/build-design-system.mjs`).
- **Оновити систему після змін у коді:** зберіть файли й попросіть Claude опублікувати `design-system/project/` у дизайн-систему (або синхронізуйте кнопкою GitHub на її сторінці). Файл-індекс `design-system.json` пише той, хто публікує.

## Атрибуція

Палітри й ліцензії — у [NOTICE.md](NOTICE.md). Кольори Carbon — IBM, Apache 2.0. Кольори Astro — Rocket Communications. This product includes color specifications and designs developed by Cynthia Brewer (http://colorbrewer.org/). CARTOColors by CARTO, CC-BY 4.0.

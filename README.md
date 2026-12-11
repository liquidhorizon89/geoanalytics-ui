# Геоаналітика — дизайн-система

Токени, React-компоненти й стилі Leaflet для вебзастосунку геопросторової аналітики, на основі якого ухвалюють бізнес-рішення. Інтерфейс стриманий і щільний: колір лише для даних і статусів, поруч із кожним числом видно джерело й дату.

- **Токени:** DTCG-файли в `tokens/` → Style Dictionary → CSS-змінні `--ga-*`, TypeScript-об'єкт і файл для дизайн-системи Claude.
- **Компоненти:** 26 компонентів на конвенціях shadcn/ui (Radix + Tailwind v4), кольори лише з токенів.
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
applyAppearance({ palette: "carbon", theme: "dark" }); // атрибути data-palette і data-theme на <html>
```

## Палітри: Blueprint і Carbon

Кольори інтерфейсу можна перемикати між двома палітрами, кожна у світлій і темній темі:

| Палітра | Світла | Темна | Звідки значення |
| --- | --- | --- | --- |
| Blueprint (за замовчуванням) | `<html>` без атрибутів | `data-theme="dark"` | `@blueprintjs/colors` 5.1.16 |
| Carbon | `data-palette="carbon"` | `data-palette="carbon" data-theme="dark"` | `@carbon/colors` 11.63.0, теми g10 і g100 з `@carbon/themes` 11.87.0 |

- Палітра змінює фони, текст, межі, кнопки, статуси й нейтральні кольори карти (підкладка, межі, підписи, графіки).
- Шкали даних карти (CARTOColors, ColorBrewer) однакові в обох палітрах, щоб карти лишалися порівнянними.
- Перемикачі: `PaletteSwitcher`, `ThemeSwitcher`, функція `applyAppearance()`. У демо вибір зберігається в URL: `?palette=carbon&theme=dark`.
- Кольори Carbon у токенах трохи скориговані там, де оригінал не проходить контраст на наших фонах: посилання світлої теми — `blue70`, статуси «Серйозно» й «Увага» у світлій темі — `orange60` і `yellow60`.
- Перевірка контрасту проходить усі чотири комбінації.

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
| `tokens/primitives/color.tokens.json` | Палітра Blueprint і шкали CARTOColors / ColorBrewer |
| `tokens/semantic/ui.tokens.json` | Фони, текст, межі, фокус, інтенти, статуси, якість |
| `tokens/semantic/map.tokens.json` | Підкладка, межі, шкали даних, «Немає даних», стани карти, графіки |
| `tokens/themes/dark/*.tokens.json` | Перевизначення для темної теми |
| `tokens/palettes/carbon/light.tokens.json`, `dark.tokens.json` | Палітра Carbon: перевизначення кольорів для світлої й темної тем |
| `tokens/size.tokens.json` | Відступи, радіуси, лінії, прозорість якості, висоти, шари, брейкпоінти, рух, тіні |
| `tokens/typography.tokens.json` | Шрифти й 10 текстових стилів |

`npm run tokens:build` генерує:

- `src/styles/tokens-light.css`, `tokens-dark.css`, `tokens-carbon-light.css`, `tokens-carbon-dark.css` — змінні `--ga-<назва>` для чотирьох комбінацій;
- `src/tokens/tokens.ts` — кольори як рядки для Leaflet Canvas, PNG-експорту й тестів;
- `design-system/tokens.json` — той самий набір у форматі сторінки дизайн-системи Claude.

**Щоб змінити колір:** правте лише `tokens/*.tokens.json`, потім `npm run tokens:build` і `npm run tokens:check` (контраст WCAG у всіх чотирьох комбінаціях: текст ≥ 4.5:1, межі полів, фокус, статуси й графіки ≥ 3:1).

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
| Основні | Button, IconButton, Input, Select, Checkbox, Switch, Tabs, Breadcrumb, Tooltip (+ TooltipValues), Slider |
| Дані | StatusBadge (+ StatusSymbol), DataQualityBadge, SourceFootnote, KpiCard, AttributeTable, EmptyState |
| Карта | MapLegend, LayerListItem, MapControls (+ BasemapSwitcher, ScaleBar), IndicatorPicker, TimeSlider |
| Оболонка | AppShell, SidePanel, FilterChip, CompareTray (+ CompareNumber), PaletteSwitcher, ThemeSwitcher |

Правила кожного — у `docs/components/<Назва>.md`, приклади — у `src/stories/<Назва>.stories.tsx`.

Нові компоненти shadcn/ui можна додавати CLI (`npx shadcn@latest add …`): стандартні змінні shadcn (`--color-background`, `--color-primary`…) уже прив'язані до наших токенів у `src/styles/index.css`.

## Дизайн-система в Claude

Репозиторій готовий до синхронізації з дизайн-системою Claude:

- **Токени:** `design-system/tokens.json` уже у форматі сторінки, з чотирма темами (Blueprint і Carbon, світла й темна) — переноситься без змін.
- **Компоненти:** вхід `src/index.ts` (PascalCase-експорти), стилі `dist/geoanalytics-ui.css` після `npm run build`, приклади в stories, правила в `docs/components/`.
- **Як синхронізувати:** кнопкою синхронізації з GitHub на сторінці дизайн-системи або командою `/design-sync` у Claude Code. Живі прев'ю компонентів потребують збірки (Claude Code, з вашого дозволу на `npm install` і `npm run build`); прев'ю працюють на React 18, бібліотека це підтримує.

## Атрибуція

Палітри й ліцензії — у [NOTICE.md](NOTICE.md). Кольори Carbon — IBM, Apache 2.0. This product includes color specifications and designs developed by Cynthia Brewer (http://colorbrewer.org/). CARTOColors by CARTO, CC-BY 4.0.

Geoanalytics is a system for geospatial analytics web apps that people make decisions with: a choropleth map, an indicator panel, a table of territories. The interface is restrained and dense. Color carries data and statuses, not decoration; the source and date are visible next to every number.

## How to use

- Take colors, spacing and radii only from tokens: `var(--surface-panel)`, `var(--space-4)`. Do not write hex, rgb or your own shades.
- Build screens from the `window.GeoanalyticsUI` components (React 18): first look for a ready one (`KpiCard`, `MapLegend`, `AttributeTable`), then compose from the base ones (`Button`, `Field`, `Select`, `Card`, `ChartContainer`). The base components are shadcn/ui with the same API: `<Button variant="outline">`, `<Select><SelectTrigger>…`.
- In the library code the same tokens carry a prefix: `--ga-surface-panel`, `--ga-space-4`. The component styles already bind `--ga-<name>` to `--<name>`.
- The interface language is Ukrainian. These guidelines are in English; the interface copy examples below stay in Ukrainian, with a translation in brackets.

## Themes

- There are two themes: `light` (primary) and `dark`. Interface colors in both are steps of the IBM Carbon palette: the light theme is based on g10, the dark one on g100.
- Data colors on the map and in charts are ColorBrewer scales: `map-seq-default-*` is YlGnBu, `map-seq-alert-*` is YlOrRd, `map-div-change-*` is PuOr, `map-cat-*` is Dark2 in the light theme and Set2 in the dark one.
- Do not add other palettes or scale sets: a new color is a new token from a Carbon step or a ColorBrewer class, with a value for both themes.
- In the app, `applyTheme(theme)` sets the theme as the `data-theme` attribute on `<html>`; give users a `ThemeSwitcher`.

## Copy and tone

- Write briefly and to the point, without calls to action or exclamation marks. Screen and button names capitalize only the first word: «Показник і шари» (Indicator and layers), «Додати до звіту» (Add to report), «Скинути фільтри» (Reset filters).
- A button names the action with a verb: «Застосувати» (Apply), «Порівняти» (Compare), «Експорт» (Export).
- Address the user formally («ви») in the imperative: «Змініть фільтри або пошуковий запит.» (Change the filters or the search query.)
- Every number has a unit and context: «64,2 % населення» (64.2% of population), «Медіана області: 58,0» (Oblast median: 58.0), «+2,1 п. п. за рік» (+2.1 pp per year). The decimal mark is a comma, thousands are separated by a space: «22 913».
- Put a source line under every KPI, legend and table: «Джерело: Демо-дані · станом на 31.03.2026 · покриття 92% громад» (Source: Demo data · as of 31.03.2026 · coverage 92% of hromadas) (`SourceFootnote`). In the top bar: «Станом на: 2026 Q1» (As of: 2026 Q1).
- Name missing data plainly: «Немає даних» (No data), «Немає даних для цього рівня» (No data for this level). Never show zero instead of a gap; in a table use a dash «—».
- Statuses have fixed names: «Критично» (Critical), «Серйозно» (Serious), «Увага» (Caution), «Норма» (Normal), «Очікування» (Standby), «Вимкнено» (Off). Data quality: «висока» (high), «середня» (medium), «низька» (low), «невідома» (unknown).
- Do not use emoji.

## Color

- **Backgrounds.** The page is `surface-canvas`; panels are `surface-panel`; cards are `surface-raised`; the legend and controls over the map (zoom, basemap, scale) are `surface-on-map`, the same background at 90% opacity so the map shows through; panels of the floating `AppShell` layout are `surface-panel-floating`; menus, popovers and tooltips are `surface-overlay`. A row under the cursor is `surface-hover`, a selected row is `surface-selected`.
- **Background transparency.** There are two translucent backgrounds, both with the map blurred beneath them (`backdrop-blur-md`, 12 px). `surface-on-map`: put only `text-primary` and `text-secondary` on it; anything with links, fields or statuses over the map (attribution, `CompareTray`) goes on solid `surface-raised`. `surface-panel-floating` (panels of the floating `AppShell` layout; 85% opacity in the light theme, 90% in the dark one): anything allowed on `surface-panel` is allowed on it, except chart series, which sit in a `Card`. Do not add transparency to other backgrounds and do not make these two more transparent.
- **Text.** Body text and numbers are `text-primary`; labels, units and the source line are `text-secondary` (the minimum for small text); `text-disabled` only for disabled elements; links are `text-link`.
- **Borders.** Panels and cards use `border-default`; row dividers use `border-subtle`; fields, checkboxes and selects use `border-control` (contrast at least 3:1).
- **One accent.** `intent-primary-rest` is only for the main action of a screen, with `text-on-intent` text; on hover and press use `intent-primary-hover` and `intent-primary-active`. A dangerous action is `intent-danger-rest`, also with `text-on-intent` text. There are no other intents: report success and warnings about an action in text, and the state of an object with a status. A disabled button is `intent-disabled` with `text-disabled`. Do not color map data with intents.
- **Statuses.** Six levels: `status-critical`, `status-serious`, `status-caution`, `status-normal`, `status-standby`, `status-off`. A status color always comes with an icon shape and a label, so show statuses only through `StatusBadge` or `StatusSymbol`.
- **Data quality.** `quality-mark` and `DataQualityBadge`; quality is neither a status nor a data color. On the map, lower quality means a more transparent fill: `opacity-quality-medium`, `opacity-quality-low`.
- **Focus.** A solid 2 px outline in `focus-ring` with a 1 px offset on every interactive element.

## Map and charts

- A choropleth has up to 5 classes and one variable at a time. A regular indicator uses `map-seq-default-1`…`5`; an indicator where more means worse uses `map-seq-alert-1`…`5`; change over a period uses `map-div-change-m2`, `-m1`, `-0`, `-p1`, `-p2`. In the dark theme the order of the sequential scales is reversed so that larger values are lighter: pick a class by its number, not by its lightness.
- Categories use `map-cat-1`…`8`; group anything beyond 8 into «Інше» (Other).
- «Немає даних» (No data) is a separate legend class in `map-nodata` with hatching, never the zero class of a scale.
- Highlight with an outline, not a fill: under the cursor `map-hover` at `stroke-hover` width, a selected or compared territory `map-selection` at `stroke-selection` width. Selection on the map and in the table is one state.
- Boundaries: oblast `map-boundary-oblast` and `stroke-oblast`, raion `map-boundary-raion` and `stroke-raion`, hromada `map-boundary-hromada` and `stroke-hromada`.
- The basemap is quiet, greys only: `map-land`, `map-water`, `map-roads`; labels are `map-labels` with a `map-label-halo` halo. A choropleth reads cleanest without a basemap.
- The legend (`MapLegend`) shows the title, unit, classes, «Немає даних» (No data), the classification method and the source.
- In charts the main series is `chart-bar`, context series are `chart-bar-muted`, the selected territory is `chart-bar-selected`; axes and tick labels are `chart-axis`, the grid is `chart-grid`, a median or target is a dashed `chart-reference`.
- Build charts from `ChartContainer` and Recharts primitives (`GeoanalyticsUI.Recharts`: `BarChart`, `LineChart`, `AreaChart`, `PieChart`) in a `Card` with a `SourceFootnote`. One series is `var(--chart-bar)`; several series are `map-cat-1`…`map-cat-4`, no more than four, the rest goes into «Інше» (Other) in `map-cat-8`.
- Start bars at zero, draw lines and areas straight, and use a donut chart only for shares of one whole. There are no radar or radial charts. Turn series animation off: `isAnimationActive={false}`.
- Compare up to 4 territories on a shared scale, numbered 1–4 (`CompareTray`).

## Typography

- The interface is set in Inter (`font-sans`), codes and KATOTTG identifiers in IBM Plex Mono (`font-mono`, the `code` style). Both fonts load from Google Fonts.
- Screen name is `title`; panel heading is `heading`; card or section heading is `subheading`; body text is `body`; tables and dense places are `body-sm`; captions and sources are `caption`; field labels are `label`.
- KPI numbers use `kpi` and `kpi-sm` with tabular figures; right-align numbers in tables.
- Do not introduce your own sizes and weights: ten styles are enough.

## Spacing, sizes, corners

- 4 px step: `space-1` between an icon and text, `space-2` inside a control, `space-3` in a dense card, `space-4` in panels and cards, `space-6` between groups in a panel, `space-8` between sections of a print page.
- Controls are `size-control-md` (32 px) tall; compact ones `size-control-sm` (24 px); `size-control-lg` (40 px) rarely, for the main action on an empty screen. A table row is `size-row`, in dense mode `size-row-compact`.
- Corners are moderately rounded: `radius-sm` (4 px) for chips, badges, legend swatches and menu items, `radius-md` (8 px) for buttons, fields, cards, map controls, menus, popovers and tooltips, `radius-lg` (12 px) for floating panels and the legend over the map. There are no larger radii; a full circle appears only in the tracks and thumbs of `Switch` and `Slider` and in comparison numbers.

## Shadows, layers, motion

- Depth comes from borders, not shadows. `shadow-sm` is the largest shadow on the page: for what floats over the map (panels of the `floating` layout, the legend, controls, `CompareTray`) and for small details of controls (slider thumb, switch thumb, active tab). Cards have no shadow. `shadow-md` is only for menus, popovers and tooltips.
- Layer order: Leaflet controls `layer-map-controls`, panels over the map `layer-panel`, menus and popovers `layer-overlay`, tooltips `layer-tooltip`.
- No gradients, glows or decorative illustrations. Transitions up to 200 ms; none under `prefers-reduced-motion`.

## Layout

- A screen is an `AppShell`: a top bar with the name, the territory `Breadcrumb` and the as-of date; a left panel `size-panel-left` (indicator, period, filters, layers); the map; a right panel `size-panel-right` (territory profile); when needed, a bottom panel with an `AttributeTable`. The `floating` layout puts the map full screen and floats the panels over it as blocks with `radius-lg` corners; the legend and the basemap switcher go into `mapOverlay`.
- Below `breakpoint-md` the panels collapse, leaving the map and the profile; from `breakpoint-lg` the full shell with three panels.
- Keep the state of filters, selection and time in the page URL.

## Icons

- Icons come from the lucide set (`lucide-react` in code): outline, 16 px in buttons and 14 px in compact ones, inheriting the text color. An icon-only button is an `IconButton` with a required tooltip label.
- Status shapes are custom and are not replaced with lucide icons: diamond, triangle, square, circle, ring, circle with a bar.
- The system has no logo files or custom icons; set the app name in the `heading` style.

## Not synced

The live components are built from the repository (`npm run design-system:build`). Not carried over: the primitive Carbon palette steps and ColorBrewer scale classes that the tokens reference; motion tokens (120 ms, 200 ms and the transition curve), because the page has no such family; the Leaflet helpers from `geoanalytics-ui/leaflet`, because they are not components. Font files were not copied: Inter and IBM Plex Mono load from Google Fonts.

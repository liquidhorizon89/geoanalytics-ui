# ChartContainer

Діаграма на Recharts у стилі системи: `ChartContainer` задає розмір, кольори серій, осі й сітку з токенів, а підказка й легенда беруть назви з конфігу.

Компонент shadcn/ui (new-york-v4, Recharts 3.8.0); API — як у документації shadcn.

## Як зібрати

- У `ChartContainer` кладеться одна діаграма Recharts: `BarChart`, `LineChart`, `AreaChart` або `PieChart`. У коді імпортуйте їх із `recharts`, у Claude Design беріть із `GeoanalyticsUI.Recharts`.
- `config` описує серії: `{ coverage: { label: "Покриття, %", color: "var(--ga-chart-bar)" } }`. Контейнер робить із нього змінну `--color-coverage`, якою фарбується серія: `<Bar dataKey="coverage" fill="var(--color-coverage)" />`.
- Розмір задавайте класом: `className="aspect-auto h-44 w-full"`. Без нього діаграма має пропорцію 16:9.
- Підказка — `<ChartTooltip content={<ChartTooltipContent />} />`, легенда — `<ChartLegend content={<ChartLegendContent />} />`. Легенда переноситься на новий рядок, якщо не вміщається; з легендою беріть вищу діаграму (`h-56`).
- Ключі даних не називайте `type`, `value`, `color` чи `payload`: ці поля має сам запис легенди Recharts, і назва серії не знайдеться.

## Правила

- Одна серія — `var(--ga-chart-bar)`. Вибрана територія — `var(--ga-chart-bar-selected)`, решта територій як контекст — `var(--ga-chart-bar-muted)`.
- Кілька серій — `var(--chart-1)`…`var(--chart-4)` (це `map-cat-1`…`4`). Не більше 4 серій на діаграмі, як і в порівнянні територій; решту групуйте в «Інше» кольором `var(--ga-map-cat-8)`. П'ятий колір у світлій темі не дає контрасту 3:1 на білому.
- Осі й підписи (`chart-axis`), сітку (`chart-grid`) і лінію-орієнтир `ReferenceLine` (`chart-reference`) контейнер фарбує сам: не задавайте їм `stroke` чи `fill`. Медіану або ціль показуйте пунктиром: `strokeDasharray="3 3"`.
- Стовпчики починайте від нуля. Лінії й площі — прямі (`type="linear"`): згладжування домальовує значення, яких немає.
- Кільцеву діаграму беріть лише для часток одного цілого: до 4 секторів і «Інше», сума в центрі, між секторами лінія кольору картки (`stroke="var(--ga-surface-raised)"`). Радарних і радіальних діаграм у системі немає.
- Вимикайте анімацію на кожній серії: `isAnimationActive={false}`.
- Діаграму кладіть у `Card`: назва, одиниця й територія в заголовку, `SourceFootnote` у `CardFooter`.
- Числа в підписах форматуйте як у системі: `value.toLocaleString("uk-UA")`.

## Пропси

`ChartContainer` (`config`, `className`, `initialDimension`), `ChartTooltipContent` (`indicator`: `dot`, `line`, `dashed`; `hideLabel`, `hideIndicator`, `nameKey`, `labelKey`, `formatter`, `labelFormatter`), `ChartLegendContent` (`nameKey`, `hideIcon`), тип `ChartConfig`.

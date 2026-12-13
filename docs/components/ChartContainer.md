# ChartContainer

A Recharts chart in the system's style: `ChartContainer` sets the size, series colors, axes and grid from tokens, and the tooltip and legend take names from the config.

A shadcn/ui component (new-york-v4, Recharts 3.8.0); the API is as in the shadcn docs.

## How to build

- Put one Recharts chart inside `ChartContainer`: `BarChart`, `LineChart`, `AreaChart` or `PieChart`. In code import them from `recharts`; in Claude Design take them from `GeoanalyticsUI.Recharts`.
- `config` describes the series: `{ coverage: { label: "Покриття, %", color: "var(--ga-chart-bar)" } }`. The container turns it into a `--color-coverage` variable that colors the series: `<Bar dataKey="coverage" fill="var(--color-coverage)" />`.
- Set the size with a class: `className="aspect-auto h-44 w-full"`. Without it the chart is 16:9.
- Tooltip: `<ChartTooltip content={<ChartTooltipContent />} />`; legend: `<ChartLegend content={<ChartLegendContent />} />`. The legend wraps to a new line when it does not fit; with a legend use a taller chart (`h-56`).
- Do not name data keys `type`, `value`, `color` or `payload`: a Recharts legend entry has these fields itself, and the series name will not be found.

## Rules

- One series: `var(--ga-chart-bar)`. The selected territory: `var(--ga-chart-bar-selected)`, the other territories as context: `var(--ga-chart-bar-muted)`.
- Several series: `var(--chart-1)`…`var(--chart-4)` (these are `map-cat-1`…`4`). No more than 4 series per chart, as in territory comparison; group the rest into «Інше» (Other) in `var(--ga-map-cat-8)`. The fifth color does not reach 3:1 contrast on white in the light theme.
- The container colors axes and tick labels (`chart-axis`), the grid (`chart-grid`) and the `ReferenceLine` (`chart-reference`) itself: do not give them `stroke` or `fill`. Show a median or target as a dashed line: `strokeDasharray="3 3"`.
- Start bars at zero. Lines and areas are straight (`type="linear"`): smoothing draws values that do not exist.
- Use a donut chart only for shares of one whole: up to 4 sectors and «Інше» (Other), the total in the center, a line in the card color between sectors (`stroke="var(--ga-surface-raised)"`). The system has no radar or radial charts.
- Turn animation off on every series: `isAnimationActive={false}`.
- Put the chart in a `Card`: title, unit and territory in the header, `SourceFootnote` in `CardFooter`.
- Format numbers in labels the system way: `value.toLocaleString("uk-UA")`.

## Props

`ChartContainer` (`config`, `className`, `initialDimension`), `ChartTooltipContent` (`indicator`: `dot`, `line`, `dashed`; `hideLabel`, `hideIndicator`, `nameKey`, `labelKey`, `formatter`, `labelFormatter`), `ChartLegendContent` (`nameKey`, `hideIcon`), the `ChartConfig` type.

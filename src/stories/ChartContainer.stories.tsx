import { Area, AreaChart, Bar, BarChart, CartesianGrid, Label, Line, LineChart, Pie, PieChart, ReferenceLine, XAxis, YAxis } from "recharts";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
  SourceFootnote,
  type ChartConfig,
} from "../index";

export default { title: "Основні/ChartContainer", component: ChartContainer, parameters: { preview: { itemWidth: 290, height: 745 } } };

const SOURCE = { source: "Демо-дані", date: "31.03.2026", coverage: "92% громад" };
// Діаграма займає всю ширину картки й має сталу висоту (вищу, коли під нею легенда); анімацію вимкнено на кожній серії.
const CHART = "aspect-auto h-44 w-full";
const CHART_WITH_LEGEND = "aspect-auto h-56 w-full";
const AXIS = { tickLine: false, axisLine: false } as const;
const PERCENT = { domain: [0, 100], ticks: [0, 50, 100], width: 28 };

// Одна серія за роками: стовпчики від нуля кольором chart-bar.
const years = [
  { year: "2021", coverage: 51.3 },
  { year: "2022", coverage: 55.8 },
  { year: "2023", coverage: 58.4 },
  { year: "2024", coverage: 61.9 },
  { year: "2025", coverage: 64.2 },
];
const barsConfig = { coverage: { label: "Покриття, %", color: "var(--ga-chart-bar)" } } satisfies ChartConfig;

export const Bars = {
  render: () => (
    <Card>
      <CardHeader>
        <CardTitle>Покриття первинною медициною</CardTitle>
        <CardDescription>% населення, Миргородська громада</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={barsConfig} className={CHART}>
          <BarChart accessibilityLayer data={years} margin={{ top: 4, right: 4, bottom: 0, left: 0 }}>
            <CartesianGrid vertical={false} />
            <XAxis dataKey="year" tickMargin={8} {...AXIS} />
            <YAxis {...PERCENT} {...AXIS} />
            <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
            <Bar dataKey="coverage" fill="var(--color-coverage)" radius={2} isAnimationActive={false} />
          </BarChart>
        </ChartContainer>
      </CardContent>
      <CardFooter>
        <SourceFootnote {...SOURCE} />
      </CardFooter>
    </Card>
  ),
};

// Рейтинг територій: вибрана громада — chart-bar-selected, решта — chart-bar-muted, медіана — пунктир chart-reference.
const ranking = [
  { name: "Лубенська", coverage: 81.5 },
  { name: "Гадяцька", coverage: 74.0 },
  { name: "Миргородська", coverage: 64.2 },
  { name: "Пирятинська", coverage: 57.3 },
  { name: "Зіньківська", coverage: 49.8 },
  { name: "Решетилівська", coverage: 41.6 },
].map((row) => ({ ...row, fill: row.name === "Миргородська" ? "var(--ga-chart-bar-selected)" : "var(--ga-chart-bar-muted)" }));

export const Ranking = {
  render: () => (
    <Card>
      <CardHeader>
        <CardTitle>Місце серед громад району</CardTitle>
        <CardDescription>Покриття, % населення. Пунктир: медіана 60,8</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={barsConfig} className={CHART}>
          <BarChart accessibilityLayer data={ranking} layout="vertical" margin={{ top: 0, right: 8, bottom: 0, left: 0 }}>
            <XAxis type="number" domain={[0, 100]} hide />
            <YAxis dataKey="name" type="category" width={100} {...AXIS} />
            <ChartTooltip cursor={false} content={<ChartTooltipContent hideLabel />} />
            <Bar dataKey="coverage" radius={2} isAnimationActive={false} />
            <ReferenceLine x={60.8} strokeDasharray="3 3" />
          </BarChart>
        </ChartContainer>
      </CardContent>
      <CardFooter>
        <SourceFootnote {...SOURCE} />
      </CardFooter>
    </Card>
  ),
};

// Порівняння до 4 територій: кольори серій var(--chart-1)…var(--chart-4), лінії прямі, легенда під діаграмою.
const trend = [
  { year: "2021", myrhorod: 51.3, lubny: 70.2, zinkiv: 38.9 },
  { year: "2022", myrhorod: 55.8, lubny: 73.5, zinkiv: 41.0 },
  { year: "2023", myrhorod: 58.4, lubny: 76.1, zinkiv: 44.7 },
  { year: "2024", myrhorod: 61.9, lubny: 79.0, zinkiv: 47.2 },
  { year: "2025", myrhorod: 64.2, lubny: 81.5, zinkiv: 49.8 },
];
const linesConfig = {
  myrhorod: { label: "Миргородська", color: "var(--chart-1)" },
  lubny: { label: "Лубенська", color: "var(--chart-2)" },
  zinkiv: { label: "Зіньківська", color: "var(--chart-3)" },
} satisfies ChartConfig;

export const Lines = {
  render: () => (
    <Card>
      <CardHeader>
        <CardTitle>Порівняння громад</CardTitle>
        <CardDescription>Покриття, % населення</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={linesConfig} className={CHART_WITH_LEGEND}>
          <LineChart accessibilityLayer data={trend} margin={{ top: 4, right: 12, bottom: 0, left: 0 }}>
            <CartesianGrid vertical={false} />
            <XAxis dataKey="year" tickMargin={8} {...AXIS} />
            <YAxis {...PERCENT} {...AXIS} />
            <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
            <ChartLegend content={<ChartLegendContent />} />
            {Object.keys(linesConfig).map((key) => (
              <Line key={key} dataKey={key} type="linear" stroke={`var(--color-${key})`} strokeWidth={2} dot={false} isAnimationActive={false} />
            ))}
          </LineChart>
        </ChartContainer>
      </CardContent>
      <CardFooter>
        <SourceFootnote {...SOURCE} />
      </CardFooter>
    </Card>
  ),
};

// Структура в часі: площі складаються до цілого, тож видно і частини, і суму.
const facilities = [
  { year: "2021", ambulatory: 11, feldsher: 29, point: 4 },
  { year: "2022", ambulatory: 12, feldsher: 27, point: 6 },
  { year: "2023", ambulatory: 13, feldsher: 25, point: 7 },
  { year: "2024", ambulatory: 14, feldsher: 24, point: 8 },
  { year: "2025", ambulatory: 14, feldsher: 23, point: 9 },
];
const facilitiesConfig = {
  ambulatory: { label: "Амбулаторії", color: "var(--chart-1)" },
  feldsher: { label: "ФАПи", color: "var(--chart-2)" },
  point: { label: "Пункти здоров'я", color: "var(--chart-3)" },
} satisfies ChartConfig;

export const StackedArea = {
  render: () => (
    <Card>
      <CardHeader>
        <CardTitle>Заклади за типом</CardTitle>
        <CardDescription>Кількість закладів первинної допомоги</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={facilitiesConfig} className={CHART_WITH_LEGEND}>
          <AreaChart accessibilityLayer data={facilities} margin={{ top: 4, right: 12, bottom: 0, left: 0 }}>
            <CartesianGrid vertical={false} />
            <XAxis dataKey="year" tickMargin={8} {...AXIS} />
            <YAxis domain={[0, 60]} ticks={[0, 20, 40, 60]} width={28} {...AXIS} />
            <ChartTooltip cursor={false} content={<ChartTooltipContent indicator="dot" />} />
            <ChartLegend content={<ChartLegendContent />} />
            {Object.keys(facilitiesConfig).map((key) => (
              <Area
                key={key}
                dataKey={key}
                type="linear"
                stackId="a"
                fill={`var(--color-${key})`}
                fillOpacity={0.4}
                stroke={`var(--color-${key})`}
                isAnimationActive={false}
              />
            ))}
          </AreaChart>
        </ChartContainer>
      </CardContent>
      <CardFooter>
        <SourceFootnote {...SOURCE} />
      </CardFooter>
    </Card>
  ),
};

// Частки одного цілого: до 5 секторів, сума в центрі, сектори розділяє лінія кольору картки.
const shares = [
  { kind: "ambulatory", count: 14, fill: "var(--color-ambulatory)" },
  { kind: "feldsher", count: 23, fill: "var(--color-feldsher)" },
  { kind: "point", count: 9, fill: "var(--color-point)" },
];
const total = shares.reduce((sum, row) => sum + row.count, 0);

export const Donut = {
  render: () => (
    <Card>
      <CardHeader>
        <CardTitle>Структура закладів</CardTitle>
        <CardDescription>Миргородська громада, 2025</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={facilitiesConfig} className={CHART_WITH_LEGEND}>
          <PieChart>
            <ChartTooltip cursor={false} content={<ChartTooltipContent hideLabel nameKey="kind" />} />
            <ChartLegend content={<ChartLegendContent nameKey="kind" />} />
            <Pie
              data={shares}
              dataKey="count"
              nameKey="kind"
              innerRadius="58%"
              outerRadius="92%"
              stroke="var(--ga-surface-raised)"
              strokeWidth={2}
              isAnimationActive={false}
            >
              <Label
                content={({ viewBox }) => {
                  if (viewBox && "cx" in viewBox && "cy" in viewBox) {
                    return (
                      <text x={viewBox.cx} y={viewBox.cy} textAnchor="middle" dominantBaseline="middle">
                        <tspan x={viewBox.cx} y={(viewBox.cy || 0) - 7} className="fill-foreground type-kpi-sm">
                          {total.toLocaleString("uk-UA")}
                        </tspan>
                        <tspan x={viewBox.cx} y={(viewBox.cy || 0) + 15} className="fill-muted-foreground">
                          закладів
                        </tspan>
                      </text>
                    );
                  }
                }}
              />
            </Pie>
          </PieChart>
        </ChartContainer>
      </CardContent>
      <CardFooter>
        <SourceFootnote {...SOURCE} />
      </CardFooter>
    </Card>
  ),
};

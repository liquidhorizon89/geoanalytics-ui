// Динаміка показника вибраної громади за періодами. Діаграма системи: ChartContainer у Card із SourceFootnote.
// Громада — суцільна лінія кольором chart-bar-selected (той самий об'єкт, що виділений на карті),
// медіана області — пунктир chart-reference. Точка поточного періоду більша й підписана значенням.
import { CartesianGrid, Line, LineChart, XAxis, YAxis } from "recharts";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  SourceFootnote,
  type ChartConfig,
  type SourceFootnoteProps,
} from "../src";

export interface TrendPoint {
  period: string;
  hromada: number | null;
  median: number | null;
}

/** Межі й позначки осі Y: кратні 10 або 20 навколо даних; показники демо лежать у межах 0–100. */
function axis(values: number[]) {
  const lo = Math.floor(Math.min(...values) / 20) * 20;
  const hi = Math.max(lo + 20, Math.ceil(Math.max(...values) / 20) * 20);
  if (hi - lo > 60) return { domain: [0, 100], ticks: [0, 50, 100] };
  const step = hi - lo === 20 ? 10 : 20;
  const ticks: number[] = [];
  for (let t = lo; t <= hi; t += step) ticks.push(t);
  return { domain: [lo, hi], ticks };
}

export function TrendChart({
  title,
  unit,
  name,
  points,
  currentIndex,
  source,
}: {
  title: string;
  /** Одиниця показника, з великої літери: стоїть на початку підзаголовка. */
  unit: string;
  /** Назва вибраної громади для підказки. */
  name: string;
  points: TrendPoint[];
  /** Період, показаний на карті: його точка більша й підписана. */
  currentIndex: number;
  source: SourceFootnoteProps;
}) {
  const values = points.flatMap((p) => [p.hromada, p.median]).filter((v): v is number => v != null);
  if (values.length === 0) return null;
  const { domain, ticks } = axis(values);
  const config = {
    hromada: { label: name, color: "var(--ga-chart-bar-selected)" },
    median: { label: "Медіана області", color: "var(--ga-chart-reference)" },
  } satisfies ChartConfig;

  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{unit}. Пунктир: медіана області</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={config} className="aspect-auto h-44 w-full">
          <LineChart accessibilityLayer data={points} margin={{ top: 24, right: 4, bottom: 0, left: 0 }}>
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="period"
              interval={0}
              padding={{ left: 20, right: 20 }}
              tickMargin={8}
              tickLine={false}
              axisLine={false}
            />
            <YAxis domain={domain} ticks={ticks} width={28} tickLine={false} axisLine={false} />
            <ChartTooltip content={<ChartTooltipContent />} />
            {/* Громада стоїть першою, щоб бути першою і в підказці; zIndex тримає пунктир медіани під її лінією. */}
            <Line
              dataKey="hromada"
              type="linear"
              stroke="var(--color-hromada)"
              strokeWidth={2}
              isAnimationActive={false}
              dot={({ cx, cy, index }: { cx?: number; cy?: number; index: number }) => {
                if (cx == null || cy == null) return <g key={index} />;
                const point = points[index];
                const current = index === currentIndex;
                // Підпис ставимо з того боку від точки, де немає лінії медіани; біля нижнього краю — завжди над точкою,
                // щоб не зачепити підписи осі.
                const value = point?.hromada ?? 0;
                const nearBottom = (value - domain[0]!) / (domain[1]! - domain[0]!) < 0.25;
                const above = nearBottom || point?.median == null || value >= point.median;
                return (
                  <g key={index}>
                    <circle
                      cx={cx}
                      cy={cy}
                      r={current ? 6 : 4}
                      fill="var(--color-hromada)"
                      stroke="var(--ga-surface-raised)"
                      strokeWidth={2}
                    />
                    {current && point?.hromada != null && (
                      <text x={cx} y={above ? cy - 11 : cy + 19} textAnchor="middle" className="fill-foreground type-label">
                        {point.hromada.toLocaleString("uk-UA", { maximumFractionDigits: 1 })}
                      </text>
                    )}
                  </g>
                );
              }}
            />
            <Line
              dataKey="median"
              zIndex={350}
              type="linear"
              stroke="var(--color-median)"
              strokeDasharray="3 3"
              dot={false}
              activeDot={false}
              isAnimationActive={false}
            />
          </LineChart>
        </ChartContainer>
      </CardContent>
      <CardFooter>
        <SourceFootnote {...source} />
      </CardFooter>
    </Card>
  );
}

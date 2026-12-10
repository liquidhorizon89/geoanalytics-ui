// Точкова діаграма «місце серед громад»: усі громади тихими точками, вибрана — акцентом, медіана — пунктиром.
// Кольори лише з токенів chart-* через класи Tailwind.

export function StripPlot({
  values,
  selectedId,
  median,
  unit,
}: {
  values: { id: string; value: number | null }[];
  selectedId: string;
  median: number | null;
  unit: string;
}) {
  const xs = values.filter((v): v is { id: string; value: number } => v.value != null);
  if (xs.length === 0) return null;
  const min = Math.min(...xs.map((v) => v.value));
  const max = Math.max(...xs.map((v) => v.value));
  const W = 300;
  const X = (v: number) => 12 + ((v - min) / (max - min || 1)) * (W - 24);
  const sel = xs.find((v) => v.id === selectedId);
  return (
    <svg viewBox={`0 0 ${W} 64`} role="img" aria-label="Розподіл значень по громадах області" className="w-full">
      <line x1="12" x2={W - 12} y1="30" y2="30" className="stroke-chart-grid" strokeWidth="1" />
      {xs.map((v) => (
        <circle key={v.id} cx={X(v.value)} cy="30" r="3.5" className="fill-chart-bar-muted" fillOpacity="0.7" />
      ))}
      {median != null && (
        <g>
          <line x1={X(median)} x2={X(median)} y1="14" y2="46" className="stroke-chart-reference" strokeDasharray="3 3" strokeWidth="1" />
          <text x={X(median)} y="58" textAnchor="middle" className="fill-chart-axis" fontSize="11">
            медіана {median.toLocaleString("uk-UA", { maximumFractionDigits: 1 })}
            {unit}
          </text>
        </g>
      )}
      {sel && (
        <g>
          <circle cx={X(sel.value)} cy="30" r="6" className="fill-chart-bar-selected stroke-panel" strokeWidth="2" />
          <text x={X(sel.value)} y="12" textAnchor="middle" className="fill-fg" fontSize="11" fontWeight="600">
            {sel.value.toLocaleString("uk-UA", { maximumFractionDigits: 1 })}
            {unit}
          </text>
        </g>
      )}
      <text x="12" y="58" className="fill-chart-axis" fontSize="11">
        {min.toLocaleString("uk-UA", { maximumFractionDigits: 0 })}
      </text>
      <text x={W - 12} y="58" textAnchor="end" className="fill-chart-axis" fontSize="11">
        {max.toLocaleString("uk-UA", { maximumFractionDigits: 0 })}
      </text>
    </svg>
  );
}

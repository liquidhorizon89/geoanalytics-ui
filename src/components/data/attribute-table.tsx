import * as React from "react";
import { ArrowDown, ArrowUp, ArrowUpDown } from "lucide-react";
import { Input } from "../ui/input";
import { CompareNumber } from "../shell/compare-tray";
import { cn } from "../../lib/cn";

export interface AttributeColumn<Row> {
  key: keyof Row & string;
  header: string;
  /** Числа вирівнюються праворуч. */
  align?: "left" | "right";
  sortable?: boolean;
  format?: (value: Row[keyof Row], row: Row) => React.ReactNode;
}

export interface AttributeTableProps<Row extends { id: string }> {
  columns: AttributeColumn<Row>[];
  rows: Row[];
  /** Виділений рядок; той самий об'єкт підсвічено на карті. */
  selectedId?: string | null;
  onSelect?: (id: string) => void;
  onHover?: (id: string | null) => void;
  /** Закріплені для порівняння рядки (до 4): угорі таблиці, з номерами. */
  pinnedIds?: string[];
  searchable?: boolean;
  caption?: string;
  compact?: boolean;
  emptyText?: string;
  className?: string;
}

type Sort<Row> = { key: keyof Row & string; dir: "asc" | "desc" } | null;

function compare(a: unknown, b: unknown) {
  if (a == null && b == null) return 0;
  if (a == null) return 1;
  if (b == null) return -1;
  if (typeof a === "number" && typeof b === "number") return a - b;
  return String(a).localeCompare(String(b), "uk");
}

/** Таблиця атрибутів: сортування, пошук, виділений рядок, закріплені рядки порівняння. */
export function AttributeTable<Row extends { id: string }>({
  columns,
  rows,
  selectedId,
  onSelect,
  onHover,
  pinnedIds = [],
  searchable = false,
  caption,
  compact = false,
  emptyText = "Немає рядків для показу",
  className,
}: AttributeTableProps<Row>) {
  const [sort, setSort] = React.useState<Sort<Row>>(null);
  const [query, setQuery] = React.useState("");

  const visible = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = q ? rows.filter((r) => columns.some((c) => String(r[c.key] ?? "").toLowerCase().includes(q))) : rows;
    if (sort) {
      list = [...list].sort((a, b) => (sort.dir === "asc" ? 1 : -1) * compare(a[sort.key], b[sort.key]));
    }
    const pinned = pinnedIds.map((id) => list.find((r) => r.id === id)).filter((r): r is Row => Boolean(r));
    return [...pinned, ...list.filter((r) => !pinnedIds.includes(r.id))];
  }, [rows, columns, query, sort, pinnedIds]);

  const toggleSort = (key: keyof Row & string) =>
    setSort((s) => (s?.key !== key ? { key, dir: "asc" } : s.dir === "asc" ? { key, dir: "desc" } : null));

  return (
    <div className={cn("flex min-h-0 flex-col", className)}>
      {searchable && (
        <div className="border-b border-line-subtle p-2">
          <Input aria-label="Пошук у таблиці" placeholder="Пошук…" value={query} onChange={(e) => setQuery(e.target.value)} />
        </div>
      )}
      <div className="min-h-0 flex-1 overflow-auto">
        <table className="w-full border-collapse type-body-sm tabular-nums">
          {caption && <caption className="sr-only">{caption}</caption>}
          <thead className="sticky top-0 z-[1] bg-panel">
            <tr>
              {columns.map((c) => {
                const active = sort?.key === c.key;
                const Icon = !active ? ArrowUpDown : sort?.dir === "asc" ? ArrowUp : ArrowDown;
                return (
                  <th
                    key={c.key}
                    scope="col"
                    aria-sort={active ? (sort?.dir === "asc" ? "ascending" : "descending") : undefined}
                    className={cn(
                      "border-b border-line px-3 type-label text-fg-secondary whitespace-nowrap",
                      compact ? "h-row-compact" : "h-row",
                      c.align === "right" ? "text-right" : "text-left",
                    )}
                  >
                    {c.sortable ? (
                      <button
                        type="button"
                        onClick={() => toggleSort(c.key)}
                        className={cn("inline-flex items-center gap-1 hover:text-fg", c.align === "right" && "flex-row-reverse")}
                      >
                        {c.header}
                        <Icon aria-hidden className="size-3" />
                      </button>
                    ) : (
                      c.header
                    )}
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody>
            {visible.length === 0 && (
              <tr>
                <td colSpan={columns.length} className="px-3 py-6 text-center text-fg-secondary">
                  {emptyText}
                </td>
              </tr>
            )}
            {visible.map((row) => {
              const selected = row.id === selectedId;
              const pinIndex = pinnedIds.indexOf(row.id);
              return (
                <tr
                  key={row.id}
                  aria-selected={selected}
                  tabIndex={0}
                  onClick={() => onSelect?.(row.id)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      onSelect?.(row.id);
                    }
                  }}
                  onMouseEnter={() => onHover?.(row.id)}
                  onMouseLeave={() => onHover?.(null)}
                  className={cn(
                    "cursor-pointer border-b border-line-subtle outline-none hover:bg-hover focus-visible:bg-hover",
                    compact ? "h-row-compact" : "h-row",
                    selected && "bg-selected hover:bg-selected",
                  )}
                >
                  {columns.map((c, ci) => (
                    <td key={c.key} className={cn("px-3 text-fg", c.align === "right" ? "text-right" : "text-left")}>
                      <span className="inline-flex items-center gap-1.5">
                        {ci === 0 && pinIndex >= 0 && <CompareNumber n={pinIndex + 1} />}
                        {c.format ? c.format(row[c.key], row) : ((row[c.key] as React.ReactNode) ?? "—")}
                      </span>
                    </td>
                  ))}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

import "leaflet/dist/leaflet.css";
import "./styles.css";
import { StrictMode, useEffect, useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import { ChevronDown, ChevronUp, Download, FilePlus2, GitCompareArrows, Moon, Sun } from "lucide-react";
import {
  AppShell,
  AttributeTable,
  BasemapSwitcher,
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
  Button,
  CompareTray,
  DataQualityBadge,
  EmptyState,
  FilterChip,
  IconButton,
  IndicatorPicker,
  KpiCard,
  LayerListItem,
  MapLegend,
  SidePanel,
  SourceFootnote,
  StatusBadge,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  TimeSlider,
  applyTheme,
  type AttributeColumn,
  type Basemap,
  type Theme,
} from "../src";
import { classLabels, quantileBreaks } from "../src/leaflet";
import { INDICATORS, PERIODS, rowsFor, type HromadaRow } from "./data";
import { BASEMAP_KEY, MapView } from "./map-view";
import { StripPlot } from "./strip-plot";
import { TrendChart } from "./trend-chart";

const fmt = (n: number | null | undefined, digits = 0) =>
  n == null ? "—" : n.toLocaleString("uk-UA", { maximumFractionDigits: digits, minimumFractionDigits: digits });
const median = (xs: number[]) => {
  const s = [...xs].sort((a, b) => a - b);
  const m = Math.floor(s.length / 2);
  return s.length % 2 ? s[m]! : (s[m - 1]! + s[m]!) / 2;
};

const NARROW = window.innerWidth < 1200;
const SOURCE = { source: "Демо-дані", date: "31.03.2026", coverage: "92% громад" };

// Демо відкривається в темній темі. Світла живе в URL (?theme=light), щоб посилання відкривалося так само.
const initialTheme = (): Theme => (new URLSearchParams(window.location.search).get("theme") === "light" ? "light" : "dark");

function App() {
  const [theme, setTheme] = useState<Theme>(initialTheme);
  const [indicatorId, setIndicatorId] = useState("coverage");
  const [period, setPeriod] = useState(PERIODS.length - 1);
  const [selectedId, setSelectedId] = useState<string | null>("H12");
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [compareIds, setCompareIds] = useState<string[]>([]);
  // Підкладка типово йде за темою (темна тема — темна підкладка), доки її не виберуть у перемикачі.
  const [basemapChoice, setBasemapChoice] = useState<Basemap | null>(null);
  const basemap: Basemap = basemapChoice ?? (BASEMAP_KEY ? theme : "none");
  const [layerVisible, setLayerVisible] = useState(true);
  const [opacity, setOpacity] = useState(1);
  const [boundaries, setBoundaries] = useState(true);
  const [minPopulation, setMinPopulation] = useState<number | null>(5000);
  // У вузькому вікні ліва панель стартує згорнутою, щоб карті й таблиці вистачило місця.
  const [leftCollapsed, setLeftCollapsed] = useState(NARROW);
  const [tableOpen, setTableOpen] = useState(true);

  const indicator = INDICATORS.find((i) => i.id === indicatorId)!;
  const field = indicator.id as "coverage" | "gap";
  const periodRows = useMemo(() => PERIODS.map((_, p) => rowsFor(p)), []);
  const allRows = periodRows[period]!;
  const rows = useMemo(
    () => (minPopulation == null ? allRows : allRows.filter((r) => r.population > minPopulation)),
    [allRows, minPopulation],
  );
  const values = rows.map((r) => r[field]).filter((v): v is number => v != null);
  const breaks = useMemo(() => quantileBreaks(values, 5).map((b) => Math.round(b)), [values.join(",")]);
  const med = values.length ? median(values) : null;
  // Картка KPI завжди про покриття, тож і медіана в ній — покриття, а не вибраного показника.
  const coverages = rows.map((r) => r.coverage).filter((v): v is number => v != null);
  const coverageMedian = coverages.length ? median(coverages) : null;
  const selected = allRows.find((r) => r.id === selectedId) ?? null;
  // Динаміка вибраної громади й медіани області за всі періоди, з тим самим фільтром, що й карта.
  const trend = useMemo(
    () =>
      PERIODS.map((label, p) => {
        const all = periodRows[p]!;
        const shown = minPopulation == null ? all : all.filter((r) => r.population > minPopulation);
        const vals = shown.map((r) => r[field]).filter((v): v is number => v != null);
        return {
          period: label,
          hromada: all.find((r) => r.id === selectedId)?.[field] ?? null,
          median: vals.length ? Math.round(median(vals) * 10) / 10 : null,
        };
      }),
    [periodRows, field, minPopulation, selectedId],
  );
  // Зміна покриття проти попереднього кварталу: та сама, що видно на діаграмі.
  const previous = period > 0 ? (periodRows[period - 1]!.find((r) => r.id === selectedId)?.coverage ?? null) : null;
  const change = selected?.coverage != null && previous != null ? Math.round((selected.coverage - previous) * 10) / 10 : null;

  useEffect(() => {
    applyTheme(theme);
    const url = new URL(window.location.href);
    if (theme === "dark") url.searchParams.delete("theme");
    else url.searchParams.set("theme", theme);
    window.history.replaceState(null, "", url);
  }, [theme]);
  const toggleTheme = () => setTheme((t) => (t === "light" ? "dark" : "light"));
  const addCompare = (id: string) =>
    setCompareIds((ids) => (ids.includes(id) ? ids : ids.length >= 4 ? ids : [...ids, id]));

  const columns: AttributeColumn<HromadaRow>[] = [
    { key: "name", header: "Громада", sortable: true, format: (v) => <span className="whitespace-nowrap">{v as string}</span> },
    { key: "population", header: "Населення, осіб", align: "right", sortable: true, format: (v) => fmt(v as number) },
    { key: "coverage", header: "Покриття, %", align: "right", sortable: true, format: (v) => fmt(v as number | null, 1) },
    { key: "gap", header: "Розрив, бали", align: "right", sortable: true, format: (v) => fmt(v as number | null) },
    { key: "status", header: "Статус", format: (_v, r) => <StatusBadge status={r.status} /> },
    { key: "quality", header: "Якість", format: (_v, r) => <DataQualityBadge level={r.quality} compact /> },
  ];

  return (
    <AppShell
      layout="floating"
      title="Геоаналітика"
      breadcrumb={
        <Breadcrumb aria-label="Територія">
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink asChild>
                <button type="button">Україна</button>
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              {selected ? (
                <BreadcrumbLink asChild>
                  <button type="button" onClick={() => setSelectedId(null)}>
                    Умовна область
                  </button>
                </BreadcrumbLink>
              ) : (
                <BreadcrumbPage>Умовна область</BreadcrumbPage>
              )}
            </BreadcrumbItem>
            {selected && (
              <>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbPage>{selected.name}</BreadcrumbPage>
                </BreadcrumbItem>
              </>
            )}
          </BreadcrumbList>
        </Breadcrumb>
      }
      asOf={PERIODS[period]}
      headerActions={
        <>
          <Button variant="outline">
            <Download aria-hidden />
            Експорт
          </Button>
          <IconButton
            label={theme === "light" ? "Темна тема" : "Світла тема"}
            icon={theme === "light" ? <Moon /> : <Sun />}
            onClick={toggleTheme}
            tooltipSide="bottom"
          />
        </>
      }
      left={
        <SidePanel title="Показник і шари" side="left" collapsed={leftCollapsed} onCollapsedChange={setLeftCollapsed}>
          <div className="flex flex-col gap-6">
            <IndicatorPicker indicators={INDICATORS} value={indicatorId} onChange={setIndicatorId} />
            <TimeSlider periods={PERIODS} value={period} onChange={setPeriod} />
            <section className="flex flex-col gap-2">
              <h3 className="type-label text-fg-secondary">Фільтри</h3>
              <div className="flex flex-wrap gap-1.5">
                {minPopulation != null ? (
                  <FilterChip label="Населення > 5 тис." onRemove={() => setMinPopulation(null)} />
                ) : (
                  <Button size="sm" variant="ghost" onClick={() => setMinPopulation(5000)}>
                    + Населення &gt; 5 тис.
                  </Button>
                )}
              </div>
            </section>
            <section className="flex flex-col gap-1">
              <h3 className="type-label text-fg-secondary">Шари</h3>
              <LayerListItem
                name={indicator.name}
                description="Громади"
                visible={layerVisible}
                onVisibleChange={setLayerVisible}
                opacity={opacity}
                onOpacityChange={setOpacity}
                scale={indicator.scale}
              />
              <LayerListItem
                name="Межі громад"
                visible={boundaries}
                onVisibleChange={setBoundaries}
                swatch="var(--ga-map-boundary-raion)"
              />
            </section>
            <p className="type-caption text-fg-secondary">Демо: умовні території й згенеровані значення.</p>
          </div>
        </SidePanel>
      }
      right={
        <SidePanel
          title={selected ? selected.name : "Профіль громади"}
          side="right"
          footer={
            selected ? (
              <>
                <Button
                  variant="outline"
                  onClick={() => addCompare(selected.id)}
                  disabled={compareIds.includes(selected.id) || compareIds.length >= 4}
                >
                  <GitCompareArrows aria-hidden />
                  Порівняти
                </Button>
                <Button variant="ghost">
                  <FilePlus2 aria-hidden />
                  Додати до звіту
                </Button>
              </>
            ) : undefined
          }
        >
          {!selected ? (
            <EmptyState title="Громаду не вибрано" description="Клацніть громаду на карті або рядок у таблиці." />
          ) : (
            <Tabs defaultValue="profile">
              <TabsList>
                <TabsTrigger value="profile">Профіль</TabsTrigger>
                <TabsTrigger value="sources">Джерела</TabsTrigger>
              </TabsList>
              <TabsContent value="profile" className="flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <StatusBadge status={selected.status} />
                  <DataQualityBadge level={selected.quality} />
                </div>
                {selected.coverage == null ? (
                  <EmptyState variant="no-data" description="Для цієї громади немає даних за вибраний період." />
                ) : (
                  <>
                    <KpiCard
                      title="Покриття первинною медициною"
                      value={fmt(selected.coverage, 1)}
                      unit="% населення"
                      context={{ label: "Медіана області", value: fmt(coverageMedian, 1) }}
                      trend={
                        change == null
                          ? undefined
                          : change === 0
                            ? { direction: "flat", text: "без змін за квартал" }
                            : {
                                direction: change > 0 ? "up" : "down",
                                text: `${change > 0 ? "+" : "−"}${fmt(Math.abs(change), 1)} п. п. за квартал`,
                              }
                      }
                      quality={selected.quality === "missing" ? undefined : selected.quality}
                      source={SOURCE}
                    />
                    <div className="grid grid-cols-2 gap-3">
                      <KpiCard compact title="Розрив, бали" value={fmt(selected.gap)} />
                      <KpiCard compact title="Населення" value={fmt(selected.population)} unit="осіб" />
                    </div>
                    <TrendChart
                      title={field === "coverage" ? "Покриття за періодами" : "Розрив за періодами"}
                      unit={field === "coverage" ? "% населення" : "Бали, 0–100"}
                      name={selected.name}
                      points={trend}
                      currentIndex={period}
                      source={SOURCE}
                    />
                    <section className="flex flex-col gap-1 rounded-md border border-line bg-raised p-3">
                      <h3 className="type-label text-fg-secondary">Місце серед громад області</h3>
                      <StripPlot
                        values={rows.map((r) => ({ id: r.id, value: r[field] }))}
                        selectedId={selected.id}
                        median={med}
                        unit={field === "coverage" ? "%" : "б."}
                      />
                      <SourceFootnote {...SOURCE} />
                    </section>
                  </>
                )}
              </TabsContent>
              <TabsContent value="sources" className="flex flex-col gap-2 type-body-sm">
                <p>Межі: умовні шестикутники для демо.</p>
                <p>Показники: згенеровані значення, не реальні дані.</p>
                <SourceFootnote {...SOURCE} />
              </TabsContent>
            </Tabs>
          )}
        </SidePanel>
      }
      bottom={
        <>
          <div className={`flex h-control-lg shrink-0 items-center gap-2 pl-4 pr-1.5 ${tableOpen ? "border-b border-line-subtle" : ""}`}>
            <h2 className="type-subheading text-fg">Громади області</h2>
            <span className="type-body-sm text-fg-secondary tabular-nums">{rows.length}</span>
            <span className="flex-1" />
            <IconButton
              size="sm"
              label={tableOpen ? "Згорнути таблицю" : "Розгорнути таблицю"}
              icon={tableOpen ? <ChevronDown /> : <ChevronUp />}
              onClick={() => setTableOpen((open) => !open)}
              tooltipSide="top"
            />
          </div>
          {tableOpen && (
            <AttributeTable
              caption="Громади умовної області"
              columns={columns}
              rows={rows}
              selectedId={selectedId}
              onSelect={setSelectedId}
              onHover={setHoveredId}
              pinnedIds={compareIds}
              searchable
              compact
            />
          )}
        </>
      }
      mapOverlay={
        <>
          {BASEMAP_KEY && (
            <BasemapSwitcher className="pointer-events-auto absolute right-3 top-3" value={basemap} onChange={setBasemapChoice} />
          )}
          {compareIds.length > 0 && (
            <CompareTray
              className="pointer-events-auto absolute left-1/2 top-3 -translate-x-1/2"
              items={compareIds.map((id) => ({ id, name: allRows.find((r) => r.id === id)?.name ?? id }))}
              onRemove={(id) => setCompareIds((ids) => ids.filter((x) => x !== id))}
              onClear={() => setCompareIds([])}
            />
          )}
          <MapLegend
            className="pointer-events-auto absolute bottom-10 left-3"
            title={indicator.name}
            unit={indicator.unit}
            scale={indicator.scale}
            classes={classLabels(breaks)}
            showQuality
            method="Квантилі серед громад області"
            source={SOURCE}
          />
        </>
      }
    >
      <MapView
        rows={rows}
        field={field}
        scale={indicator.scale}
        breaks={breaks}
        basemap={basemap}
        visible={layerVisible}
        opacity={opacity}
        selectedId={selectedId}
        hoveredId={hoveredId}
        compareIds={compareIds}
        onSelect={setSelectedId}
        onHover={setHoveredId}
        leftPanelWidth={NARROW ? 44 : 280}
      />
    </AppShell>
  );
}

// Тему ставимо до першого кадру, щоб посилання зі світлою темою не блимало темною.
applyTheme(initialTheme());
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

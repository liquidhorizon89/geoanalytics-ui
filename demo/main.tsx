import "leaflet/dist/leaflet.css";
import "./styles.css";
import { StrictMode, useEffect, useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import { Download, FilePlus2, GitCompareArrows, Moon, Sun } from "lucide-react";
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
  PaletteSwitcher,
  SidePanel,
  SourceFootnote,
  StatusBadge,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  TimeSlider,
  ScaleSetSwitcher,
  applyAppearance,
  PALETTES,
  SCALE_SETS,
  type AttributeColumn,
  type Basemap,
  type Palette,
  type ScaleSet,
  type Theme,
} from "../src";
import { classLabels, quantileBreaks } from "../src/leaflet";
import { INDICATORS, PERIODS, rowsFor, type HromadaRow } from "./data";
import { BASEMAP_KEY, MapView } from "./map-view";
import { StripPlot } from "./strip-plot";

const fmt = (n: number | null | undefined, digits = 0) =>
  n == null ? "—" : n.toLocaleString("uk-UA", { maximumFractionDigits: digits, minimumFractionDigits: digits });
const median = (xs: number[]) => {
  const s = [...xs].sort((a, b) => a - b);
  const m = Math.floor(s.length / 2);
  return s.length % 2 ? s[m]! : (s[m - 1]! + s[m]!) / 2;
};

const SOURCE = { source: "Демо-дані", date: "31.03.2026", coverage: "92% громад" };

// Палітра, тема й шкали живуть в URL (?palette=astro&theme=dark&scales=colorbrewer), щоб посилання відкривалося так само.
function initialAppearance(): { palette: Palette; theme: Theme; scales: ScaleSet } {
  const q = new URLSearchParams(window.location.search);
  return {
    palette: PALETTES.find((p) => p === q.get("palette")) ?? "blueprint",
    theme: q.get("theme") === "dark" ? "dark" : "light",
    scales: SCALE_SETS.find((s) => s === q.get("scales")) ?? "carto",
  };
}

function App() {
  const [palette, setPalette] = useState<Palette>(() => initialAppearance().palette);
  const [theme, setTheme] = useState<Theme>(() => initialAppearance().theme);
  const [scales, setScales] = useState<ScaleSet>(() => initialAppearance().scales);
  const [indicatorId, setIndicatorId] = useState("coverage");
  const [period, setPeriod] = useState(PERIODS.length - 1);
  const [selectedId, setSelectedId] = useState<string | null>("H12");
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [basemap, setBasemap] = useState<Basemap>("none");
  const [layerVisible, setLayerVisible] = useState(true);
  const [opacity, setOpacity] = useState(1);
  const [boundaries, setBoundaries] = useState(true);
  const [minPopulation, setMinPopulation] = useState<number | null>(5000);
  const [leftCollapsed, setLeftCollapsed] = useState(false);

  const indicator = INDICATORS.find((i) => i.id === indicatorId)!;
  const field = indicator.id as "coverage" | "gap";
  const allRows = useMemo(() => rowsFor(period), [period]);
  const rows = useMemo(
    () => (minPopulation == null ? allRows : allRows.filter((r) => r.population > minPopulation)),
    [allRows, minPopulation],
  );
  const values = rows.map((r) => r[field]).filter((v): v is number => v != null);
  const breaks = useMemo(() => quantileBreaks(values, 5).map((b) => Math.round(b)), [values.join(",")]);
  const med = values.length ? median(values) : null;
  const selected = allRows.find((r) => r.id === selectedId) ?? null;

  useEffect(() => {
    applyAppearance({ palette, theme, scales });
    const url = new URL(window.location.href);
    if (palette === "blueprint") url.searchParams.delete("palette");
    else url.searchParams.set("palette", palette);
    if (theme === "light") url.searchParams.delete("theme");
    else url.searchParams.set("theme", theme);
    if (scales === "carto") url.searchParams.delete("scales");
    else url.searchParams.set("scales", scales);
    window.history.replaceState(null, "", url);
  }, [palette, theme, scales]);
  const toggleTheme = () => setTheme((t) => (t === "light" ? "dark" : "light"));
  const addCompare = (id: string) =>
    setCompareIds((ids) => (ids.includes(id) ? ids : ids.length >= 4 ? ids : [...ids, id]));

  const columns: AttributeColumn<HromadaRow>[] = [
    { key: "name", header: "Громада", sortable: true },
    { key: "population", header: "Населення, осіб", align: "right", sortable: true, format: (v) => fmt(v as number) },
    { key: "coverage", header: "Покриття, %", align: "right", sortable: true, format: (v) => fmt(v as number | null, 1) },
    { key: "gap", header: "Розрив, бали", align: "right", sortable: true, format: (v) => fmt(v as number | null) },
    { key: "status", header: "Статус", format: (_v, r) => <StatusBadge status={r.status} /> },
    { key: "quality", header: "Якість", format: (_v, r) => <DataQualityBadge level={r.quality} compact /> },
  ];

  return (
    <AppShell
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
          <PaletteSwitcher value={palette} onChange={setPalette} />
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
              <ScaleSetSwitcher value={scales} onChange={setScales} className="mb-1 self-start" />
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
                      context={{ label: "Медіана області", value: fmt(med, 1) }}
                      trend={{ direction: "up", text: "+2,1 п. п. за рік" }}
                      quality={selected.quality === "missing" ? undefined : selected.quality}
                      source={SOURCE}
                    />
                    <div className="grid grid-cols-2 gap-3">
                      <KpiCard compact title="Розрив, бали" value={fmt(selected.gap)} />
                      <KpiCard compact title="Населення" value={fmt(selected.population)} unit="осіб" />
                    </div>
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
      />
      <div className="pointer-events-none absolute inset-0 z-panel">
        {BASEMAP_KEY && (
          <BasemapSwitcher className="pointer-events-auto absolute right-3 top-3" value={basemap} onChange={setBasemap} />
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
      </div>
    </AppShell>
  );
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

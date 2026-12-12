import { useEffect, useMemo, useRef } from "react";
import { GeoJSON, MapContainer, ScaleControl, TileLayer, ZoomControl, useMap } from "react-leaflet";
import { geoJSON, type Path } from "leaflet";
import {
  choroplethStyle,
  classIndex,
  createMapPanes,
  installNodataPattern,
  setPathState,
  type MapScale,
} from "../src/leaflet";
import type { Basemap } from "../src";
import { HROMADAS, type HromadaRow } from "./data";

// Ключ CARTO Basemaps (carto.com/basemaps/apikey) приходить зі змінної середовища під час збірки.
// Без ключа CARTO малює водяний знак, тож тоді лишається тільки «Без підкладки».
export const BASEMAP_KEY = import.meta.env.VITE_CARTO_BASEMAP_KEY ?? "";

const tileUrl = (style: string) =>
  `https://basemaps.cartocdn.com/rastertiles/${style}/{z}/{x}/{y}.png?key=${encodeURIComponent(BASEMAP_KEY)}`;

const TILES: Record<Exclude<Basemap, "none">, string> = {
  light: tileUrl("light_all"),
  dark: tileUrl("dark_all"),
};

function Panes() {
  const map = useMap();
  createMapPanes(map);
  return null;
}

export interface MapViewProps {
  rows: HromadaRow[];
  field: "coverage" | "gap";
  scale: MapScale;
  breaks: number[];
  basemap: Basemap;
  visible: boolean;
  opacity: number;
  selectedId: string | null;
  hoveredId: string | null;
  compareIds: string[];
  onSelect: (id: string) => void;
  onHover: (id: string | null) => void;
  /** Ширина лівої панелі під час першого показу: від неї залежить, куди вписати території. */
  leftPanelWidth: number;
}

function Choropleth(props: MapViewProps) {
  const map = useMap();
  const layers = useRef(new Map<string, Path>());
  const handlers = useRef(props);
  handlers.current = props;
  const byId = useMemo(() => new Map(props.rows.map((r) => [r.id, r])), [props.rows]);
  const key = `${props.field}-${props.scale}-${props.breaks.join(",")}-${props.rows.map((r) => r[props.field]).join(",")}`;

  useEffect(() => {
    const t = setTimeout(() => installNodataPattern(map), 0);
    return () => clearTimeout(t);
  }, [map, key]);

  useEffect(() => {
    const pane = map.getPane("choropleth");
    if (pane) {
      pane.style.opacity = String(props.opacity);
      pane.style.display = props.visible ? "" : "none";
    }
  }, [map, props.opacity, props.visible]);

  useEffect(() => {
    for (const [id, layer] of layers.current) {
      setPathState(layer, {
        hovered: id === props.hoveredId,
        selected: id === props.selectedId,
        compared: props.compareIds.includes(id),
      });
    }
  }, [props.hoveredId, props.selectedId, props.compareIds, key]);

  return (
    <GeoJSON
      key={key}
      data={HROMADAS}
      pane="choropleth"
      style={(f) => {
        const row = f ? byId.get(f.properties.id) : undefined;
        const q = row?.quality === "missing" ? "high" : row?.quality;
        return choroplethStyle(classIndex(row?.[props.field], props.breaks), { scale: props.scale, quality: q });
      }}
      onEachFeature={(f, layer) => {
        const id: string = f.properties.id;
        const row = byId.get(id);
        layers.current.set(id, layer as Path);
        const value = row?.[props.field];
        layer.bindTooltip(
          `<strong>${f.properties.name}</strong><br/>${value == null ? "Немає даних" : value.toLocaleString("uk-UA")}`,
          { sticky: true, direction: "top", offset: [0, -8] },
        );
        layer.on({
          click: () => handlers.current.onSelect(id),
          mouseover: () => handlers.current.onHover(id),
          mouseout: () => handlers.current.onHover(null),
        });
      }}
    />
  );
}

const BOUNDS = geoJSON(HROMADAS).getBounds();

// Плаваючий макет: карта лежить під панелями, тож території вписуємо у вільну область
// праворуч від лівої панелі й легенди, ліворуч від профілю й над таблицею.
const fitPadding = (leftPanelWidth: number) => ({
  paddingTopLeft: [12 + leftPanelWidth + 12 + 12 + 210 + 16, 12 + 48 + 12 + 12] as [number, number],
  paddingBottomRight: [12 + 360 + 12 + 16, 12 + Math.round(0.34 * (window.innerHeight - 84)) + 12 + 16] as [number, number],
});

/** Карта демо: Leaflet із підкладкою CARTO, якщо є ключ (типово в тон темі), хороплета класами з токенів. */
export function MapView(props: MapViewProps) {
  return (
    <MapContainer
      bounds={BOUNDS}
      boundsOptions={fitPadding(props.leftPanelWidth)}
      zoomSnap={0.25}
      // Зум стоїть унизу праворуч, над атрибуцією: лівий бік вільної області лишається легенді.
      zoomControl={false}
      minZoom={6}
      maxZoom={12}
      className="absolute inset-0"
      attributionControl
    >
      <Panes />
      {props.basemap !== "none" && BASEMAP_KEY && (
        <TileLayer
          key={props.basemap}
          url={TILES[props.basemap]}
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>'
        />
      )}
      <Choropleth {...props} />
      <ZoomControl position="bottomright" zoomInTitle="Наблизити" zoomOutTitle="Віддалити" />
      <ScaleControl position="bottomleft" imperial={false} />
    </MapContainer>
  );
}

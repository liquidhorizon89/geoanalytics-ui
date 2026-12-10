import { MapControls } from "../index";

export default { title: "Карта/MapControls", component: MapControls };

export const Default = { args: { onZoomIn: () => {}, onZoomOut: () => {}, basemap: "none", onBasemapChange: () => {}, scaleLabel: "30 km", attribution: "© OpenStreetMap" } };

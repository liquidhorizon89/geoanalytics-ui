import { MapControls } from "../index";

export default { title: "Карта/MapControls", component: MapControls, parameters: { preview: { layout: "column", height: 200 } } };

export const Default = {
  args: { onZoomIn: () => {}, onZoomOut: () => {}, basemap: "none", onBasemapChange: () => {}, scaleLabel: "30 km", attribution: "© OpenStreetMap" },
  // Контроли лягають поверх області карти: їм потрібен контейнер із position: relative.
  render: (args: React.ComponentProps<typeof MapControls>) => (
    <div className="relative h-48 border border-line bg-map-land">
      <MapControls {...args} />
    </div>
  ),
};

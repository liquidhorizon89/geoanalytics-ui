// Стилі підключаються окремо: import "geoanalytics-ui/styles.css".

// Основні: компоненти shadcn/ui (new-york-v4) з розмірами й кольорами «Геоаналітики»
export { Button, buttonVariants, type ButtonProps } from "./components/ui/button";
export { IconButton, type IconButtonProps } from "./components/ui/icon-button";
export { Input, type InputProps } from "./components/ui/input";
export { Label } from "./components/ui/label";
export {
  Field,
  FieldLabel,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLegend,
  FieldSeparator,
  FieldSet,
  FieldContent,
  FieldTitle,
} from "./components/ui/field";
export {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectScrollDownButton,
  SelectScrollUpButton,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "./components/ui/select";
export { Checkbox } from "./components/ui/checkbox";
export { Switch } from "./components/ui/switch";
export { Tabs, TabsList, TabsTrigger, TabsContent, tabsListVariants } from "./components/ui/tabs";
export {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
  BreadcrumbSeparator,
  BreadcrumbEllipsis,
} from "./components/ui/breadcrumb";
export { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider } from "./components/ui/tooltip";
export { Slider } from "./components/ui/slider";
export { Separator } from "./components/ui/separator";
export { Card, CardHeader, CardFooter, CardTitle, CardAction, CardDescription, CardContent } from "./components/ui/card";

// Дані
export { StatusBadge, StatusSymbol, STATUS_LABELS, type Status, type StatusBadgeProps } from "./components/data/status";
export { DataQualityBadge, QUALITY_LABELS, type Quality, type DataQualityBadgeProps } from "./components/data/data-quality-badge";
export { SourceFootnote, type SourceFootnoteProps } from "./components/data/source-footnote";
export { KpiCard, type KpiCardProps } from "./components/data/kpi-card";
export { AttributeTable, type AttributeTableProps, type AttributeColumn } from "./components/data/attribute-table";
export { EmptyState, type EmptyStateProps, type EmptyStateVariant } from "./components/data/empty-state";
export { TooltipValues, type TooltipValue } from "./components/data/tooltip-values";
// Діаграми: shadcn/ui Chart на Recharts. Примітиви (BarChart, Line, XAxis…) імпортуйте з "recharts".
export {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
  ChartStyle,
  type ChartConfig,
} from "./components/ui/chart";

// Карта
export { MapLegend, type MapLegendProps } from "./components/map/map-legend";
export { LayerListItem, type LayerListItemProps } from "./components/map/layer-list-item";
export {
  MapControls,
  BasemapSwitcher,
  ScaleBar,
  type MapControlsProps,
  type BasemapSwitcherProps,
  type Basemap,
} from "./components/map/map-controls";
export { IndicatorPicker, type IndicatorPickerProps, type Indicator } from "./components/map/indicator-picker";
export { TimeSlider, type TimeSliderProps } from "./components/map/time-slider";
export { scaleColor, scaleSize, type MapScale } from "./components/map/scales";

// Оболонка
export { AppShell, type AppShellProps } from "./components/shell/app-shell";
export { SidePanel, type SidePanelProps } from "./components/shell/side-panel";
export { FilterChip, type FilterChipProps } from "./components/shell/filter-chip";
export { CompareTray, CompareNumber, type CompareTrayProps, type CompareItem } from "./components/shell/compare-tray";
export { ThemeSwitcher, applyTheme, readTheme, THEME_LABELS, type ThemeSwitcherProps } from "./components/shell/theme-switcher";

// Токени й утиліти
export { colors, sizes, color, mapScale, THEMES, type Theme, type ColorToken } from "./tokens/tokens";
export { cn } from "./lib/cn";

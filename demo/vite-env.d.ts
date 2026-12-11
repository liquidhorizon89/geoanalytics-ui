/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Ключ CARTO Basemaps для растрових тайлів. Локально — у .env.local, у CI — секрет CARTO_BASEMAP_KEY. */
  readonly VITE_CARTO_BASEMAP_KEY?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

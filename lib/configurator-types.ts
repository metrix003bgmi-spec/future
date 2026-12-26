// lib/configurator-types.ts

export type PartId =
  | "upholstery"
  | "base"
  | "rims"
  | "legs"
  | "pillows"
  | "pillowBelts";

export type FinishType =
  | "velvet"
  | "boucle"
  | "leather"
  | "linen"
  | "veneer"
  | "travertine"
  | "metal"
  | "solid";

export interface SwatchOption {
  id?: string;
  name: string;
  hex: string;
  image?: string;      // Direct transparent PNG cutout (best for wood veneer, metal, belts, prints)
  texture?: string;    // Optional swatch thumbnail photo
  images?: string[];   // Optional legacy color-specific gallery images
  gallery?: GalleryItem[];
}

export interface MaterialGroup {
  id: string;
  label: string;       // e.g., "Velvet", "Bouclé", "Walnut Veneer", "Travertine"
  finishType: FinishType;
  textureMask?: string; // Grayscale cutout PNG matching the primary studio frame
  tintOpacity?: number; // 0.80–0.96 (lower preserves glossy sheen on leather/velvet)
  grainOpacity?: number; // 0–0.35 subtle procedural texture over the mask
  colors: SwatchOption[];
}

export interface GalleryItem {
  url: string;
  label?: string;
  category?: string;
}

export interface HotspotDef {
  partId: PartId;
  number: number;
  label: string;
  x: number;           // Percentage from left (0–100)
  y: number;           // Percentage from top (0–100)
  polygon?: string;    // Optional SVG polygon points in 0–100 space, e.g. "12,40 48,35 55,62 10,65"
}

export interface ViewPartOverride {
  textureMask?: string;                  // Grayscale mask for THIS angle
  optionImages?: Record<string, string>; // Map of option.id or option.name -> direct PNG for THIS angle
}

export interface ConfiguratorView {
  id: string;
  label: string;       // e.g., "3/4 Studio", "Front Elevation", "Side Profile", "Interior Context"
  category: "studio" | "elevation" | "side" | "interior";
  baseImage: string;
  isDefault?: boolean; // Set true on the primary angle that matches top-level masks/PNGs
  imagesByOption?: Record<string, string>; // Fallback pre-rendered photo keyed by upholstery option id/name
  partOverrides?: Partial<Record<PartId, ViewPartOverride>>;
  hotspots?: HotspotDef[];
}

export interface ConfiguratorPreset {
  id: string;
  name: string;
  description?: string;
  selections: Partial<
    Record<PartId, { materialId?: string; optionKey: string }>
  >;
  showPillows?: boolean;
  showPillowBelts?: boolean;
}

const toSvgDataUri = (svg: string) =>
  `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;

// Inline procedural texture patterns for swatches and subtle mask overlays
export const PROCEDURAL_TEXTURES: Record<
  FinishType,
  { backgroundImage?: string; backgroundSize?: string; defaultTintOpacity: number; defaultGrainOpacity: number }
> = {
  velvet: {
    backgroundImage: toSvgDataUri(
      `<svg xmlns='http://www.w3.org/2000/svg' width='64' height='64'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/><feColorMatrix type='saturate' values='0'/></filter><rect width='64' height='64' filter='url(%23n)' opacity='0.28'/><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='%23fff' stop-opacity='0.22'/><stop offset='0.5' stop-color='%23000' stop-opacity='0.06'/><stop offset='1' stop-color='%23fff' stop-opacity='0.18'/></linearGradient><rect width='64' height='64' fill='url(%23g)'/></svg>`
    ),
    backgroundSize: "96px 96px",
    defaultTintOpacity: 0.88,
    defaultGrainOpacity: 0.16,
  },
  boucle: {
    backgroundImage: toSvgDataUri(
      `<svg xmlns='http://www.w3.org/2000/svg' width='24' height='24'><filter id='b'><feTurbulence type='turbulence' baseFrequency='0.45' numOctaves='4' stitchTiles='stitch'/><feColorMatrix type='saturate' values='0'/></filter><rect width='24' height='24' filter='url(%23b)' opacity='0.45'/><circle cx='6' cy='6' r='1.4' fill='%23fff' fill-opacity='0.22'/><circle cx='18' cy='10' r='1.2' fill='%23000' fill-opacity='0.16'/><circle cx='10' cy='18' r='1.3' fill='%23fff' fill-opacity='0.2'/></svg>`
    ),
    backgroundSize: "24px 24px",
    defaultTintOpacity: 0.95,
    defaultGrainOpacity: 0.22,
  },
  leather: {
    backgroundImage: toSvgDataUri(
      `<svg xmlns='http://www.w3.org/2000/svg' width='48' height='48'><filter id='l'><feTurbulence type='fractalNoise' baseFrequency='0.32' numOctaves='3' stitchTiles='stitch'/><feColorMatrix type='saturate' values='0'/></filter><rect width='48' height='48' filter='url(%23l)' opacity='0.3'/><linearGradient id='s' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stop-color='%23fff' stop-opacity='0.25'/><stop offset='0.45' stop-color='%23fff' stop-opacity='0.0'/><stop offset='1' stop-color='%23000' stop-opacity='0.15'/></linearGradient><rect width='48' height='48' fill='url(%23s)'/></svg>`
    ),
    backgroundSize: "64px 64px",
    defaultTintOpacity: 0.82,
    defaultGrainOpacity: 0.14,
  },
  linen: {
    backgroundImage: toSvgDataUri(
      `<svg xmlns='http://www.w3.org/2000/svg' width='12' height='12'><path d='M0 3h12M0 9h12M3 0v12M9 0v12' stroke='%23000' stroke-opacity='0.14' stroke-width='0.6'/><path d='M0 6h12M6 0v12' stroke='%23fff' stroke-opacity='0.16' stroke-width='0.6'/></svg>`
    ),
    backgroundSize: "12px 12px",
    defaultTintOpacity: 0.94,
    defaultGrainOpacity: 0.2,
  },
  veneer: {
    backgroundImage: toSvgDataUri(
      `<svg xmlns='http://www.w3.org/2000/svg' width='120' height='60'><path d='M0 10 Q30 4 60 12 T120 8 M0 22 Q40 28 80 18 T120 24 M0 35 Q25 30 65 39 T120 33 M0 48 Q45 55 90 45 T120 50' fill='none' stroke='%23000' stroke-opacity='0.22' stroke-width='1.4'/><path d='M0 16 Q35 12 75 20 T120 15 M0 42 Q35 37 70 46 T120 40' fill='none' stroke='%23fff' stroke-opacity='0.12' stroke-width='1'/></svg>`
    ),
    backgroundSize: "120px 60px",
    defaultTintOpacity: 0.9,
    defaultGrainOpacity: 0.24,
  },
  travertine: {
    backgroundImage: toSvgDataUri(
      `<svg xmlns='http://www.w3.org/2000/svg' width='90' height='45'><filter id='t'><feTurbulence type='fractalNoise' baseFrequency='0.06 0.4' numOctaves='3' stitchTiles='stitch'/><feColorMatrix type='saturate' values='0'/></filter><rect width='90' height='45' filter='url(%23t)' opacity='0.35'/><path d='M5 14h24 M48 27h30 M18 36h18' stroke='%23000' stroke-opacity='0.18' stroke-width='1.2'/></svg>`
    ),
    backgroundSize: "90px 45px",
    defaultTintOpacity: 0.92,
    defaultGrainOpacity: 0.22,
  },
  metal: {
    backgroundImage: toSvgDataUri(
      `<svg xmlns='http://www.w3.org/2000/svg' width='64' height='64'><linearGradient id='m' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='%23fff' stop-opacity='0.45'/><stop offset='0.42' stop-color='%23000' stop-opacity='0.1'/><stop offset='0.68' stop-color='%23fff' stop-opacity='0.38'/><stop offset='1' stop-color='%23000' stop-opacity='0.18'/></linearGradient><rect width='64' height='64' fill='url(%23m)'/></svg>`
    ),
    backgroundSize: "64px 64px",
    defaultTintOpacity: 0.85,
    defaultGrainOpacity: 0.2,
  },
  solid: {
    defaultTintOpacity: 0.92,
    defaultGrainOpacity: 0,
  },
};

export function getOptionKey(opt: SwatchOption | null | undefined): string {
  return opt?.id || opt?.name || "";
}

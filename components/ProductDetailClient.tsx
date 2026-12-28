"use client";

import { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import {
  FaCheck,
  FaEye,
  FaEyeSlash,
  FaRulerCombined,
  FaMapMarkerAlt,
  FaPlus,
  FaMinus,
  FaExpand,
  FaTimes,
  FaChevronLeft,
  FaChevronRight,
  FaCrosshairs,
  FaBookmark,
  FaUndo,
} from "react-icons/fa";
import {
  type PartId,
  type MaterialGroup,
  type SwatchOption,
  type ConfiguratorView,
  type ConfiguratorPreset,
  type FinishType,
  PROCEDURAL_TEXTURES,
  getOptionKey,
} from "@/lib/configurator-types";
import { useSelection, type SavedPartSummary } from "./SelectionContext";

const PART_META: Record<
  PartId,
  { label: string; shape: "circle" | "square"; canToggle?: boolean }
> = {
  upholstery: { label: "Upholstery", shape: "circle" },
  base: { label: "Base & Veneer", shape: "square" },
  rims: { label: "Rim & Trim", shape: "square" },
  legs: { label: "Legs", shape: "square" },
  pillows: { label: "Pillows", shape: "circle", canToggle: true },
  pillowBelts: { label: "Pillow Belts", shape: "square", canToggle: true },
};

const LAYER_ORDER: PartId[] = [
  "legs",
  "base",
  "upholstery",
  "rims",
  "pillows",
  "pillowBelts",
];

const Z_CLASS: Record<PartId, string> = {
  legs: "z-10",
  base: "z-20",
  upholstery: "z-30",
  rims: "z-40",
  pillows: "z-50",
  pillowBelts: "z-[60]",
};

// Keeps the previous layer solid underneath until the next image decodes
function SmoothLayer({
  src,
  alt,
  className = "",
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  const [baseSrc, setBaseSrc] = useState(src);
  const [topSrc, setTopSrc] = useState<string | null>(null);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    if (!src) return;
    if (src === baseSrc && !topSrc) return;

    let cancelled = false;
    const img = new window.Image();
    img.src = src;

    const commit = () => {
      if (cancelled) return;
      setTopSrc(src);
      setShowTop(false);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          if (!cancelled) setShowTop(true);
        });
      });
    };

    if (img.decode) {
      img.decode().then(commit).catch(commit);
    } else {
      img.onload = commit;
      img.onerror = commit;
    }

    return () => {
      cancelled = true;
    };
  }, [src]);

  useEffect(() => {
    if (!showTop || !topSrc) return;
    const timer = setTimeout(() => {
      setBaseSrc(topSrc);
      setTopSrc(null);
      setShowTop(false);
    }, 320);
    return () => clearTimeout(timer);
  }, [showTop, topSrc]);

  return (
    <div
      className={`absolute inset-0 w-full h-full pointer-events-none ${className}`}
    >
      <img
        src={baseSrc}
        alt={alt}
        className="absolute inset-0 w-full h-full object-cover"
      />
      {topSrc && (
        <img
          src={topSrc}
          alt={alt}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-300 ${
            showTop ? "opacity-100" : "opacity-0"
          }`}
        />
      )}
    </div>
  );
}

// Grayscale texture mask + dynamic CSS color tint + optional subtle procedural grain
function TintedMaterialLayer({
  maskSrc,
  hex,
  finishType = "velvet",
  tintOpacity,
  grainOpacity,
  alt,
  className = "",
}: {
  maskSrc: string;
  hex: string;
  finishType?: FinishType;
  tintOpacity?: number;
  grainOpacity?: number;
  alt: string;
  className?: string;
}) {
  const proc = PROCEDURAL_TEXTURES[finishType] || PROCEDURAL_TEXTURES.solid;
  const effectiveTint = tintOpacity ?? proc.defaultTintOpacity;
  const effectiveGrain = grainOpacity ?? proc.defaultGrainOpacity;

  const maskStyle: React.CSSProperties = {
    maskImage: `url("${maskSrc}")`,
    maskSize: "cover",
    maskPosition: "center",
    maskRepeat: "no-repeat",
    WebkitMaskImage: `url("${maskSrc}")`,
    WebkitMaskSize: "cover",
    WebkitMaskPosition: "center",
    WebkitMaskRepeat: "no-repeat",
  };

  return (
    <div
      className={`absolute inset-0 w-full h-full isolate pointer-events-none ${className}`}
    >
      <SmoothLayer src={maskSrc} alt={alt} />

      <div
        className="absolute inset-0 w-full h-full transition-colors duration-300"
        style={{
          ...maskStyle,
          backgroundColor: hex,
          opacity: effectiveTint,
          mixBlendMode: "multiply",
        }}
      />

      {proc.backgroundImage && effectiveGrain > 0 && (
        <div
          className="absolute inset-0 w-full h-full"
          style={{
            ...maskStyle,
            backgroundImage: proc.backgroundImage,
            backgroundSize: proc.backgroundSize,
            opacity: effectiveGrain,
            mixBlendMode: "soft-light",
          }}
        />
      )}
    </div>
  );
}

// Normalize both new `*Materials` arrays and legacy flat arrays from lib/data.ts
function buildMaterialGroups(
  materialArray: MaterialGroup[] | undefined,
  flatOptions: SwatchOption[] | undefined,
  defaultLabel: string,
  defaultFinishType: FinishType,
  legacyMask?: string
): MaterialGroup[] {
  if (Array.isArray(materialArray) && materialArray.length > 0) {
    return materialArray;
  }
  if (Array.isArray(flatOptions) && flatOptions.length > 0) {
    return [
      {
        id: "default",
        label: defaultLabel,
        finishType: defaultFinishType,
        textureMask: legacyMask,
        colors: flatOptions,
      },
    ];
  }
  return [];
}

export default function ProductDetailClient({ product }: { product: any }) {
  const { addConfiguration, items: savedItems, openDrawer } = useSelection();

  // Build normalized material groups per customizable sofa element
  const partGroups: Record<PartId, MaterialGroup[]> = useMemo(
    () => ({
      upholstery: buildMaterialGroups(
        product.upholsteryMaterials,
        product.upholstery || product.seats,
        product.seats ? "Seat Finish" : "Fabric",
        "velvet",
        product.seatTexturePath
      ),
      base: buildMaterialGroups(
        product.baseMaterials,
        product.base,
        "Base Finish",
        "veneer",
        product.baseTexturePath
      ),
      rims: buildMaterialGroups(
        product.rimMaterials,
        product.rims,
        "Trim Finish",
        "metal",
        product.rimTexturePath
      ),
      legs: buildMaterialGroups(
        product.legMaterials,
        product.legs,
        "Leg Finish",
        "metal",
        product.legTexturePath
      ),
      pillows: buildMaterialGroups(
        product.pillowMaterials,
        product.pillows,
        "Pillow Fabric",
        "velvet",
        product.pillowTexturePath
      ),
      pillowBelts: buildMaterialGroups(
        product.pillowBeltMaterials,
        product.pillowBelts,
        "Belt Finish",
        "leather"
      ),
    }),
    [product]
  );

  // Ordered list of parts actually available on this product
  const availableParts: PartId[] = useMemo(() => {
    const uiOrder: PartId[] = [
      "upholstery",
      "base",
      "rims",
      "legs",
      "pillows",
      "pillowBelts",
    ];
    return uiOrder.filter((id) => partGroups[id].length > 0);
  }, [partGroups]);

  const isCustomizable = availableParts.length > 0;

  // Build initial state objects safely for every part
  const initialSelections = () => {
    const result: Partial<
      Record<PartId, { materialId: string; option: SwatchOption }>
    > = {};
    availableParts.forEach((partId) => {
      const firstGroup = partGroups[partId][0];
      if (firstGroup && firstGroup.colors[0]) {
        result[partId] = {
          materialId: firstGroup.id,
          option: firstGroup.colors[0],
        };
      }
    });
    return result;
  };

  const [selections, setSelections] = useState(initialSelections);
  const [activePart, setActivePart] = useState<PartId>(
    availableParts[0] || "upholstery"
  );
  const [activePresetId, setActivePresetId] = useState<string | null>(null);
  const [showPillows, setShowPillows] = useState(true);
  const [showPillowBelts, setShowPillowBelts] = useState(true);
  const [showHotspots, setShowHotspots] = useState(true);
  const [justAdded, setJustAdded] = useState(false);

  // Optional dev helper: append ?editHotspots=1 to copy exact click coordinates
  const [editHotspotsMode, setEditHotspotsMode] = useState(false);
  const [copiedCoords, setCopiedCoords] = useState<string | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setEditHotspotsMode(params.get("editHotspots") === "1");
  }, []);

  // Multi-angle views (falls back to product.baseImage + gallery/images)
  const activeUpholsteryOpt = selections.upholstery?.option || null;

  const views: ConfiguratorView[] = useMemo(() => {
    if (Array.isArray(product.views) && product.views.length > 0) {
      return product.views;
    }

    const list: ConfiguratorView[] = [];
    if (product.baseImage) {
      list.push({
        id: "studio",
        label: "3/4 Studio",
        category: "studio",
        baseImage: product.baseImage,
        isDefault: true,
        hotspots: product.hotspots,
      });
    }

    const extraSource =
      activeUpholsteryOpt?.gallery ||
      activeUpholsteryOpt?.images ||
      product.gallery ||
      product.images ||
      [];

    extraSource.forEach((entry: any, idx: number) => {
      const url = typeof entry === "string" ? entry : entry.url;
      const label =
        typeof entry === "string"
          ? `View ${idx + 1}`
          : entry.label || `View ${idx + 1}`;
      const category =
        typeof entry === "object" && entry.category === "interior"
          ? "interior"
          : typeof entry === "object" && entry.category === "side"
          ? "side"
          : "elevation";
      if (url) {
        list.push({
          id: `extra-${idx}`,
          label,
          category,
          baseImage: url,
          isDefault: false,
        });
      }
    });

    return list;
  }, [product.views, product.baseImage, product.gallery, product.images, activeUpholsteryOpt]);

  const [activeViewIndex, setActiveViewIndex] = useState(0);
  const currentView = views[activeViewIndex] || views[0] || null;
  const [lightboxUrl, setLightboxUrl] = useState<string | null>(null);
  const [openAccordion, setOpenAccordion] = useState<string | null>(null);

  // Preload active view's direct PNGs & texture masks for zero-flicker swaps
  useEffect(() => {
    const urls = new Set<string>();
    availableParts.forEach((partId) => {
      partGroups[partId].forEach((group) => {
        if (group.textureMask) urls.add(group.textureMask);
        group.colors.forEach((c) => {
          if (c.image) urls.add(c.image);
        });
      });
    });
    views.forEach((v) => {
      if (v.baseImage) urls.add(v.baseImage);
      if (v.partOverrides) {
        Object.values(v.partOverrides).forEach((ov) => {
          if (ov?.textureMask) urls.add(ov.textureMask);
          if (ov?.masksByMaterial) {
            Object.values(ov.masksByMaterial).forEach((u) => u && urls.add(u));
          }
          if (ov?.optionImages) {
            Object.values(ov.optionImages).forEach((u) => u && urls.add(u));
          }
        });
      }
    });
    urls.forEach((url) => {
      const img = new window.Image();
      img.src = url;
    });
  }, [availableParts, partGroups, views]);

  // Select a material group (e.g., Velvet -> Bouclé -> Leather)
  const handleSelectMaterial = (partId: PartId, group: MaterialGroup) => {
    setActivePresetId(null);
    setSelections((prev) => {
      const prevOptName = prev[partId]?.option?.name;
      // Preserve color name if the new material offers an identical name, otherwise pick first
      const match =
        group.colors.find((c) => c.name === prevOptName) || group.colors[0];
      return {
        ...prev,
        [partId]: { materialId: group.id, option: match },
      };
    });
  };

  // Select a specific color/veneer/stone/metal option within a material group
  const handleSelectOption = (
    partId: PartId,
    materialId: string,
    option: SwatchOption
  ) => {
    setActivePresetId(null);
    setSelections((prev) => ({
      ...prev,
      [partId]: { materialId, option },
    }));
  };

  // Apply a curated 1-click designer preset
  const handleApplyPreset = (preset: ConfiguratorPreset) => {
    setActivePresetId(preset.id);
    setSelections((prev) => {
      const next = { ...prev };
      (Object.keys(preset.selections) as PartId[]).forEach((partId) => {
        const target = preset.selections[partId];
        if (!target || !partGroups[partId]?.length) return;
        const group =
          partGroups[partId].find((g) => g.id === target.materialId) ||
          partGroups[partId][0];
        const option =
          group.colors.find(
            (c) => getOptionKey(c) === target.optionKey || c.name === target.optionKey
          ) || group.colors[0];
        if (option) {
          next[partId] = { materialId: group.id, option };
        }
      });
      return next;
    });

    if (typeof preset.showPillows === "boolean") {
      setShowPillows(preset.showPillows);
    }
    if (typeof preset.showPillowBelts === "boolean") {
      setShowPillowBelts(preset.showPillowBelts);
    }
  };

  const handleReset = () => {
    setSelections(initialSelections());
    setActivePresetId(null);
    setShowPillows(true);
    setShowPillowBelts(true);
  };

  const handleStepView = (dir: -1 | 1) => {
    if (views.length <= 1) return;
    setActiveViewIndex((prev) => (prev + dir + views.length) % views.length);
  };

  // Optional dev tool: clicking the main image copies percentage coordinates for hotspots
  const handleStageClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!editHotspotsMode) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Number((((e.clientX - rect.left) / rect.width) * 100).toFixed(1));
    const y = Number((((e.clientY - rect.top) / rect.height) * 100).toFixed(1));
    const snippet = `{ partId: "${activePart}", number: ${
      availableParts.indexOf(activePart) + 1
    }, label: "${PART_META[activePart].label}", x: ${x}, y: ${y} }`;
    setCopiedCoords(snippet);
    navigator.clipboard?.writeText(snippet).catch(() => {});
  };

  // Save current customized build to the Selection Drawer
  const handleSaveToSelection = () => {
    const parts: SavedPartSummary[] = availableParts.map((partId) => {
      const sel = selections[partId];
      const group = partGroups[partId].find((g) => g.id === sel?.materialId);

      if (partId === "pillows" && !showPillows) {
        return { partLabel: PART_META[partId].label, optionName: "Hidden" };
      }
      if (partId === "pillowBelts" && (!showPillows || !showPillowBelts)) {
        return { partLabel: PART_META[partId].label, optionName: "Hidden" };
      }
      return {
        partLabel: PART_META[partId].label,
        materialLabel: group && partGroups[partId].length > 1 ? group.label : undefined,
        optionName: sel?.option?.name || "Standard",
        hex: sel?.option?.hex,
      };
    });

    const activePreset = (product.presets as ConfiguratorPreset[] | undefined)?.find(
      (p) => p.id === activePresetId
    );

    addConfiguration({
      productId: product.id,
      productName: product.name,
      productType: product.type,
      dimensions: product.dimensions?.metric,
      thumbnail:
        currentView?.baseImage || product.baseImage || activeUpholsteryOpt?.image,
      href: `/product/${product.id}`,
      presetName: activePreset?.name,
      parts,
    });

    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1800);
  };

  // Resolve how a single part renders on the active view (direct PNG vs tinted mask vs none)
  const resolvePartLayer = (partId: PartId) => {
    if (!currentView) return null;
    const sel = selections[partId];
    if (!sel) return null;
    const group =
      partGroups[partId].find((g) => g.id === sel.materialId) ||
      partGroups[partId][0];
    const optKey = getOptionKey(sel.option);
    const override = currentView.partOverrides?.[partId];

    // 1. View-specific direct PNG override
    const overrideImg =
      override?.optionImages?.[optKey] ||
      override?.optionImages?.[sel.option.name];
    if (overrideImg) {
      return {
        mode: "image" as const,
        src: overrideImg,
        alt: `${PART_META[partId].label} - ${sel.option.name}`,
      };
    }

    // 2. View-specific grayscale mask override
        // 2. View-specific grayscale mask override (checks material-specific mask first)
    const overrideMask =
      (group?.id ? override?.masksByMaterial?.[group.id] : undefined) ||
      override?.textureMask;

    if (overrideMask) {
      return {
        mode: "tint" as const,
        maskSrc: overrideMask,
        hex: sel.option.hex,
        finishType: group?.finishType || "velvet",
        tintOpacity: group?.tintOpacity,
        grainOpacity: group?.grainOpacity,
        alt: `${PART_META[partId].label} - ${sel.option.name}`,
      };
    }


    // 3. Default primary view uses top-level option.image or group.textureMask
    if (currentView.isDefault) {
      if (sel.option.image) {
        return {
          mode: "image" as const,
          src: sel.option.image,
          alt: `${PART_META[partId].label} - ${sel.option.name}`,
        };
      }
      if (group?.textureMask) {
        return {
          mode: "tint" as const,
          maskSrc: group.textureMask,
          hex: sel.option.hex,
          finishType: group.finishType,
          tintOpacity: group.tintOpacity,
          grainOpacity: group.grainOpacity,
          alt: `${PART_META[partId].label} - ${sel.option.name}`,
        };
      }
    }

    return null;
  };

  // Fallback base photo if a view provides pre-rendered full photos per upholstery option
  const activeBaseImage = useMemo(() => {
    if (!currentView) return product.baseImage || "";
    const optKey = getOptionKey(activeUpholsteryOpt);
    const preRendered =
      currentView.imagesByOption?.[optKey] ||
      (activeUpholsteryOpt?.name
        ? currentView.imagesByOption?.[activeUpholsteryOpt.name]
        : undefined);
    return preRendered || currentView.baseImage;
  }, [currentView, activeUpholsteryOpt, product.baseImage]);

  const activePartGroups = partGroups[activePart] || [];
  const activePartSelection = selections[activePart];
  const activePartMaterial =
    activePartGroups.find((g) => g.id === activePartSelection?.materialId) ||
    activePartGroups[0];
  const activePartMeta = PART_META[activePart];

  const isActivePartVisible =
    activePart === "pillows"
      ? showPillows
      : activePart === "pillowBelts"
      ? showPillows && showPillowBelts
      : true;

  const isActivePartDisabled = activePart === "pillowBelts" && !showPillows;

  const stageAspect = product.stageAspect || "aspect-[4/3]";
  const hotspots = currentView?.hotspots || [];

  return (
    <div className="max-w-[1600px] mx-auto px-6 md:px-12 pb-24">
      {/* Breadcrumbs + Saved Selection Shortcut */}
      <div className="flex flex-wrap items-center justify-between gap-4 py-4 mb-4">
        <nav className="text-xs uppercase tracking-widest text-gray-400 font-semibold flex gap-2">
          <Link href="/" className="hover:text-black transition">
            Home
          </Link>
          <span>/</span>
          <Link
            href={`/${product.category?.toLowerCase().replace(/\s+/g, "-") || ""}`}
            className="hover:text-black transition"
          >
            {product.category}
          </Link>
          <span>/</span>
          <span className="text-black">{product.name}</span>
        </nav>

        {savedItems.length > 0 && (
          <button
            type="button"
            onClick={openDrawer}
            className="text-xs uppercase tracking-widest font-semibold flex items-center gap-2 border border-black px-3.5 py-1.5 hover:bg-black hover:text-white transition"
          >
            <FaBookmark className="text-[10px]" />
            Selection ({savedItems.length})
          </button>
        )}
      </div>

      {/* Optional Dev Mode Banner (?editHotspots=1) */}
      {editHotspotsMode && (
        <div className="mb-4 p-3 bg-amber-50 border border-amber-300 text-xs text-amber-900 flex flex-wrap items-center justify-between gap-2">
          <span>
            <strong>Hotspot Picker Active:</strong> Select a part tab on the
            right, then click anywhere on the sofa photo to copy its exact{" "}
            <code>x / y</code> percentage coordinate.
          </span>
          {copiedCoords && (
            <code className="bg-white border border-amber-200 px-2 py-1 text-[11px]">
              Copied: {copiedCoords}
            </code>
          )}
        </div>
      )}

      <div className="flex flex-col lg:flex-row gap-10 lg:gap-16 relative">
        {/* ======================================================= */}
        {/* LEFT COLUMN: MULTI-ANGLE INTERACTIVE STAGE              */}
        {/* ======================================================= */}
        <div className="w-full lg:w-3/5 flex flex-col gap-4">
          <div
            onClick={handleStageClick}
            className={`relative w-full ${stageAspect} bg-[#f4f4f4] overflow-hidden group ${
              editHotspotsMode ? "cursor-crosshair" : ""
            }`}
          >
                        {/* Layer 0: Base Angle Image */}
            {activeBaseImage && (
              <SmoothLayer
                key={currentView?.id || "base"} // <-- UPDATED
                src={activeBaseImage}
                alt={`${product.name} - ${currentView?.label || "Main View"}`}
                className="z-0"
              />
            )}

            {/* Layers 1–6: Live Configurable Sofa Elements */}
            {isCustomizable &&
              LAYER_ORDER.map((partId) => {
                const layer = resolvePartLayer(partId);
                if (!layer) return null;

                const isHidden =
                  (partId === "pillows" && !showPillows) ||
                  (partId === "pillowBelts" &&
                    (!showPillows || !showPillowBelts));

                const visibilityClass = isHidden
                  ? "opacity-0"
                  : "opacity-100";

                if (layer.mode === "tint") {
                  return (
                    <TintedMaterialLayer
                      key={`${currentView?.id}-${partId}`} // <-- UPDATED
                      maskSrc={layer.maskSrc}
                      hex={layer.hex}
                      finishType={layer.finishType}
                      tintOpacity={layer.tintOpacity}
                      grainOpacity={layer.grainOpacity}
                      alt={layer.alt}
                      className={`${Z_CLASS[partId]} transition-opacity duration-500 ${visibilityClass}`}
                    />
                  );
                }

                return (
                  <SmoothLayer
                    key={`${currentView?.id}-${partId}`} // <-- UPDATED
                    src={layer.src}
                    alt={layer.alt}
                    className={`${Z_CLASS[partId]} transition-opacity duration-500 ${visibilityClass}`}
                  />
                );
              })}


            {/* Optional Clickable SVG Polygons (click directly on sofa element) */}
            {!editHotspotsMode &&
              hotspots.some((h) => h.polygon) && (
                <svg
                  viewBox="0 0 100 100"
                  preserveAspectRatio="none"
                  className="absolute inset-0 w-full h-full z-[65] pointer-events-none"
                >
                  {hotspots
                    .filter((h) => h.polygon)
                    .map((h) => {
                      const isSelected = activePart === h.partId;
                      return (
                        <polygon
                          key={`${h.partId}-poly`}
                          points={h.polygon}
                          onClick={(e) => {
                            e.stopPropagation();
                            setActivePart(h.partId);
                          }}
                          className="pointer-events-auto cursor-pointer transition-all duration-200"
                          fill={
                            isSelected && showHotspots
                              ? "rgba(0,0,0,0.08)"
                              : "transparent"
                          }
                          stroke={
                            isSelected && showHotspots
                              ? "rgba(255,255,255,0.85)"
                              : "transparent"
                          }
                          strokeWidth="0.4"
                        />
                      );
                    })}
                </svg>
              )}

            {/* Toggleable Numbered Click Hotspots */}
            {showHotspots &&
              !editHotspotsMode &&
              hotspots.map((h) => {
                const isSelected = activePart === h.partId;
                return (
                  <button
                    key={`${h.partId}-${h.number}`}
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setActivePart(h.partId);
                    }}
                    title={`Edit ${h.label}`}
                    style={{ left: `${h.x}%`, top: `${h.y}%` }}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 z-[75] flex items-center gap-1.5 rounded-full transition-all duration-200 shadow-lg ${
                      isSelected
                        ? "bg-black text-white px-2.5 h-7 ring-2 ring-white scale-105"
                        : "bg-white/95 text-black w-7 h-7 justify-center hover:bg-black hover:text-white"
                    }`}
                  >
                    <span className="text-[11px] font-bold leading-none">
                      {h.number}
                    </span>
                    {isSelected && (
                      <span className="text-[10px] uppercase tracking-wider font-semibold pr-0.5 whitespace-nowrap">
                        {h.label}
                      </span>
                    )}
                  </button>
                );
              })}

            {/* Top-Right Stage Controls (Hotspots Toggle + Expand Lightbox) */}
            <div className="absolute top-4 right-4 z-[80] flex items-center gap-2">
              {hotspots.length > 0 && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setShowHotspots((v) => !v);
                  }}
                  className={`px-3 py-2 text-[10px] uppercase tracking-widest font-semibold flex items-center gap-1.5 backdrop-blur-sm transition ${
                    showHotspots
                      ? "bg-black text-white"
                      : "bg-white/90 text-black hover:bg-black hover:text-white"
                  }`}
                >
                  <FaCrosshairs className="text-[10px]" />
                  {showHotspots ? "Hide Hotspots" : "Click Hotspots"}
                </button>
              )}

              {activeBaseImage && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setLightboxUrl(activeBaseImage);
                  }}
                  title="Expand Image"
                  className="bg-white/90 hover:bg-black hover:text-white text-black p-2.5 backdrop-blur-sm transition"
                >
                  <FaExpand className="text-xs" />
                </button>
              )}
            </div>

            {/* Bottom-Left Active View Label */}
            {currentView?.label && views.length > 1 && (
              <span className="absolute bottom-4 left-4 z-[70] bg-white/90 backdrop-blur-sm px-3 py-1.5 text-[10px] uppercase tracking-widest font-semibold text-black pointer-events-none">
                {currentView.label}
              </span>
            )}

            {/* Left / Right View Arrows */}
            {views.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleStepView(-1);
                  }}
                  aria-label="Previous view"
                  className="absolute left-3 top-1/2 -translate-y-1/2 z-[80] w-9 h-9 bg-white/85 hover:bg-black hover:text-white text-black flex items-center justify-center opacity-0 group-hover:opacity-100 transition"
                >
                  <FaChevronLeft className="text-xs" />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleStepView(1);
                  }}
                  aria-label="Next view"
                  className="absolute right-3 top-1/2 -translate-y-1/2 z-[80] w-9 h-9 bg-white/85 hover:bg-black hover:text-white text-black flex items-center justify-center opacity-0 group-hover:opacity-100 transition"
                >
                  <FaChevronRight className="text-xs" />
                </button>
              </>
            )}
          </div>

          {/* Multi-Angle View Switcher Strip */}
          {views.length > 1 && (
            <div className="flex gap-3 overflow-x-auto no-scrollbar pb-1">
              {views.map((view, idx) => {
                const isSelected = activeViewIndex === idx;
                return (
                  <button
                    key={view.id}
                    type="button"
                    onClick={() => setActiveViewIndex(idx)}
                    className={`relative flex-shrink-0 w-28 h-20 border-2 overflow-hidden bg-[#f4f4f4] transition ${
                      isSelected
                        ? "border-black"
                        : "border-transparent hover:border-gray-300"
                    }`}
                  >
                    <img
                      src={view.baseImage}
                      alt={view.label}
                      className="w-full h-full object-cover"
                    />
                    <span
                      className={`absolute bottom-0 inset-x-0 text-[9px] uppercase tracking-wider py-0.5 text-center truncate px-1 ${
                        isSelected
                          ? "bg-black text-white"
                          : "bg-white/85 text-black"
                      }`}
                    >
                      {view.label}
                    </span>
                  </button>
                );
              })}
            </div>
          )}

          {/* Curated Designer Presets */}
          {Array.isArray(product.presets) && product.presets.length > 0 && (
            <div className="pt-3 border-t border-gray-100">
              <div className="flex items-center justify-between mb-3">
                <span className="text-[11px] uppercase tracking-[0.18em] font-semibold text-gray-500">
                  Curated Presets
                </span>
                <button
                  type="button"
                  onClick={handleReset}
                  className="text-[10px] uppercase tracking-widest text-gray-400 hover:text-black flex items-center gap-1 transition"
                >
                  <FaUndo className="text-[9px]" /> Reset
                </button>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {(product.presets as ConfiguratorPreset[]).map((preset) => {
                  const isActive = activePresetId === preset.id;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => handleApplyPreset(preset)}
                      className={`text-left px-3.5 py-2.5 border transition ${
                        isActive
                          ? "border-black bg-black text-white"
                          : "border-[#e5e5e5] bg-white text-black hover:border-black"
                      }`}
                    >
                      <p className="text-[11px] uppercase tracking-wider font-semibold truncate">
                        {preset.name}
                      </p>
                      {preset.description && (
                        <p
                          className={`text-[10px] truncate mt-0.5 ${
                            isActive ? "text-gray-300" : "text-gray-500"
                          }`}
                        >
                          {preset.description}
                        </p>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* ======================================================= */}
        {/* RIGHT COLUMN: ELEMENT TABS + MATERIAL / COLOR STUDIO    */}
        {/* ======================================================= */}
        <div className="w-full lg:w-2/5 relative">
          <div className="lg:sticky lg:top-28 flex flex-col">
            <h2 className="font-lato text-4xl md:text-5xl font-light uppercase tracking-wide mb-2">
              {product.name}
            </h2>
            {product.type && (
              <h3 className="text-base uppercase tracking-widest text-gray-500 font-semibold mb-1.5">
                {product.type}
              </h3>
            )}
            {product.designer && (
              <p className="font-sans text-sm text-[#656565] mb-6">
                designed by {product.designer}
              </p>
            )}

            {/* Element Selector Tabs (linked bidirectionally to sofa hotspots) */}
            {isCustomizable && (
              <div className="border border-[#e5e5e5] mb-6">
                <div className="grid grid-cols-2 sm:grid-cols-3 border-b border-[#e5e5e5] bg-[#fafafa]">
                  {availableParts.map((partId, idx) => {
                    const isActive = activePart === partId;
                    const sel = selections[partId];
                    const isHidden =
                      (partId === "pillows" && !showPillows) ||
                      (partId === "pillowBelts" &&
                        (!showPillows || !showPillowBelts));

                    return (
                      <button
                        key={partId}
                        type="button"
                        onClick={() => setActivePart(partId)}
                        className={`px-3 py-2.5 text-left border-r border-b border-[#e5e5e5] transition ${
                          isActive
                            ? "bg-black text-white"
                            : "bg-transparent text-black hover:bg-gray-100"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-1">
                          <span className="text-[10px] uppercase tracking-wider font-semibold truncate">
                            {idx + 1}. {PART_META[partId].label}
                          </span>
                          <span
                            className={`w-2.5 h-2.5 rounded-full border flex-shrink-0 ${
                              isActive ? "border-white/60" : "border-gray-300"
                            } ${isHidden ? "opacity-25" : ""}`}
                            style={{ backgroundColor: sel?.option?.hex }}
                          />
                        </div>
                        <p
                          className={`text-[10px] truncate mt-0.5 ${
                            isActive ? "text-gray-300" : "text-gray-500"
                          }`}
                        >
                          {isHidden ? "Hidden" : sel?.option?.name}
                        </p>
                      </button>
                    );
                  })}
                </div>

                {/* Active Element Editor */}
                <div className="p-5">
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.18em] text-gray-400 font-semibold">
                        Editing Element
                      </p>
                      <h4 className="text-sm uppercase tracking-widest font-semibold">
                        {activePartMeta.label}
                        {!isActivePartDisabled && isActivePartVisible && activePartSelection?.option && (
                          <span className="text-gray-500 font-normal ml-2">
                            — {activePartSelection.option.name}
                          </span>
                        )}
                      </h4>
                    </div>

                    {activePartMeta.canToggle && !isActivePartDisabled && (
                      <button
                        type="button"
                        onClick={() => {
                          if (activePart === "pillows") {
                            setShowPillows((v) => !v);
                          } else {
                            setShowPillowBelts((v) => !v);
                          }
                        }}
                        className={`flex items-center gap-1.5 text-[10px] uppercase tracking-wider px-2.5 py-1.5 border transition ${
                          isActivePartVisible
                            ? "border-black bg-black text-white"
                            : "border-gray-300 bg-white text-gray-500 hover:border-black hover:text-black"
                        }`}
                      >
                        {isActivePartVisible ? (
                          <>
                            <FaEye className="text-[10px]" /> Visible
                          </>
                        ) : (
                          <>
                            <FaEyeSlash className="text-[10px]" /> Hidden
                          </>
                        )}
                      </button>
                    )}
                  </div>

                  {isActivePartDisabled ? (
                    <p className="text-xs text-gray-500 py-3">
                      Turn <strong>Pillows</strong> back to Visible to customize
                      pillow belts.
                    </p>
                  ) : (
                    <div
                      className={`transition-opacity duration-300 ${
                        isActivePartVisible
                          ? "opacity-100"
                          : "opacity-35 pointer-events-none"
                      }`}
                    >
                      {/* Step 1: Material Finish Tabs (shown when 2+ finishes exist) */}
                      {activePartGroups.length > 1 && (
                        <div className="mb-4">
                          <p className="text-[10px] uppercase tracking-widest text-gray-400 font-semibold mb-2">
                            Material Finish
                          </p>
                          <div className="flex flex-wrap gap-2">
                            {activePartGroups.map((group) => {
                              const isSelected = activePartMaterial?.id === group.id;
                              return (
                                <button
                                  key={group.id}
                                  type="button"
                                  onClick={() =>
                                    handleSelectMaterial(activePart, group)
                                  }
                                  className={`px-3 py-1.5 text-[11px] uppercase tracking-wider border transition ${
                                    isSelected
                                      ? "border-black bg-black text-white font-semibold"
                                      : "border-gray-200 bg-white text-gray-600 hover:border-black hover:text-black"
                                  }`}
                                >
                                  {group.label}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      )}

                      {/* Step 2: Color / Veneer / Stone / Metal Swatches */}
                      {activePartMaterial && (
                        <div>
                          <p className="text-[10px] uppercase tracking-widest text-gray-400 font-semibold mb-2.5">
                            {activePartGroups.length > 1
                              ? `${activePartMaterial.label} Options`
                              : "Select Finish"}
                          </p>
                          <div className="flex flex-wrap gap-3">
                            {activePartMaterial.colors.map((item, idx) => {
                              const isSelected =
                                activePartSelection?.materialId ===
                                  activePartMaterial.id &&
                                getOptionKey(activePartSelection?.option) ===
                                  getOptionKey(item);
                              const proc =
                                PROCEDURAL_TEXTURES[activePartMaterial.finishType];

                              return (
                                <button
                                  key={`${getOptionKey(item)}-${idx}`}
                                  type="button"
                                  onClick={() =>
                                    handleSelectOption(
                                      activePart,
                                      activePartMaterial.id,
                                      item
                                    )
                                  }
                                  title={item.name}
                                  className={`relative flex items-center justify-center w-10 h-10 border border-gray-300 ring-offset-2 transition focus:outline-none overflow-hidden ${
                                    activePartMeta.shape === "circle"
                                      ? "rounded-full"
                                      : "rounded-md"
                                  } ${
                                    isSelected
                                      ? "ring-2 ring-black"
                                      : "hover:ring-2 hover:ring-gray-300"
                                  }`}
                                  style={{
                                    backgroundColor: item.hex,
                                    backgroundImage: item.texture
                                      ? undefined
                                      : proc?.backgroundImage,
                                    backgroundSize: proc?.backgroundSize,
                                  }}
                                >
                                  {item.texture && (
                                    <img
                                      src={item.texture}
                                      alt={item.name}
                                      className="w-full h-full object-cover"
                                    />
                                  )}
                                  {isSelected && (
                                    <FaCheck className="absolute text-white text-[10px] drop-shadow-md" />
                                  )}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Dimensions Summary */}
            {product.dimensions && (
              <div className="mb-6 pt-4 border-t border-gray-100 text-sm text-gray-600 font-light flex items-center gap-2">
                <FaRulerCombined className="text-gray-400" />
                <span>{product.dimensions.metric}</span>
                {product.dimensions.imperial && (
                  <>
                    <span className="text-gray-300 mx-2">|</span>
                    <span>{product.dimensions.imperial}</span>
                  </>
                )}
              </div>
            )}

            {/* Primary CTAs */}
            <div className="flex flex-col gap-3 mb-10">
              <button
                type="button"
                onClick={handleSaveToSelection}
                className="w-full bg-black text-white text-xs font-bold uppercase tracking-widest py-4 hover:bg-gray-800 transition flex justify-center items-center gap-2"
              >
                {justAdded ? (
                  <>
                    <FaCheck className="text-[11px]" /> Saved to Selection
                  </>
                ) : (
                  "Add Configuration to Selection"
                )}
              </button>
              <button
                type="button"
                className="w-full bg-white border border-black text-black text-xs font-bold uppercase tracking-widest py-4 hover:bg-[#f4f4f4] transition flex justify-center items-center gap-2"
              >
                <FaMapMarkerAlt /> Find a Showroom
              </button>
            </div>

            {/* Accordions */}
            <div className="border-t border-[#e5e5e5]">
              {product.details && (
                <div className="border-b border-[#e5e5e5]">
                  <button
                    type="button"
                    onClick={() =>
                      setOpenAccordion(
                        openAccordion === "details" ? null : "details"
                      )
                    }
                    className="w-full py-5 flex justify-between items-center text-left focus:outline-none group"
                  >
                    <span className="text-sm font-semibold uppercase tracking-widest group-hover:text-gray-500 transition">
                      Product Details
                    </span>
                    {openAccordion === "details" ? (
                      <FaMinus className="text-xs text-gray-400" />
                    ) : (
                      <FaPlus className="text-xs text-gray-400" />
                    )}
                  </button>
                  <div
                    className={`overflow-hidden transition-all duration-400 ease-in-out ${
                      openAccordion === "details"
                        ? "max-h-[500px] pb-6"
                        : "max-h-0"
                    }`}
                  >
                    <p className="text-sm text-[#656565] font-light leading-relaxed">
                      {product.details}
                    </p>
                  </div>
                </div>
              )}

              {product.dimensions?.list && product.dimensions.list.length > 0 && (
                <div className="border-b border-[#e5e5e5]">
                  <button
                    type="button"
                    onClick={() =>
                      setOpenAccordion(
                        openAccordion === "dimensions" ? null : "dimensions"
                      )
                    }
                    className="w-full py-5 flex justify-between items-center text-left focus:outline-none group"
                  >
                    <span className="text-sm font-semibold uppercase tracking-widest group-hover:text-gray-500 transition">
                      Dimensions
                    </span>
                    {openAccordion === "dimensions" ? (
                      <FaMinus className="text-xs text-gray-400" />
                    ) : (
                      <FaPlus className="text-xs text-gray-400" />
                    )}
                  </button>
                  <div
                    className={`overflow-hidden transition-all duration-400 ease-in-out ${
                      openAccordion === "dimensions"
                        ? "max-h-[500px] pb-6"
                        : "max-h-0"
                    }`}
                  >
                    <ul className="list-disc pl-5 mb-4 space-y-1 text-sm text-[#656565] font-light leading-relaxed">
                      {product.dimensions.list.map((dim: string, idx: number) => (
                        <li key={idx}>{dim}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Fullscreen Lightbox */}
      {lightboxUrl && (
        <div
          onClick={() => setLightboxUrl(null)}
          className="fixed inset-0 z-[130] bg-black/90 flex items-center justify-center p-4 md:p-12 cursor-zoom-out"
        >
          <button
            type="button"
            onClick={() => setLightboxUrl(null)}
            aria-label="Close fullscreen view"
            className="absolute top-6 right-6 text-white/80 hover:text-white p-2"
          >
            <FaTimes className="text-2xl" />
          </button>
          <img
            src={lightboxUrl}
            alt={product.name}
            className="max-w-full max-h-full object-contain"
          />
        </div>
      )}
    </div>
  );
}

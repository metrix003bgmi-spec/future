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
} from "react-icons/fa";

interface GalleryItem {
  url: string;
  label?: string;
  category?: string;
}

// Keeps the previous color solid underneath until the new color is fully decoded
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

export default function ProductDetailClient({ product }: { product: any }) {
  // Support both 'upholstery' and 'seats' keys from lib/data.ts
  const upholsteryOptions = product.upholstery || product.seats || null;

  // Detect whether this product uses the layered customizer or standard gallery
  const isCustomizable = Boolean(
    upholsteryOptions ||
    product.base ||
    product.legs ||
    product.rims ||
    product.pillows ||
    product.pillowBelts,
  );

  // --- Layer Selection States ---
  const [activeLegs, setActiveLegs] = useState(product.legs?.[0] || null);
  const [activeBase, setActiveBase] = useState(product.base?.[0] || null);
  const [activeUpholstery, setActiveUpholstery] = useState(
    upholsteryOptions?.[0] || null,
  );
  const [activeRims, setActiveRims] = useState(product.rims?.[0] || null);
  const [activePillows, setActivePillows] = useState(
    product.pillows?.[0] || null,
  );
  const [activePillowBelts, setActivePillowBelts] = useState(
    product.pillowBelts?.[0] || null,
  );

  // --- Show / Hide States for Removable Accessories ---
  const [showPillows, setShowPillows] = useState(true);
  const [showPillowBelts, setShowPillowBelts] = useState(true);

  // --- Gallery & Lightbox States ---
  // 'customizer' = live layered sofa, number = index in galleryItems
  const [activeView, setActiveView] = useState<"customizer" | number>(
    isCustomizable ? "customizer" : 0,
  );
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [lightboxUrl, setLightboxUrl] = useState<string | null>(null);

  // --- Accordion State ---
  const [openAccordion, setOpenAccordion] = useState<string | null>(null);
  const toggleAccordion = (section: string) => {
    setOpenAccordion(openAccordion === section ? null : section);
  };

  useEffect(() => {
    const groups = [
      product.upholstery,
      product.seats,
      product.base,
      product.legs,
      product.rims,
      product.pillows,
      product.pillowBelts,
    ];

    groups.forEach((group) => {
      if (!Array.isArray(group)) return;
      group.forEach((item: any) => {
        if (item?.image) {
          const img = new window.Image();
          img.src = item.image;
        }
      });
    });
  }, [product]);


  // --- Dynamically pull gallery images from the selected color variant (with fallback) ---
  const galleryItems: GalleryItem[] = useMemo(() => {
    const source =
      activeUpholstery?.gallery ||
      activeUpholstery?.images ||
      product.gallery ||
      product.images ||
      [];

    return source.map((item: string | GalleryItem, idx: number) =>
      typeof item === "string" ? { url: item, label: `View ${idx + 1}` } : item,
    );
  }, [activeUpholstery, product.gallery, product.images]);

    useEffect(() => {
    galleryItems.forEach((item) => {
      if (item.url) {
        const img = new window.Image();
        img.src = item.url;
      }
    });
  }, [galleryItems]);

  // Extract unique categories if gallery objects include a `category` field
  const galleryCategories = useMemo(() => {
    const cats = new Set<string>();
    galleryItems.forEach((item) => {
      if (item.category) cats.add(item.category);
    });
    return Array.from(cats);
  }, [galleryItems]);

  const visibleThumbnails = useMemo(() => {
    return galleryItems
      .map((item, originalIndex) => ({ ...item, originalIndex }))
      .filter(
        (item) =>
          selectedCategory === "all" || item.category === selectedCategory,
      );
  }, [galleryItems, selectedCategory]);

  // --- Handlers ---
  const handleSelectUpholstery = (item: any) => {
    setActiveUpholstery(item);
    setSelectedCategory("all");

    const variantGallery = item?.gallery || item?.images;

    if (typeof activeView === "number") {
      if (Array.isArray(variantGallery) && variantGallery.length > 0) {
        if (activeView >= variantGallery.length) {
          setActiveView(0);
        }
      } else if (isCustomizable) {
        setActiveView("customizer");
      }
    }
  };

  const selectLayerAndFocus =
    <T,>(setter: (val: T) => void) =>
    (item: T) => {
      setter(item);
      if (isCustomizable && activeView !== "customizer") {
        setActiveView("customizer");
      }
    };

  const handleStepView = (direction: -1 | 1) => {
    const views: ("customizer" | number)[] = [
      ...(isCustomizable ? (["customizer"] as const) : []),
      ...galleryItems.map((_, idx) => idx),
    ];
    if (views.length <= 1) return;

    const currentIdx = views.indexOf(activeView);
    const nextIdx = (currentIdx + direction + views.length) % views.length;
    setActiveView(views[nextIdx]);
  };

  const currentGalleryItem =
    typeof activeView === "number"
      ? galleryItems[activeView] || galleryItems[0] || null
      : null;

  const hasMultipleViews =
    (isCustomizable && galleryItems.length > 0) || galleryItems.length > 1;

  // Reusable Swatch Group Renderer
  const renderSwatchSection = ({
    title,
    options,
    activeItem,
    onSelect,
    shape = "circle",
    canToggle = false,
    isVisible = true,
    onToggleVisibility,
    disabled = false,
    disabledMessage = "",
  }: {
    title: string;
    options: any[];
    activeItem: any;
    onSelect: (item: any) => void;
    shape?: "circle" | "square";
    canToggle?: boolean;
    isVisible?: boolean;
    onToggleVisibility?: () => void;
    disabled?: boolean;
    disabledMessage?: string;
  }) => {
    if (!options || options.length === 0 || !activeItem) return null;

    return (
      <div className="mb-6 pt-5 border-t border-gray-100 first:border-t-0 first:pt-0">
        <div className="flex justify-between items-center mb-3">
          <span className="text-xs uppercase tracking-widest font-semibold">
            {title}:{" "}
            <span className="text-gray-500 font-normal">
              {disabled
                ? disabledMessage
                : isVisible
                  ? activeItem.name
                  : "Hidden"}
            </span>
          </span>

          {canToggle && onToggleVisibility && !disabled && (
            <button
              type="button"
              onClick={onToggleVisibility}
              className={`flex items-center gap-1.5 text-[11px] uppercase tracking-wider px-2.5 py-1 border transition ${
                isVisible
                  ? "border-black bg-black text-white"
                  : "border-gray-300 bg-white text-gray-500 hover:border-black hover:text-black"
              }`}
            >
              {isVisible ? (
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

        <div
          className={`flex flex-wrap gap-3 transition-opacity duration-300 ${
            !isVisible || disabled
              ? "opacity-30 pointer-events-none"
              : "opacity-100"
          }`}
        >
          {options.map((item: any, idx: number) => {
            const isActive = activeItem === item;
            return (
              <button
                key={idx}
                type="button"
                onClick={() => onSelect(item)}
                title={item.name}
                className={`relative flex items-center justify-center w-9 h-9 border border-gray-300 ring-offset-2 transition focus:outline-none overflow-hidden ${
                  shape === "circle" ? "rounded-full" : "rounded-md"
                } ${
                  isActive
                    ? "ring-2 ring-black"
                    : "hover:ring-2 hover:ring-gray-300"
                }`}
                style={{ backgroundColor: item.hex }}
              >
                {item.texture && (
                  <img
                    src={item.texture}
                    alt={item.name}
                    className="w-full h-full object-cover"
                  />
                )}
                {isActive && (
                  <FaCheck className="absolute text-white text-[10px] drop-shadow-md" />
                )}
              </button>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <div className="max-w-[1600px] mx-auto px-6 md:px-12 pb-24">
      {/* Breadcrumbs */}
      <nav className="text-xs uppercase tracking-widest text-gray-400 font-semibold flex gap-2 py-4 mb-4">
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

      <div className="flex flex-col lg:flex-row gap-12 lg:gap-20 relative">
        {/* ======================================================= */}
        {/* LEFT COLUMN: EDGE-TO-EDGE VISUALIZER + VARIANT GALLERY  */}
        {/* ======================================================= */}
        <div className="w-full lg:w-3/5 flex flex-col gap-4">
          {/* Main Stage (Change aspect-[4/3] to aspect-[16/10] if wide sofas get cropped) */}
          <div className="relative w-full aspect-[4/3] bg-[#f4f4f4] overflow-hidden flex items-center justify-center group">
            {isCustomizable && activeView === "customizer" ? (
              <>
                {/* Layer 0: Static Base Sofa */}
                {product.baseImage && (
                  <img
                    src={product.baseImage}
                    className="absolute inset-0 w-full h-full object-cover z-0"
                    alt={product.name}
                  />
                )}

                {/* Layer 1: Legs */}
                {activeLegs?.image && (
                  <SmoothLayer
                    src={activeLegs.image}
                    alt={`Legs - ${activeLegs.name}`}
                    className="z-10"
                  />
                )}

                {/* Layer 2: Structural Base */}
                {activeBase?.image && (
                  <SmoothLayer
                    src={activeBase.image}
                    alt={`Base - ${activeBase.name}`}
                    className="z-20"
                  />
                )}

                {/* Layer 3: Main Upholstery / Seat */}
                {product.seatTexturePath && activeUpholstery ? (
                  <div className="absolute inset-0 z-30 w-full h-full isolate pointer-events-none">
                    <img
                      src={product.seatTexturePath}
                      className="absolute inset-0 w-full h-full object-cover"
                      alt="Upholstery Texture"
                    />
                    <div
                      className="absolute inset-0 w-full h-full transition-colors duration-300"
                      style={{
                        backgroundColor: activeUpholstery.hex,
                        maskImage: `url("${product.seatTexturePath}")`,
                        maskSize: "cover",
                        maskPosition: "center",
                        maskRepeat: "no-repeat",
                        WebkitMaskImage: `url("${product.seatTexturePath}")`,
                        WebkitMaskSize: "cover",
                        WebkitMaskPosition: "center",
                        WebkitMaskRepeat: "no-repeat",
                        mixBlendMode: "multiply",
                      }}
                    />
                  </div>
                ) : (
                  activeUpholstery?.image && (
                    <SmoothLayer
                      src={activeUpholstery.image}
                      alt={`Upholstery - ${activeUpholstery.name}`}
                      className="z-30"
                    />
                  )
                )}

                {/* Layer 4: Brass Rims / Metallic Accents */}
                {activeRims?.image && (
                  <SmoothLayer
                    src={activeRims.image}
                    alt={`Rims - ${activeRims.name}`}
                    className="z-40"
                  />
                )}

                {/* Layer 5: Pillows */}
                {product.pillowTexturePath && activePillows ? (
                  <div
                    className={`absolute inset-0 z-50 w-full h-full isolate pointer-events-none transition-opacity duration-500 ${
                      showPillows ? "opacity-100" : "opacity-0"
                    }`}
                  >
                    <img
                      src={product.pillowTexturePath}
                      className="absolute inset-0 w-full h-full object-cover"
                      alt="Pillow Texture"
                    />
                    <div
                      className="absolute inset-0 w-full h-full transition-colors duration-300"
                      style={{
                        backgroundColor: activePillows.hex,
                        maskImage: `url("${product.pillowTexturePath}")`,
                        maskSize: "cover",
                        maskPosition: "center",
                        maskRepeat: "no-repeat",
                        WebkitMaskImage: `url("${product.pillowTexturePath}")`,
                        WebkitMaskSize: "cover",
                        WebkitMaskPosition: "center",
                        WebkitMaskRepeat: "no-repeat",
                        mixBlendMode: "multiply",
                      }}
                    />
                  </div>
                ) : (
                  activePillows?.image && (
                    <SmoothLayer
                      src={activePillows.image}
                      alt={`Pillows - ${activePillows.name}`}
                      className={`z-50 transition-opacity duration-500 ${
                        showPillows ? "opacity-100" : "opacity-0"
                      }`}
                    />
                  )
                )}

                {/* Layer 6: Pillow Belts */}
                {activePillowBelts?.image && (
                  <SmoothLayer
                    src={activePillowBelts.image}
                    alt={`Pillow Belts - ${activePillowBelts.name}`}
                    className={`z-[60] transition-opacity duration-500 ${
                      showPillows && showPillowBelts
                        ? "opacity-100"
                        : "opacity-0"
                    }`}
                  />
                )}

                {/* {galleryItems.length > 0 && (
                  <span className="absolute top-4 left-4 z-[70] bg-white/90 backdrop-blur-sm px-3 py-1.5 text-[10px] uppercase tracking-widest font-semibold text-black flex items-center gap-1.5">
                    <FaSlidersH className="text-[9px]" /> Live Customizer
                  </span>
                )} */}
              </>
            ) : currentGalleryItem ? (
              /* Active Gallery Image (Edge-to-Edge with Smooth Crossfade) */
              <>
                <div
                  onClick={() => setLightboxUrl(currentGalleryItem.url)}
                  className="absolute inset-0 w-full h-full z-10 cursor-zoom-in"
                >
                  <SmoothLayer
                    src={currentGalleryItem.url}
                    alt={currentGalleryItem.label || product.name}
                  />
                </div>

                <div className="absolute bottom-4 left-4 right-4 z-20 flex justify-between items-center pointer-events-none">
                  {currentGalleryItem.label && (
                    <span className="bg-white/90 backdrop-blur-sm px-3 py-1.5 text-[10px] uppercase tracking-widest font-semibold text-black">
                      {currentGalleryItem.label}
                    </span>
                  )}
                  <button
                    type="button"
                    onClick={() => setLightboxUrl(currentGalleryItem.url)}
                    className="pointer-events-auto ml-auto bg-white/90 hover:bg-black hover:text-white text-black p-2.5 transition"
                    title="Expand Image"
                  >
                    <FaExpand className="text-xs" />
                  </button>
                </div>
              </>
            ) : (
              product.baseImage && (
                <img
                  src={product.baseImage}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              )
            )}

            {/* Prev / Next Navigation Arrows */}
            {hasMultipleViews && (
              <>
                <button
                  type="button"
                  onClick={() => handleStepView(-1)}
                  aria-label="Previous view"
                  className="absolute left-3 top-1/2 -translate-y-1/2 z-[70] w-9 h-9 bg-white/85 hover:bg-black hover:text-white text-black flex items-center justify-center opacity-0 group-hover:opacity-100 transition"
                >
                  <FaChevronLeft className="text-xs" />
                </button>
                <button
                  type="button"
                  onClick={() => handleStepView(1)}
                  aria-label="Next view"
                  className="absolute right-3 top-1/2 -translate-y-1/2 z-[70] w-9 h-9 bg-white/85 hover:bg-black hover:text-white text-black flex items-center justify-center opacity-0 group-hover:opacity-100 transition"
                >
                  <FaChevronRight className="text-xs" />
                </button>
              </>
            )}
          </div>

          {/* Optional Category Filter Pills */}
          {galleryCategories.length > 1 && (
            <div className="flex flex-wrap gap-2">
              {["all", ...galleryCategories].map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`text-[10px] uppercase tracking-widest px-3 py-1.5 border transition ${
                    selectedCategory === cat
                      ? "border-black bg-black text-white font-semibold"
                      : "border-gray-200 text-gray-500 hover:border-black hover:text-black"
                  }`}
                >
                  {cat === "all" ? "All Views" : cat}
                </button>
              ))}
            </div>
          )}

          {/* Thumbnail Strip (Edge-to-Edge) */}
          {hasMultipleViews && (
            <div className="flex gap-3 overflow-x-auto no-scrollbar pb-2">
              {isCustomizable && (
                <button
                  type="button"
                  onClick={() => setActiveView("customizer")}
                  className={`relative flex-shrink-0 w-24 h-24 border-2 transition overflow-hidden bg-[#f4f4f4] ${
                    activeView === "customizer"
                      ? "border-black"
                      : "border-transparent hover:border-gray-300"
                  }`}
                >
                  {(activeUpholstery?.image || product.baseImage) && (
                    <img
                      src={activeUpholstery?.image || product.baseImage}
                      alt="Customize View"
                      className="w-full h-full object-cover"
                    />
                  )}
                  {/* <span className="absolute bottom-0 inset-x-0 bg-black/80 text-white text-[9px] uppercase tracking-wider py-0.5 text-center">
                    Customize
                  </span> */}
                </button>
              )}

              {visibleThumbnails.map((item) => {
                const isSelected = activeView === item.originalIndex;
                return (
                  <button
                    key={`${item.url}-${item.originalIndex}`}
                    type="button"
                    onClick={() => setActiveView(item.originalIndex)}
                    title={item.label}
                    className={`relative flex-shrink-0 w-24 h-24 border-2 transition overflow-hidden bg-[#f4f4f4] ${
                      isSelected
                        ? "border-black"
                        : "border-transparent hover:border-gray-300"
                    }`}
                  >
                    <img
                      src={item.url}
                      alt={item.label || `Thumbnail ${item.originalIndex + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* ======================================================= */}
        {/* RIGHT COLUMN: DYNAMIC CUSTOMIZATION CONTROLS            */}
        {/* ======================================================= */}
        <div className="w-full lg:w-2/5 relative">
          <div className="lg:sticky lg:top-32 flex flex-col">
            <h2 className="font-lato text-4xl md:text-5xl font-light uppercase tracking-wide mb-2">
              {product.name}
            </h2>
            {product.type && (
              <h3 className="text-lg uppercase tracking-widest text-gray-500 font-semibold mb-2">
                {product.type}
              </h3>
            )}
            {product.designer && (
              <p className="font-sans text-sm text-[#656565] mb-8">
                designed by {product.designer}
              </p>
            )}

            {/* Dynamic Swatch Controls */}
            <div className="mb-4">
              {renderSwatchSection({
                title: product.seats ? "Seat Upholstery" : "Upholstery",
                options: upholsteryOptions,
                activeItem: activeUpholstery,
                onSelect: handleSelectUpholstery,
                shape: "circle",
              })}

              {renderSwatchSection({
                title: "Base Finish",
                options: product.base,
                activeItem: activeBase,
                onSelect: selectLayerAndFocus(setActiveBase),
                shape: "square",
              })}

              {renderSwatchSection({
                title: "Rim & Trim Finish",
                options: product.rims,
                activeItem: activeRims,
                onSelect: selectLayerAndFocus(setActiveRims),
                shape: "square",
              })}

              {renderSwatchSection({
                title: "Legs",
                options: product.legs,
                activeItem: activeLegs,
                onSelect: selectLayerAndFocus(setActiveLegs),
                shape: "square",
              })}

              {renderSwatchSection({
                title: "Pillows",
                options: product.pillows,
                activeItem: activePillows,
                onSelect: selectLayerAndFocus(setActivePillows),
                shape: "circle",
                canToggle: true,
                isVisible: showPillows,
                onToggleVisibility: () => {
                  setShowPillows(!showPillows);
                  if (activeView !== "customizer") setActiveView("customizer");
                },
              })}

              {renderSwatchSection({
                title: "Pillow Belts",
                options: product.pillowBelts,
                activeItem: activePillowBelts,
                onSelect: selectLayerAndFocus(setActivePillowBelts),
                shape: "square",
                canToggle: true,
                isVisible: showPillowBelts,
                onToggleVisibility: () => {
                  setShowPillowBelts(!showPillowBelts);
                  if (activeView !== "customizer") setActiveView("customizer");
                },
                disabled: !showPillows,
                disabledMessage: "Enable pillows to customize",
              })}
            </div>

            {/* Dimensions Summary */}
            {product.dimensions && (
              <div className="mb-8 pt-4 border-t border-gray-100 text-sm text-gray-600 font-light flex items-center gap-2">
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
              <button className="w-full bg-black text-white text-xs font-bold uppercase tracking-widest py-4 hover:bg-gray-800 transition">
                Add Configuration to Selection
              </button>
              <button className="w-full bg-white border border-black text-black text-xs font-bold uppercase tracking-widest py-4 hover:bg-[#f4f4f4] transition flex justify-center items-center gap-2">
                <FaMapMarkerAlt /> Find a Showroom
              </button>
            </div>

            {/* Product Details & Dimensions Accordions */}
            <div className="border-t border-[#e5e5e5]">
              {product.details && (
                <div className="border-b border-[#e5e5e5]">
                  <button
                    onClick={() => toggleAccordion("details")}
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

              {product.dimensions?.list &&
                product.dimensions.list.length > 0 && (
                  <div className="border-b border-[#e5e5e5]">
                    <button
                      onClick={() => toggleAccordion("dimensions")}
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
                        {product.dimensions.list.map(
                          (dim: string, idx: number) => (
                            <li key={idx}>{dim}</li>
                          ),
                        )}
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
          className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-4 md:p-12 cursor-zoom-out"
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

"use client";

import { createContext, useContext, useEffect, useState } from "react";
import Link from "next/link";
import { FaTimes, FaTrash, FaCopy, FaCheck, FaBookmark } from "react-icons/fa";

export interface SavedPartSummary {
  partLabel: string;
  materialLabel?: string;
  optionName: string;
  hex?: string;
}

export interface SavedConfiguration {
  uid: string;
  productId: string;
  productName: string;
  productType?: string;
  dimensions?: string;
  thumbnail?: string;
  href: string;
  presetName?: string;
  parts: SavedPartSummary[];
  savedAt: string;
}

interface SelectionContextValue {
  items: SavedConfiguration[];
  isOpen: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
  addConfiguration: (config: Omit<SavedConfiguration, "uid" | "savedAt">) => void;
  removeConfiguration: (uid: string) => void;
  clearAll: () => void;
}

const STORAGE_KEY = "furnwalk_saved_selections_v1";

const SelectionContext = createContext<SelectionContextValue | null>(null);

export function SelectionProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<SavedConfiguration[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  // Load saved builds only after client mount to prevent hydration mismatch
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) setItems(parsed);
      }
    } catch {
      // Ignore storage errors (e.g., restricted private browsing)
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage quota errors
    }
  }, [items, hydrated]);

  const addConfiguration = (
    config: Omit<SavedConfiguration, "uid" | "savedAt">
  ) => {
    const newEntry: SavedConfiguration = {
      ...config,
      uid: `${config.productId}-${Date.now()}`,
      savedAt: new Date().toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
      }),
    };
    setItems((prev) => [newEntry, ...prev]);
    setIsOpen(true);
  };

  const removeConfiguration = (uid: string) => {
    setItems((prev) => prev.filter((item) => item.uid !== uid));
  };

  const clearAll = () => setItems([]);

  return (
    <SelectionContext.Provider
      value={{
        items,
        isOpen,
        openDrawer: () => setIsOpen(true),
        closeDrawer: () => setIsOpen(false),
        addConfiguration,
        removeConfiguration,
        clearAll,
      }}
    >
      {children}
      <SelectionDrawer />
    </SelectionContext.Provider>
  );
}

export function useSelection() {
  const ctx = useContext(SelectionContext);
  if (!ctx) {
    throw new Error("useSelection must be used inside <SelectionProvider>");
  }
  return ctx;
}

function SelectionDrawer() {
  const { items, isOpen, openDrawer, closeDrawer, removeConfiguration, clearAll } =
    useSelection();
  const [copied, setCopied] = useState(false);

  const handleCopySummary = async () => {
    const text = items
      .map((item, i) => {
        const specs = item.parts
          .map(
            (p) =>
              `  - ${p.partLabel}: ${
                p.materialLabel ? `${p.materialLabel} / ` : ""
              }${p.optionName}`
          )
          .join("\n");
        return `${i + 1}. ${item.productName}${
          item.productType ? ` (${item.productType})` : ""
        }${item.dimensions ? `\n   Size: ${item.dimensions}` : ""}\n${specs}`;
      })
      .join("\n\n");

    try {
      await navigator.clipboard.writeText(`FurnWalk Selection:\n\n${text}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <>
      {/* Floating Drawer Trigger (appears whenever 1+ build is saved) */}
      {items.length > 0 && !isOpen && (
        <button
          type="button"
          onClick={openDrawer}
          className="fixed bottom-6 right-6 z-[90] bg-black text-white px-5 py-3 text-xs font-semibold uppercase tracking-widest shadow-xl hover:bg-gray-800 transition flex items-center gap-2.5"
        >
          <FaBookmark className="text-[11px]" />
          <span>Selection ({items.length})</span>
        </button>
      )}

      {/* Backdrop */}
      {isOpen && (
        <div
          onClick={closeDrawer}
          className="fixed inset-0 z-[110] bg-black/45 backdrop-blur-[1px] transition-opacity"
        />
      )}

      {/* Slide-Over Panel */}
      <aside
        aria-label="Saved Configurations"
        className={`fixed top-0 right-0 z-[120] h-full w-full max-w-md bg-white shadow-2xl flex flex-col transform transition-transform duration-300 ease-out ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-[#e5e5e5]">
          <div>
            <p className="text-[10px] uppercase tracking-[0.2em] text-gray-400 font-semibold">
              FurnWalk Studio
            </p>
            <h3 className="text-lg font-light uppercase tracking-wider">
              Your Selection ({items.length})
            </h3>
          </div>
          <button
            type="button"
            onClick={closeDrawer}
            aria-label="Close selection drawer"
            className="p-2 text-gray-500 hover:text-black transition"
          >
            <FaTimes className="text-lg" />
          </button>
        </div>

        {/* Saved Items */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
          {items.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-sm text-gray-500 font-light">
                No configurations saved yet. Customize a sofa and click{" "}
                <span className="font-medium text-black">
                  Add Configuration to Selection
                </span>
                .
              </p>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={item.uid}
                className="border border-[#e5e5e5] p-4 flex flex-col gap-3"
              >
                <div className="flex gap-3">
                  {item.thumbnail && (
                    <img
                      src={item.thumbnail}
                      alt={item.productName}
                      className="w-20 h-20 object-cover bg-[#f4f4f4] flex-shrink-0"
                    />
                  )}
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-start gap-2">
                      <Link
                        href={item.href}
                        onClick={closeDrawer}
                        className="text-sm font-semibold uppercase tracking-wider hover:underline truncate"
                      >
                        {item.productName}
                      </Link>
                      <button
                        type="button"
                        onClick={() => removeConfiguration(item.uid)}
                        aria-label={`Remove ${item.productName}`}
                        className="text-gray-400 hover:text-black p-1 transition"
                      >
                        <FaTrash className="text-xs" />
                      </button>
                    </div>
                    {item.productType && (
                      <p className="text-[11px] uppercase tracking-wider text-gray-500">
                        {item.productType}
                      </p>
                    )}
                    {item.dimensions && (
                      <p className="text-[11px] text-gray-400 mt-1">
                        {item.dimensions}
                      </p>
                    )}
                    {item.presetName && (
                      <p className="text-[10px] uppercase tracking-wider text-black mt-1 font-medium">
                        Preset: {item.presetName}
                      </p>
                    )}
                  </div>
                </div>

                {/* Spec List */}
                <ul className="border-t border-gray-100 pt-3 space-y-1.5">
                  {item.parts.map((part, idx) => (
                    <li
                      key={idx}
                      className="flex items-center justify-between text-xs gap-2"
                    >
                      <span className="text-gray-500 uppercase tracking-wider text-[10px]">
                        {part.partLabel}
                      </span>
                      <span className="flex items-center gap-2 text-black text-right">
                        {part.hex && (
                          <span
                            className="w-3 h-3 rounded-full border border-gray-300 inline-block flex-shrink-0"
                            style={{ backgroundColor: part.hex }}
                          />
                        )}
                        <span className="truncate max-w-[190px]">
                          {part.materialLabel
                            ? `${part.materialLabel} — ${part.optionName}`
                            : part.optionName}
                        </span>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))
          )}
        </div>

        {/* Footer Actions */}
        {items.length > 0 && (
          <div className="p-6 border-t border-[#e5e5e5] space-y-2.5 bg-white">
            <button
              type="button"
              onClick={handleCopySummary}
              className="w-full bg-black text-white text-xs font-bold uppercase tracking-widest py-3.5 hover:bg-gray-800 transition flex items-center justify-center gap-2"
            >
              {copied ? (
                <>
                  <FaCheck className="text-[11px]" /> Copied Specification
                </>
              ) : (
                <>
                  <FaCopy className="text-[11px]" /> Copy Specification Summary
                </>
              )}
            </button>
            <button
              type="button"
              onClick={clearAll}
              className="w-full border border-gray-300 text-gray-600 text-[11px] font-semibold uppercase tracking-widest py-2.5 hover:border-black hover:text-black transition"
            >
              Clear All
            </button>
          </div>
        )}
      </aside>
    </>
  );
}

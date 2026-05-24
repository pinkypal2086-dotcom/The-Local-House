/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from "react";
import { MENU_CATEGORIES, MENU_ITEMS, PANEER_TIKKA_IMG, PHYSICAL_MENU_PAGES } from "../data";
import { MenuItem, PhysicalMenuPage } from "../types";
import {
  Flame,
  Sparkles,
  Compass,
  UtensilsCrossed,
  CircleDot,
  Milestone,
  Grid,
  Heart,
  Layers,
  Search,
  Check,
  AlertCircle,
  BookOpen,
  Eye,
  X,
  ChevronLeft,
  ChevronRight,
  ZoomIn
} from "lucide-react";

const iconMap: { [key: string]: React.ComponentType<{ size: number; className?: string }> } = {
  Flame: Flame,
  Sparkles: Sparkles,
  Compass: Compass,
  UtensilsCrossed: UtensilsCrossed,
  CircleDot: CircleDot,
  Milestone: Milestone,
  Grid: Grid,
  Heart: Heart,
  Layers: Layers
};

interface MenuSection {
  id: string;
  name: string;
  description: string;
  image: string;
  categories: string[];
}

const SECTIONS: MenuSection[] = [
  {
    id: "tandoor",
    name: "Clay Oven & Starters",
    description: "Sizzling Paneer, Tandoori & Chaap tikkas",
    image: PANEER_TIKKA_IMG,
    categories: ["starters", "tandoori", "chaap"]
  },
  {
    id: "curries",
    name: "Royal Curries & Classics",
    description: "Butter Paneer & slow-cooked traditional dals",
    image: "https://images.unsplash.com/photo-1626132647523-66f5bf380027?auto=format&fit=crop&q=80&w=600",
    categories: ["paneer", "classics"]
  },
  {
    id: "fusion",
    name: "Chinese & Momos",
    description: "Gourmet steamed momos & wok-tossed noodles",
    image: "https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&q=80&w=600",
    categories: ["momos", "noodles", "chinese"]
  },
  {
    id: "platters",
    name: "Signature Feasts",
    description: "Grand sharing platters & family combos",
    image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&q=80&w=600",
    categories: ["platters"]
  }
];

export default function Menu() {
  const [menuViewMode, setMenuViewMode] = useState<"digital" | "physical">("digital");
  const [activePhysicalIndex, setActivePhysicalIndex] = useState<number | null>(null);
  const [zoomScale, setZoomScale] = useState<number>(1);
  const [selectedSection, setSelectedSection] = useState<string>("all");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [isSpicyOnly, setIsSpicyOnly] = useState<boolean>(false);

  // Filter categories to only key ones within active section (if any is active)
  const visibleCategories = useMemo(() => {
    if (selectedSection === "all") return MENU_CATEGORIES;
    const activeSec = SECTIONS.find((s) => s.id === selectedSection);
    return activeSec
      ? MENU_CATEGORIES.filter((cat) => activeSec.categories.includes(cat.id))
      : MENU_CATEGORIES;
  }, [selectedSection]);

  // Sync category selection on section change
  const handleSectionClick = (sectionId: string) => {
    if (selectedSection === sectionId) {
      setSelectedSection("all");
      setSelectedCategory("all");
    } else {
      setSelectedSection(sectionId);
      setSelectedCategory("all"); // Default to showing all inside this list
    }
  };

  // Sync section highlight when a category tab is clicked
  const handleCategoryClick = (catId: string) => {
    if (catId === "all") {
      setSelectedCategory("all");
      setSelectedSection("all");
    } else {
      setSelectedCategory(catId);
      const parentSec = SECTIONS.find((sec) => sec.categories.includes(catId));
      if (parentSec) {
        setSelectedSection(parentSec.id);
      }
    }
  };

  // Filter items based on selected section, category, search item and toggles
  const filteredItems = useMemo(() => {
    return MENU_ITEMS.filter((item) => {
      // 1. Match selected Section
      if (selectedSection !== "all") {
        const sec = SECTIONS.find((s) => s.id === selectedSection);
        if (sec && !sec.categories.includes(item.category)) {
          return false;
        }
      }

      // 2. Match selected Category
      if (selectedCategory !== "all" && item.category !== selectedCategory) {
        return false;
      }

      // 3. Match Search Query
      const matchSearch =
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase());
      if (!matchSearch) return false;

      // 4. Match Spicy toggle
      const matchSpicy = !isSpicyOnly || (item.spiceLevel !== undefined && item.spiceLevel > 1);
      if (!matchSpicy) return false;

      return true;
    });
  }, [selectedSection, selectedCategory, searchQuery, isSpicyOnly]);

  const renderSpice = (level: number | undefined) => {
    if (!level) return null;
    return (
      <span className="flex items-center gap-0.5 text-red-500" title={`Spice Level: ${level}/3`}>
        {Array.from({ length: level }).map((_, i) => (
          <Flame key={i} size={13} className="fill-red-500 h-3.5 w-3.5" />
        ))}
      </span>
    );
  };

  return (
    <section id="menu" className="py-24 bg-stone-900/45 relative border-y border-stone-900/60">
      {/* Texture Background */}
      <div className="absolute inset-0 opacity-[0.02] mix-blend-overlay bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Title block */}
        <div className="text-center mb-16">
          <span className="text-amber-500 text-xs sm:text-sm font-sans font-medium tracking-[0.25em] uppercase block mb-3">
            Pure Vegetarian Wonders
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-stone-100 font-normal tracking-tight">
            Explore Our <span className="italic text-amber-400">Delux Menu</span>
          </h2>
          <div className="w-16 h-0.5 bg-amber-500 mx-auto mt-4 mb-8" />
          
          {/* Switcher Option Bar */}
          <div className="flex justify-center mb-10" id="menu-view-switcher-outer">
            <div className="inline-flex p-1 bg-stone-950 border border-stone-850 rounded-full shadow-2xl relative select-none" id="menu-view-switcher">
              <button
                onClick={() => setMenuViewMode("digital")}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-[10px] sm:text-xs font-serif uppercase tracking-widest transition-all cursor-pointer outline-none ${
                  menuViewMode === "digital"
                    ? "bg-amber-500 text-stone-950 font-bold shadow-md"
                    : "text-stone-400 hover:text-stone-200"
                }`}
                id="view-switcher-digital"
              >
                <Grid size={12} />
                <span>Digital Interactive Menu</span>
              </button>
              <button
                onClick={() => setMenuViewMode("physical")}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-[10px] sm:text-xs font-serif uppercase tracking-widest transition-all cursor-pointer outline-none ${
                  menuViewMode === "physical"
                    ? "bg-amber-500 text-stone-950 font-bold shadow-md"
                    : "text-stone-400 hover:text-stone-200"
                }`}
                id="view-switcher-physical"
              >
                <BookOpen size={12} />
                <span>Original Printed Book</span>
              </button>
            </div>
          </div>

          <p className="text-stone-400 text-xs sm:text-sm max-w-xl mx-auto leading-relaxed">
            {menuViewMode === "digital" 
              ? "From our sizzling clay ovens to the high-heat fire of Chinese woks, each item is crafted with premium vegetarian ingredients."
              : "Discover the authentic printed menu book of The Local House Naraingarh. Browse high-resolution pages of our complete physical menu binder below and tap to expand and read details."
            }
          </p>
        </div>

        {menuViewMode === "digital" ? (
          <>
            {/* 1. Luxurious Four Sections Visual Menu Bar */}
        <div className="mb-10" id="visual-sections-menubar">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 mb-6">
            <div className="text-center sm:text-left">
              <h3 className="font-serif text-stone-200 text-base sm:text-lg tracking-wider font-semibold">
                Deluxe Gastronomic Sections
              </h3>
              <p className="text-stone-400 text-[11px] sm:text-xs mt-0.5 font-sans">
                Select from our four flagship culinary divisions with crafted specialty visual cards
              </p>
            </div>
            {selectedSection !== "all" && (
              <button
                onClick={() => {
                  setSelectedSection("all");
                  setSelectedCategory("all");
                }}
                className="text-[10px] tracking-widest text-amber-500 hover:text-amber-400 transition-colors uppercase font-serif border border-amber-500/30 bg-amber-500/10 px-4 py-1.5 rounded-full cursor-pointer"
              >
                Reset to Full Menu
              </button>
            )}
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4" id="sections-photo-cards-grid">
            {SECTIONS.map((sec) => {
              const isActive = selectedSection === sec.id;
              return (
                <button
                  key={sec.id}
                  onClick={() => handleSectionClick(sec.id)}
                  className={`relative overflow-hidden h-28 sm:h-32 rounded-xs border group text-left transition-all duration-500 flex flex-col justify-end p-4 cursor-pointer outline-none ${
                    isActive
                      ? "border-amber-500 shadow-xl shadow-amber-500/10 ring-1 ring-amber-500/30 scale-[1.02]"
                      : "border-stone-850 hover:border-amber-500/30 hover:scale-[1.01]"
                  }`}
                  id={`section-photo-card-${sec.id}`}
                >
                  <img
                    src={sec.image}
                    alt={sec.name}
                    referrerPolicy="no-referrer"
                    className={`absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110 ${
                      isActive ? "scale-105 saturate-[1.10]" : "opacity-80 saturate-[0.80] group-hover:opacity-95"
                    }`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/65 to-transparent opacity-95 group-hover:opacity-90 transition-opacity" />
                  
                  {isActive && (
                    <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-amber-400 to-amber-600" />
                  )}

                  <div className="relative z-10 w-full">
                    <span className="text-[9px] tracking-[0.2em] font-sans font-bold uppercase text-amber-500 block mb-1">
                      {isActive ? "● Active Section" : "Explore"}
                    </span>
                    <h4 className="font-serif text-stone-100 text-xs sm:text-sm font-medium leading-tight group-hover:text-amber-300 transition-colors">
                      {sec.name}
                    </h4>
                    <p className="text-[10px] text-stone-400 mt-0.5 line-clamp-1 group-hover:text-stone-300 font-sans leading-relaxed">
                      {sec.description}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Controls container */}
        <div className="mb-12 space-y-6" id="menu-interface-controls">
          {/* Search and Filters bar */}
          <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 bg-stone-900 border border-stone-850 p-4 rounded-xs shadow-lg">
            {/* Search field */}
            <div className="relative flex-1">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-500" size={18} />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search favorite dishes (e.g. Paneer, Chaap, Noodles...)"
                className="w-full bg-stone-950/80 border border-stone-800 focus:border-amber-500/50 text-stone-200 text-xs sm:text-sm pl-10 pr-4 py-2.5 rounded-xs outline-none transition-colors"
                id="menu-search-input"
              />
            </div>

            {/* Filter Toggle Buttons */}
            <div className="flex items-center gap-4 flex-wrap" id="menu-search-filters">
              <label className="flex items-center gap-2 text-stone-300 text-xs sm:text-sm cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={isSpicyOnly}
                  onChange={(e) => setIsSpicyOnly(e.target.checked)}
                  className="rounded-xs bg-stone-950 border-stone-800 text-amber-500 focus:ring-amber-500/20"
                />
                <span className="flex items-center gap-1">
                  <Flame size={14} className="text-red-500" />
                  Spicy Dishes Only
                </span>
              </label>

              <button
                onClick={() => {
                  setSearchQuery("");
                  setIsSpicyOnly(false);
                  setSelectedCategory("all");
                  setSelectedSection("all");
                }}
                className="text-stone-500 hover:text-amber-500 text-xs transition-colors tracking-wide underline"
              >
                Clear Filters
              </button>
            </div>
          </div>

          {/* Categories Tab Bar */}
          <div className="overflow-x-auto pb-2 scrollbar-thin scrollbar-thumb-stone-800" id="category-scroller">
            <div className="flex items-center space-x-3 pr-4">
              <button
                onClick={() => handleCategoryClick("all")}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-serif uppercase tracking-widest transition-all shrink-0 border cursor-pointer ${
                  selectedCategory === "all"
                    ? "bg-amber-500 text-stone-950 border-amber-500 font-bold"
                    : "bg-stone-900 text-stone-300 border-stone-800 hover:border-amber-500/30 hover:text-amber-400"
                }`}
                id="category-tab-all"
              >
                <span>
                  {selectedSection === "all"
                    ? "All Collections"
                    : `All ${SECTIONS.find((s) => s.id === selectedSection)?.name}`}
                </span>
              </button>

              {visibleCategories.map((cat) => {
                const Icon = iconMap[cat.icon] || Grid;
                return (
                  <button
                    key={cat.id}
                    onClick={() => handleCategoryClick(cat.id)}
                    className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-serif uppercase tracking-widest transition-all shrink-0 border cursor-pointer ${
                      selectedCategory === cat.id
                        ? "bg-amber-500 text-stone-950 border-amber-500 font-bold"
                        : "bg-stone-900 text-stone-300 border-stone-800 hover:border-amber-500/30 hover:text-amber-400"
                    }`}
                    id={`category-tab-${cat.id}`}
                  >
                    <Icon size={13} />
                    <span>{cat.name}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Menu Grid */}
        {filteredItems.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 relative" id="menu-items-grid">
            {filteredItems.map((item) => (
              <div
                key={item.id}
                className="bg-stone-950/70 border border-stone-900 hover:border-amber-500/20 p-6 rounded-xs transition-all duration-300 group flex flex-col justify-between"
                id={`menu-item-card-${item.id}`}
              >
                <div>
                  {/* Header Row */}
                  <div className="flex items-start justify-between gap-4 mb-3">
                    <div className="flex flex-col gap-1.5">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="font-serif text-stone-100 text-lg group-hover:text-amber-400 transition-colors font-medium">
                          {item.name}
                        </h3>
                        {/* Veg Green Box Indicator */}
                        <span className="w-3.5 h-3.5 border border-green-600 flex items-center justify-center p-[2px] rounded-xs" title="100% Pure Vegetarian">
                          <span className="w-1.5 h-1.5 bg-green-600 rounded-full" />
                        </span>
                        {item.tag && (
                          <span className="bg-amber-500/10 border border-amber-500/30 text-amber-400 text-[9px] uppercase tracking-wider px-2 py-0.5 rounded-full">
                            {item.tag}
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-stone-500 text-[10px] uppercase tracking-widest font-sans">
                          {MENU_CATEGORIES.find((cat) => cat.id === item.category)?.name || item.category}
                        </span>
                        {renderSpice(item.spiceLevel)}
                      </div>
                    </div>

                    <div className="text-right">
                      <span className="font-mono text-amber-500 font-bold text-lg">
                        ₹{item.price}
                      </span>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-stone-400 text-xs sm:text-sm leading-relaxed mb-4 font-sans max-w-xl">
                    {item.description}
                  </p>
                </div>

                {/* Card Footer controls */}
                <div className="pt-3 border-t border-stone-900/60 flex items-center justify-between text-[11px] text-stone-500">
                  <span className="flex items-center gap-1 font-mono">
                    <Check size={11} className="text-amber-500" />
                    Premium Ingredients
                  </span>
                  <span>100% trans-fat free</span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16 bg-stone-950/20 border border-stone-900 rounded-xs" id="menu-empty-state">
            <AlertCircle size={32} className="text-amber-500/60 mx-auto mb-3" />
            <p className="text-stone-300 font-serif text-lg">No dishes found matching your selection.</p>
            <p className="text-stone-500 text-xs sm:text-sm mt-1">Try resetting the filters or typing a different search phrase.</p>
            <button
              onClick={() => {
                setSearchQuery("");
                setIsSpicyOnly(false);
                setSelectedCategory("all");
              }}
              className="mt-4 px-4 py-2 bg-stone-900 hover:bg-stone-850 text-amber-500 font-serif text-xs uppercase tracking-widest border border-stone-800 rounded-xs transition-all"
            >
              Reset All Checks
            </button>
          </div>
        )}
          </>
        ) : (
          <div className="space-y-12 animate-fade-in" id="physical-menu-view">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6" id="physical-menu-grid">
              {PHYSICAL_MENU_PAGES.map((page, index) => (
                <div
                  key={page.id}
                  onClick={() => {
                    setActivePhysicalIndex(index);
                    setZoomScale(1);
                  }}
                  className="group bg-stone-950/80 border border-stone-850 hover:border-amber-500/40 p-4 rounded-sm flex flex-col justify-between transition-all duration-300 shadow-xl cursor-pointer hover:scale-[1.015] relative overflow-hidden"
                  id={`physical-menu-card-${page.id}`}
                >
                  <div>
                    {/* Page Thumbnail with view badge */}
                    <div className="aspect-[3/4] rounded-xs overflow-hidden relative border border-stone-900 mb-4 bg-stone-900">
                      <img
                        src={page.url}
                        alt={page.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 select-none filter brightness-[0.85] group-hover:brightness-100"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-transparent to-transparent opacity-60" />
                      
                      {/* Action hover trigger button overlay */}
                      <div className="absolute inset-0 bg-stone-950/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                        <div className="w-10 h-10 bg-amber-500 text-stone-950 rounded-full flex items-center justify-center shadow-lg transform translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                          <ZoomIn size={16} />
                        </div>
                      </div>

                      {/* Top Corner Page Ribbon */}
                      <span className="absolute top-2.5 left-2.5 bg-stone-950/90 backdrop-blur-md border border-stone-850 text-[9px] uppercase font-mono tracking-widest text-[#FFB000] px-2.5 py-0.5 rounded-xs font-bold">
                        Page {index + 1}
                      </span>
                    </div>

                    <h4 className="font-serif text-stone-100 text-sm tracking-wide font-semibold group-hover:text-amber-400 transition-colors">
                      {page.title}
                    </h4>
                    <p className="text-stone-400 text-[11px] sm:text-xs mt-1.5 leading-relaxed font-sans line-clamp-2">
                      {page.description}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-stone-900 flex items-center justify-between text-[11px] text-stone-500 font-sans">
                    <span className="flex items-center gap-1.5 text-amber-500 font-serif uppercase tracking-widest font-bold">
                      <Eye size={11} />
                      View High-Res
                    </span>
                    <span className="font-mono text-[10px]">Page {index + 1}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Fullscreen Lightbox Modal for Physical Scanned Book Pages */}
        {activePhysicalIndex !== null && (
          <div
            className="fixed inset-0 z-[9999] bg-stone-950/98 backdrop-blur-md flex flex-col"
            id="physical-menu-lightbox"
            role="dialog"
            aria-modal="true"
          >
            {/* Header controls bar */}
            <div className="p-4 sm:p-5 bg-stone-950/80 border-b border-stone-900 flex items-center justify-between z-20">
              <div>
                <span className="text-[10px] tracking-widest text-amber-500 font-mono uppercase font-bold block mb-0.5">
                  The Local House menu Book • {activePhysicalIndex + 1} of {PHYSICAL_MENU_PAGES.length}
                </span>
                <h3 className="text-stone-100 font-serif text-sm sm:text-base md:text-lg font-normal">
                  {PHYSICAL_MENU_PAGES[activePhysicalIndex].title}
                </h3>
              </div>
              
              <div className="flex items-center gap-2">
                {/* Zoom utilities */}
                <div className="flex items-center bg-stone-900/90 rounded-xs border border-stone-850 p-0.5 mr-2">
                  <button
                    onClick={() => setZoomScale(prev => Math.max(0.5, prev - 0.25))}
                    className="p-1.5 text-stone-400 hover:text-white rounded-xs transition-colors hover:bg-stone-800"
                    title="Zoom Out"
                  >
                    <span className="text-xs font-mono font-bold">-</span>
                  </button>
                  <span className="px-2 font-mono text-[10px] text-stone-300 select-none">
                    {Math.round(zoomScale * 100)}%
                  </span>
                  <button
                    onClick={() => setZoomScale(prev => Math.min(3, prev + 0.25))}
                    className="p-1.5 text-stone-400 hover:text-white rounded-xs transition-colors hover:bg-stone-800"
                    title="Zoom In"
                  >
                    <span className="text-xs font-mono font-bold">+</span>
                  </button>
                </div>

                {/* Close Button */}
                <button
                  onClick={() => {
                    setActivePhysicalIndex(null);
                    setZoomScale(1);
                  }}
                  className="w-9 h-9 rounded-full bg-stone-900 hover:bg-stone-850 text-stone-400 hover:text-white flex items-center justify-center transition-colors shadow-lg cursor-pointer"
                  title="Close Menu Book"
                >
                  <X size={16} />
                </button>
              </div>
            </div>

            {/* Main Interactive Stage */}
            <div className="flex-1 relative flex items-center justify-center p-4 min-h-0 select-none overflow-hidden bg-stone-950/60">
              {/* Navigate Left Button */}
              <button
                onClick={() => {
                  setActivePhysicalIndex(prev => prev !== null ? (prev === 0 ? PHYSICAL_MENU_PAGES.length - 1 : prev - 1) : null);
                  setZoomScale(1);
                }}
                className="absolute left-4 z-10 w-11 h-11 rounded-full bg-stone-900/80 hover:bg-amber-500 border border-stone-850 text-stone-300 hover:text-stone-950 flex items-center justify-center shadow-2xl transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer"
                title="Previous Page"
              >
                <ChevronLeft size={20} />
              </button>

              {/* Lightbox Scanned Page Wrapper */}
              <div 
                className="w-full h-full max-w-4xl max-h-[80vh] flex items-center justify-center overflow-auto scrollbar-thin scrollbar-thumb-stone-800"
                id="lightbox-scrolled-stage"
              >
                <img
                  src={PHYSICAL_MENU_PAGES[activePhysicalIndex].url}
                  alt={PHYSICAL_MENU_PAGES[activePhysicalIndex].title}
                  referrerPolicy="no-referrer"
                  style={{ transform: `scale(${zoomScale})` }}
                  className="max-w-full max-h-full object-contain rounded-xs shadow-2xl transition-transform duration-250 border border-stone-900 bg-stone-900 select-none"
                />
              </div>

              {/* Navigate Right Button */}
              <button
                onClick={() => {
                  setActivePhysicalIndex(prev => prev !== null ? (prev === PHYSICAL_MENU_PAGES.length - 1 ? 0 : prev + 1) : null);
                  setZoomScale(1);
                }}
                className="absolute right-4 z-10 w-11 h-11 rounded-full bg-stone-900/80 hover:bg-amber-500 border border-stone-850 text-stone-300 hover:text-stone-950 flex items-center justify-center shadow-2xl transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer"
                title="Next Page"
              >
                <ChevronRight size={20} />
              </button>
            </div>

            {/* Bottom metadata drawer */}
            <div className="p-4 bg-stone-950 border-t border-stone-900/60 text-center text-xs text-stone-400 flex flex-col sm:flex-row sm:items-center justify-between gap-4 z-20">
              <span className="font-serif italic text-amber-500/80 text-center sm:text-left text-xs">
                "{PHYSICAL_MENU_PAGES[activePhysicalIndex].description}"
              </span>
              <span className="text-[10px] uppercase font-mono tracking-wider text-stone-500">
                PRO TIP: Use +/- or double-click to scale. Press Esc or Swipe to exit.
              </span>
            </div>
          </div>
        )}

        {/* Elegant footers */}
        <div className="mt-16 text-center border-t border-stone-850 pt-8" id="menu-disclaimer">
          <p className="text-stone-500 text-xs tracking-wider uppercase leading-loose">
            • Note: Any item can be tailor-made for specific Jain dining preferences (without onion & garlic). <br />
            • Let your server know if you have any severe nut, peanut, or dairy allergies before order placement.
          </p>
        </div>
      </div>
    </section>
  );
}

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { GALLERY_ITEMS, HERO_AMBIANCE_IMG } from "../data";
import { GalleryItem } from "../types";
import { Eye, X, ChevronLeft, ChevronRight, Minimize, Compass } from "lucide-react";

export default function Gallery() {
  const [selectedFilter, setSelectedFilter] = useState<string>("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filters = [
    { label: "Full Portfolio", key: "all" },
    { label: "Gastronomy", key: "culinary" },
    { label: "Luxury Ambience", key: "ambience" },
    { label: "Celebration Spaces", key: "gatherings" }
  ];

  const filteredItems = GALLERY_ITEMS.filter((item) => {
    return selectedFilter === "all" || item.category === selectedFilter;
  });

  const handleOpenLightbox = (itemUniqueId: string) => {
    const originalIndex = GALLERY_ITEMS.findIndex((item) => item.id === itemUniqueId);
    if (originalIndex !== -1) {
      setLightboxIndex(originalIndex);
    }
  };

  const handleCloseLightbox = () => {
    setLightboxIndex(null);
  };

  const handlePrevImage = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex((prev) => (prev === 0 ? GALLERY_ITEMS.length - 1 : prev! - 1));
    }
  };

  const handleNextImage = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex((prev) => (prev === GALLERY_ITEMS.length - 1 ? 0 : prev! + 1));
    }
  };

  return (
    <section id="gallery" className="py-24 bg-stone-900/40 border-y border-stone-850 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Title block */}
        <div className="text-center mb-16">
          <span className="text-amber-500 text-xs sm:text-sm font-sans font-medium tracking-[0.25em] uppercase block mb-3">
            Aesthetic Visuals
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-stone-100 font-normal tracking-tight">
            The Local House <span className="italic text-amber-400">Atmosphere</span>
          </h2>
          <div className="w-16 h-0.5 bg-amber-500 mx-auto mt-4" />
          <p className="text-stone-400 mt-4 text-xs sm:text-sm max-w-xl mx-auto">
            Take a virtual tour through our premium spaces, perfectly styled tables, and artistically plated, 100% vegetarian culinary dishes.
          </p>
        </div>

        {/* Filter Navigation Tabs */}
        <div className="flex justify-center flex-wrap gap-2 sm:gap-4 mb-12" id="gallery-navigation-tabs">
          {filters.map((filter) => (
            <button
              key={filter.key}
              onClick={() => setSelectedFilter(filter.key)}
              className={`px-5 py-2 rounded-full border text-xs font-serif uppercase tracking-widest transition-all ${
                selectedFilter === filter.key
                  ? "bg-amber-500 text-stone-950 border-amber-500 font-bold"
                  : "bg-stone-900/60 border-stone-800 text-stone-300 hover:border-amber-500/30 hover:text-amber-400"
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>

        {/* 360° Immersive Virtual Tour Section */}
        <div className="mb-16 bg-stone-950 border border-stone-850 p-6 sm:p-8 rounded-sm shadow-2xl relative overflow-hidden" id="gallery-360-container">
          {/* Subtle Ambient Decorative Glowing Lights */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/[0.02] blur-3xl rounded-full pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-amber-500/[0.015] blur-3xl rounded-full pointer-events-none" />
          
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8 border-b border-stone-900 pb-6">
            <div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-550/10 border border-amber-500/25 text-[10px] uppercase tracking-widest text-[#FFB000] rounded-xs font-mono mb-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
                Live 360° Virtual Showcases
              </span>
              <h3 className="text-xl sm:text-2xl font-serif text-stone-100 font-normal">
                Immersive <span className="italic text-amber-400">Street View & Interior Tour</span>
              </h3>
              <p className="text-stone-400 text-xs sm:text-sm mt-1.5 max-w-2xl leading-relaxed">
                Step inside Naraingarh's royal fine dining oasis. Tap a workspace below to virtually walk through our designer seating halls, exquisite ceiling arches, and custom warm lit lounge tables.
              </p>
            </div>
            
            <div className="shrink-0 flex items-center gap-2 px-3 py-1.5 bg-stone-900/65 border border-stone-850 rounded-xs">
              <div className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </div>
              <span className="text-[10px] sm:text-xs uppercase tracking-widest font-mono text-stone-400 font-bold">Sphere Feed Active</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6" id="gallery-360-card-grid">
            {/* 360 View Card 1 */}
            <a
              href="https://www.google.com/local/place/fid/0x390fa7b6036fba5d:0x96ad837017caa6d/photosphere?iu=https://streetviewpixels-pa.googleapis.com/v1/thumbnail?panoid%3DUoip1Bg-qWiXCI3FEBDBjQ%26cb_client%3Dlu.gallery.gps%26w%3D160%26h%3D106%26yaw%3D237.29912%26pitch%3D0%26thumbfov%3D100&ik=CAISFlVvaXAxQmctcVdpWENJM0ZFQkRCalE%3D"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative h-60 sm:h-64 rounded-sm border border-stone-850 hover:border-amber-500/40 bg-stone-950 overflow-hidden flex flex-col justify-end p-6 transition-all duration-500 shadow-xl"
              id="gallery-360-card-1"
            >
              {/* Cover Image Background - Removed as requested */}
              <div className="absolute inset-0 z-0">
                <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-900/30 to-stone-950" />
              </div>

              {/* Technical Compass overlay with clean styling */}
              <div className="absolute top-4 right-4 text-white/5 group-hover:text-amber-500/10 group-hover:rotate-45 transition-all duration-1000 z-10">
                <Compass size={96} strokeWidth={1} />
              </div>

              {/* 360 Location Identifier Badge */}
              <div className="absolute top-4 left-4 bg-stone-950/90 backdrop-blur-md border border-stone-850 px-2.5 py-1 rounded-xs flex items-center gap-2 z-10 group-hover:border-amber-500/30 transition-colors">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
                <span className="text-[10px] uppercase font-mono tracking-wider text-amber-400 font-bold">1. Inner Seating Lounge</span>
              </div>

              <div className="relative z-10">
                <div className="mt-4 flex items-center gap-2 text-xs font-serif text-[#FFB000] hover:text-white uppercase tracking-widest font-bold">
                  <span>Launch 360° Photosphere</span>
                  <div className="w-5 h-5 rounded-full bg-amber-500/15 flex items-center justify-center text-[#FFB000]">
                    <Compass size={11} className="transition-transform group-hover:rotate-45" />
                  </div>
                </div>
              </div>
            </a>

            {/* 360 View Card 2 */}
            <a
              href="https://www.google.com/local/place/fid/0x390fa7b6036fba5d:0x96ad837017caa6d/photosphere?iu=https://streetviewpixels-pa.googleapis.com/v1/thumbnail?panoid%3DUoip1Bg-qWiXCI3FEBDBjQ%26cb_client%3Dlu.gallery.gps%26w%3D160%26h%3D106%26yaw%3D237.29912%26pitch%3D0%26thumbfov%3D100&ik=CAISFlVvaXAxQmctcVdpWENJM0ZFQkRCalE%3D"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative h-60 sm:h-64 rounded-sm border border-stone-850 hover:border-amber-500/40 bg-stone-950 overflow-hidden flex flex-col justify-end p-6 transition-all duration-500 shadow-xl"
              id="gallery-360-card-2"
            >
              {/* Cover Image Background */}
              <div className="absolute inset-0 z-0">
                <img
                  src={HERO_AMBIANCE_IMG}
                  alt="360 View - Panorama View Entrance"
                  className="w-full h-full object-cover filter brightness-[0.35] group-hover:brightness-[0.25] group-hover:scale-102 transition-all duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/30 to-transparent" />
              </div>

              {/* Technical Compass overlay with clean styling */}
              <div className="absolute top-4 right-4 text-white/5 group-hover:text-amber-500/10 group-hover:rotate-45 transition-all duration-1000 z-10">
                <Compass size={96} strokeWidth={1} />
              </div>

              {/* 360 Location Identifier Badge */}
              <div className="absolute top-4 left-4 bg-stone-950/90 backdrop-blur-md border border-stone-850 px-2.5 py-1 rounded-xs flex items-center gap-2 z-10 group-hover:border-amber-500/30 transition-colors">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
                <span className="text-[10px] uppercase font-mono tracking-wider text-amber-400 font-bold">2. Entry Walkway View</span>
              </div>

              <div className="relative z-10">
                <h4 className="font-serif text-lg sm:text-xl text-stone-100 group-hover:text-amber-400 transition-colors">
                  Front entrance & Lobby
                </h4>
                <p className="text-stone-400 text-xs mt-1.5 leading-relaxed max-w-sm">
                  View our gorgeous street facade, main glass lobby entrance, and welcoming pathways that invite guests for supreme warmth.
                </p>
                <div className="mt-4 flex items-center gap-2 text-xs font-serif text-[#FFB000] hover:text-white uppercase tracking-widest font-bold">
                  <span>Launch 360° Photosphere</span>
                  <div className="w-5 h-5 rounded-full bg-amber-500/15 flex items-center justify-center text-[#FFB000]">
                    <Compass size={11} className="transition-transform group-hover:rotate-45" />
                  </div>
                </div>
              </div>
            </a>
          </div>
        </div>

        {/* Masonry or Grid Layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6" id="gallery-images-grid">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={() => handleOpenLightbox(item.id)}
              className="group cursor-pointer relative overflow-hidden bg-stone-950 border border-stone-850 p-2 rounded-sm shadow-xl aspect-[4/3] flex flex-col transition-all duration-500"
              id={`gallery-item-${item.id}`}
            >
              <div className="relative w-full h-full overflow-hidden rounded-xs">
                {/* Standard responsive high res image tag with no referrer policy */}
                <img
                  src={item.url}
                  alt={item.title}
                  className="w-full h-full object-cover filter brightness-85 group-hover:brightness-100 group-hover:scale-105 transition-all duration-750"
                  referrerPolicy="no-referrer"
                />

                {/* Luxurious overlay design styling */}
                <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5" />

                {/* Always-on caption at the bottom of the card for editorial elegance */}
                <div className="absolute bottom-3 left-3 right-3 bg-stone-950/80 backdrop-blur-xs border border-stone-850 px-3 py-2 rounded-xs flex items-center justify-between group-hover:border-amber-500/30 transition-colors">
                  <span className="font-serif text-xs text-stone-200 group-hover:text-amber-400 transition-colors truncate">
                    {item.title}
                  </span>
                  <div className="w-6 h-6 bg-amber-500/15 group-hover:bg-amber-500 rounded-full flex items-center justify-center text-amber-500 group-hover:text-stone-950 transition-all shrink-0 ml-2">
                    <Eye size={12} />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Lightbox Modal overlay */}
        {lightboxIndex !== null && (
          <div
            className="fixed inset-0 bg-stone-950/98 backdrop-blur-md z-55 flex items-center justify-center p-4 sm:p-6"
            id="gallery-lightbox-modal"
          >
            {/* Close Button */}
            <button
              onClick={handleCloseLightbox}
              className="absolute top-6 right-6 p-2 rounded-full bg-stone-900 border border-stone-800 text-stone-300 hover:text-amber-500 transition-colors cursor-pointer"
              title="Close View"
            >
              <X size={20} />
            </button>

            {/* Left Nav Button */}
            <button
              onClick={handlePrevImage}
              className="absolute left-4 p-3 rounded-full bg-stone-900/60 border border-stone-800 text-stone-200 hover:text-amber-500 transition-all cursor-pointer hidden md:flex"
              title="Previous Photo"
            >
              <ChevronLeft size={24} />
            </button>

            {/* Central Slide Container */}
            <div className="max-w-4xl max-h-[80vh] w-full flex flex-col items-center">
              <img
                src={GALLERY_ITEMS[lightboxIndex].url}
                alt={GALLERY_ITEMS[lightboxIndex].title}
                className="max-h-[70vh] max-w-full rounded-sm object-contain border border-stone-850"
                referrerPolicy="no-referrer"
              />

              {/* Lightbox Caption */}
              <div className="mt-4 text-center">
                <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-amber-500">
                  Category: {GALLERY_ITEMS[lightboxIndex].category}
                </span>
                <p className="font-serif text-stone-200 text-base sm:text-lg mt-1">
                  {GALLERY_ITEMS[lightboxIndex].title}
                </p>
                <p className="text-stone-500 text-xs mt-1">
                  Photo {lightboxIndex + 1} of {GALLERY_ITEMS.length}
                </p>
              </div>
            </div>

            {/* Right Nav Button */}
            <button
              onClick={handleNextImage}
              className="absolute right-4 p-3 rounded-full bg-stone-900/60 border border-stone-800 text-stone-200 hover:text-amber-500 transition-all cursor-pointer hidden md:flex"
              title="Next Photo"
            >
              <ChevronRight size={24} />
            </button>

            {/* Mobile Swipe assistance instruction */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-4 md:hidden">
              <button
                onClick={handlePrevImage}
                className="px-3 py-1.5 bg-stone-900 border border-stone-800 text-stone-300 rounded-sm text-xs"
              >
                Prev
              </button>
              <button
                onClick={handleNextImage}
                className="px-3 py-1.5 bg-stone-900 border border-stone-800 text-stone-300 rounded-sm text-xs"
              >
                Next
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

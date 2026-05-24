/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { SIGNATURE_DISHES } from "../data";
import { Sparkles, Medal, Award, Eye, Utensils } from "lucide-react";

export default function SignatureDishes() {
  const [activeTab, setActiveTab] = useState<number>(0);

  return (
    <section id="signatures" className="py-24 bg-stone-950 relative overflow-hidden">
      {/* Editorial Watermark */}
      <div className="absolute right-10 top-20 text-[120px] font-serif text-amber-500/[0.01] uppercase tracking-widest font-bold select-none pointer-events-none">
        CHEF COUTURE
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Title block */}
        <div className="text-center mb-16">
          <span className="text-amber-500 text-xs sm:text-sm font-sans font-medium tracking-[0.25em] uppercase block mb-3">
            Gourmet Masterpieces
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-stone-100 font-normal tracking-tight">
            The Chef's <span className="italic text-amber-400">Signature Gallery</span>
          </h2>
          <div className="w-16 h-0.5 bg-amber-500 mx-auto mt-4" />
          <p className="text-stone-400 mt-4 text-xs sm:text-sm max-w-xl mx-auto">
            Each recipe representing a lifetime of dedication, selected by our Lead Chef to deliver flavor euphoria.
          </p>
        </div>

        {/* Dynamic Display Layout: Main Showcase & Side Selector */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center" id="signature-display-showcase">
          {/* Left Column: Side Selector Cards */}
          <div className="lg:col-span-4 space-y-4 order-2 lg:order-1" id="signature-list-menu">
            {SIGNATURE_DISHES.map((dish, idx) => (
              <div
                key={dish.id}
                onClick={() => setActiveTab(idx)}
                className={`p-5 rounded-xs border transition-all duration-300 cursor-pointer text-left ${
                  activeTab === idx
                    ? "bg-stone-900 border-amber-500/50 shadow-md shadow-amber-500/[0.02]"
                    : "bg-stone-900/40 border-stone-900 hover:bg-stone-900/80 hover:border-stone-800"
                }`}
                id={`signature-selector-${idx}`}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[10px] font-mono tracking-widest uppercase text-amber-500">
                    Signature #{idx + 1}
                  </span>
                  <span className="font-mono text-xs text-stone-400 font-semibold">₹{dish.price}</span>
                </div>
                <h3
                  className={`font-serif text-base font-semibold transition-colors ${
                    activeTab === idx ? "text-amber-400" : "text-stone-200"
                  }`}
                >
                  {dish.name}
                </h3>
                <p className="text-stone-450 text-[11px] font-sans line-clamp-1 mt-1">
                  {dish.description}
                </p>
              </div>
            ))}
          </div>

          {/* Right Column: Hero Showcase Frame */}
          <div className="lg:col-span-8 order-1 lg:order-2" id="signature-hero-display">
            {SIGNATURE_DISHES.map((dish, idx) => {
              if (idx !== activeTab) return null;
              return (
                <div
                  key={dish.id}
                  className="bg-stone-900 border border-stone-850 p-6 sm:p-8 rounded-sm shadow-2xl relative transition-all duration-500 animate-[fadeIn_0.5s_ease-out]"
                  id={`signature-hero-card-${dish.id}`}
                >
                  {/* Luxury Badges overlay */}
                  <div className="absolute top-4 right-4 flex items-center gap-2">
                    <span className="px-3 py-1 bg-amber-500/10 border border-amber-500/20 text-amber-400 text-[10px] uppercase font-mono tracking-wider flex items-center gap-1 rounded-full">
                      <Sparkles size={11} />
                      Chef's Choice
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
                    {/* Picture box */}
                    <div className="md:col-span-5 relative" id="signature-card-image-box">
                      <div className="overflow-hidden border border-stone-800 rounded-xs bg-stone-950 aspect-[4/3] relative group">
                        <img
                          src={dish.image}
                          alt={dish.name}
                          className="w-full h-full object-cover object-center filter hover:scale-105 transition-all duration-700"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent opacity-90" />
                        <span className="absolute bottom-3 left-3 text-[10px] font-mono tracking-widest text-stone-300 uppercase flex items-center gap-1 bg-stone-950/80 px-2 py-0.5 rounded-xs border border-stone-800">
                          <Eye size={10} /> Camera Plated
                        </span>
                      </div>
                    </div>

                    {/* Descriptive Details */}
                    <div className="md:col-span-7 text-left space-y-4" id="signature-card-description">
                      <span className="text-xs uppercase tracking-widest text-amber-500 font-mono font-medium block">
                        Featured Selection
                      </span>
                      <h3 className="font-serif text-2xl sm:text-3xl text-stone-100 font-normal leading-tight leading-none">
                        {dish.name}
                      </h3>
                      <p className="text-stone-300 text-sm leading-relaxed font-sans mt-2">
                        {dish.description}
                      </p>

                      {/* Taste profile / Sommelier tasting note */}
                      <div className="bg-stone-950/80 border border-stone-850 p-4 rounded-xs">
                        <div className="flex items-center gap-2 mb-1.5">
                          <Award size={14} className="text-amber-500" />
                          <span className="text-[10px] uppercase tracking-widest text-amber-500 font-serif font-bold">
                            Gastronomic Tasting Note
                          </span>
                        </div>
                        <p className="text-stone-400 text-xs italic leading-relaxed">
                          "{dish.tastingNote}"
                        </p>
                      </div>

                      {/* Quick specifications */}
                      <div className="pt-4 border-t border-stone-850 flex items-center justify-between text-xs text-stone-400 font-mono">
                        <span>Preparation Time: ~20 mins</span>
                        <div className="flex items-center gap-1.5 text-stone-100 font-sans">
                          <span>Price: </span>
                          <span className="text-amber-500 font-bold text-lg">₹{dish.price}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

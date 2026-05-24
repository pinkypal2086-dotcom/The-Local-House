/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { Sparkles, Calendar, Gift, Heart, HelpCircle, Utensils, Music, Smile } from "lucide-react";

export default function Celebrations() {
  const events = [
    {
      id: "kitty",
      title: "Kitty Parties & Social Gatherings",
      desc: "An elegant space for ladies to unwind and chat. Features dedicated mocktail lists, customized bite-sized starters (Momos, Chaap skewers), cozy dining corners, and personalized hosts who ensure immediate service.",
      decor: "High-end fresh floral centerpieces & personalized welcome cards.",
      icon: Smile
    },
    {
      id: "birthday",
      title: "Birthday & Milestone Jubilees",
      desc: "Mark your journey in dramatic grandeur. We provide beautiful balloon decor arrangements, a custom LED lighting setup, dedicated audio playlists, delicious sweet courses, and photo-ready balloon arches.",
      decor: "Luminous color-coordinated backdrops and custom candle clusters.",
      icon: Gift
    },
    {
      id: "family",
      title: "Grand Family Feasts & Reunions",
      desc: "Reunite with your extended family in comfort. Our modular dining structures enable tables of 10 to 45 guests to dining in seamless connection. Serving grand multicuisine platters that bring everyone closer.",
      decor: "Sophisticated satin overlays and matching fine bone-china layouts.",
      icon: Heart
    }
  ];

  return (
    <section id="celebrations" className="py-24 bg-stone-900/40 border-b border-stone-850 relative text-left">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Title Block */}
        <div className="text-center mb-16">
          <span className="text-amber-500 text-xs sm:text-sm font-sans font-medium tracking-[0.25em] uppercase block mb-3">
            Bespoke Planning
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-stone-100 font-normal tracking-tight">
            Curating Elegant <span className="italic text-amber-400">Celebrations</span>
          </h2>
          <div className="w-16 h-0.5 bg-amber-500 mx-auto mt-4" />
          <p className="text-stone-400 mt-4 text-xs sm:text-sm max-w-xl mx-auto text-center">
            Host your precious moments with Naraingarh's premier vegetarian destination. From gourmet banquet menus to custom decors, we plan everything down to absolute perfection.
          </p>
        </div>

        {/* Celebrations Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16" id="celebrations-display-grid">
          {events.map((evt) => {
            const IconComponent = evt.icon;
            return (
              <div
                key={evt.id}
                className="bg-stone-950 border border-stone-900 hover:border-amber-500/20 p-8 rounded-xs relative group flex flex-col justify-between transition-all duration-300"
                id={`celebration-card-${evt.id}`}
              >
                <div>
                  {/* Decorative Icon */}
                  <div className="w-12 h-12 bg-amber-500/10 border border-amber-500/20 text-amber-500 rounded-xs flex items-center justify-center mb-6 group-hover:bg-amber-500 group-hover:text-stone-950 transition-all">
                    <IconComponent size={22} />
                  </div>

                  {/* Body Details */}
                  <h3 className="font-serif text-xl text-stone-100 font-normal mb-3 group-hover:text-amber-400 transition-colors">
                    {evt.title}
                  </h3>
                  <p className="text-stone-450 text-xs sm:text-sm leading-relaxed mb-6">
                    {evt.desc}
                  </p>
                </div>

                {/* Decor & Planning notes */}
                <div className="pt-4 border-t border-stone-900 flex flex-col gap-2.5">
                  <div className="flex items-start gap-2">
                    <Sparkles size={12} className="text-amber-500 mt-0.5 shrink-0" />
                    <span className="text-[11px] text-stone-400">
                      <strong className="text-stone-200">Décor Included:</strong> {evt.decor}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Why choose us banner */}
        <div className="bg-stone-900 border border-stone-850 p-8 rounded-sm shadow-xl flex flex-col md:flex-row items-center justify-between gap-8" id="celebration-cta-banner">
          <div className="space-y-2 text-left">
            <h4 className="font-serif text-lg text-stone-100 font-medium">
              Want a Tailored Celebration Package?
            </h4>
            <p className="text-stone-400 text-xs sm:text-sm max-w-xl">
              Tell us your guest count, dietary preference, and budget targets. Our expert managers will coordinate everything including customized menu cards, fresh flower decorations, and high-quality photography arrangements.
            </p>
          </div>
          <div className="flex items-center gap-4 w-full md:w-auto shrink-0 justify-start sm:justify-center">
            <a
              href="tel:+9991150789"
              className="w-full sm:w-auto text-center px-6 py-3 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-stone-950 font-serif text-xs uppercase tracking-widest font-bold shadow-md rounded-xs transition-colors"
            >
              Configure Event: 99911 50789
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

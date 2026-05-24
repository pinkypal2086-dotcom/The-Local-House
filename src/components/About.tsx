/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { Award, Compass, ShieldCheck, Clock, Users } from "lucide-react";

export default function About() {
  const highlights = [
    {
      icon: Clock,
      title: "6+ Years of Culinary Glory",
      desc: "An established culinary landmark in Naraingarh, serving legendary vegetarian meals with consistent distinction."
    },
    {
      icon: Users,
      title: "Family & Celebration Centered",
      desc: "Designed with generous seating and a warm, grand environment suitable for multi-generational families and group events."
    },
    {
      icon: Compass,
      title: "Premium Local Sourcing",
      desc: "Every paneer batch, seasonal vegetable, and flour sort is fresh, pure, and prepared with severe quality control."
    },
    {
      icon: ShieldCheck,
      title: "100% Pure Vegetarian Values",
      desc: "Commitment to traditional Vedic cleanliness and exquisite multi-cuisine hygiene for ultimate peace of mind."
    }
  ];

  return (
    <section id="about" className="py-24 bg-stone-950 relative overflow-hidden">
      {/* Decorative background vectors */}
      <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-amber-500/[0.01] blur-3xl rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-1/3 h-1/3 bg-amber-500/[0.015] blur-3xl rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Title Block */}
        <div className="text-center mb-16">
          <span className="text-amber-500 text-xs sm:text-sm font-sans font-medium tracking-[0.25em] uppercase block mb-3">
            Our Legacy & Philosophy
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-stone-100 font-normal tracking-tight">
            The Legend of <span className="italic text-amber-400">The Local House</span>
          </h2>
          <div className="w-16 h-0.5 bg-amber-500 mx-auto mt-4" />
        </div>

        {/* Narrative & Visual Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-20" id="about-content-grid">
          {/* Narrative copy */}
          <div className="lg:col-span-7 space-y-6 text-stone-300 text-sm sm:text-base leading-relaxed tracking-wide">
            <h3 className="text-xl sm:text-2xl font-serif text-amber-500 font-light italic mb-4">
              “Naraingarh’s Premier Multi-Cuisine Culinary Landmark”
            </h3>
            <p>
              Nestled gracefully on <strong className="text-stone-100 font-semibold">Chandigarh–Nahan Road</strong>, immediately adjoining the <strong className="text-stone-100 font-semibold">Bank of India</strong> in Naraingarh, 
              The Local House represents the pinnacle of pure-vegetarian fine dining. Over the last 6 years, we have served as the region's preferred gathering oasis—where travelers stop for savory satisfaction, families gather for grand weekend feasts, and partners toast to new milestones.
            </p>
            <p>
              Our vision is simple yet demanding: to extract the deep, complex flavors of classic Indian, robust Tandoori, authentic Chinese, and gourmet continental styles, presenting them in an environment that radiates luxury and architectural comfort. From our slow-fermented Soya Chaaps to delicate cardammon-infused Malai Tikka blocks, our culinary masters prepare everything in a state-of-the-art kitchen.
            </p>
            <p>
              Featuring high ceilings, bespoke golden detailing, comfortable dining niches, and a highly responsive staff trained in premium hospitality, We do not merely offer plates of food—we deliver immersive hospitality that honors your presence.
            </p>

            <div className="bg-stone-900/60 border-l-2 border-amber-500 p-4 rounded-xs mt-8">
              <p className="italic text-amber-400/90 text-xs sm:text-sm font-serif">
                "Whether it is an intimate date night, a corporate conference luncheon, a vibrant birthday celebration, or kitty parties, our venue offers custom-tailored spaces and exquisite hospitality to elevate every moment."
              </p>
            </div>
          </div>

          {/* Graphic Section */}
          <div className="lg:col-span-5 relative" id="about-graphics">
            <div className="relative z-10 border border-stone-800 p-2 bg-stone-900 rounded-sm shadow-2xl">
              <img
                src="https://lh3.googleusercontent.com/gps-cs-s/APNQkAFiGuGA3Fs0bkAjwILeiNjEzYK3xnCJDOWCKYeDH7ZXZEp1dNR0-qRY2x2sWNGvDQ4CPA2QeQ07VKEXFkQo3VtyxrBizD0Y0gaBZStUTsSloIabQfDl6wlsS9OnoMeLeXVZAYw6=s1360-w1360-h1020-rw"
                alt="The Local House Royal Dining Room Layout"
                className="w-full h-auto rounded-xs object-cover aspect-[4/3] filter brightness-95 hover:brightness-100 transition-all duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute bottom-4 right-4 bg-stone-950/90 backdrop-blur-md border border-amber-500/30 px-4 py-2.5 rounded-xs">
                <p className="font-serif text-amber-400 text-lg sm:text-xl font-bold leading-none">4.2 ★</p>
                <p className="text-[9px] uppercase tracking-widest text-stone-400 font-sans mt-1">630+ verified ratings</p>
              </div>
            </div>
            {/* Outline box behind graphic */}
            <div className="absolute -bottom-4 -left-4 w-full h-full border border-amber-500/10 rounded-sm -z-0 pointer-events-none" />
          </div>
        </div>

        {/* Highlights block */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8" id="about-highlights-grid">
          {highlights.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={index}
                className="bg-stone-900/40 hover:bg-stone-900/80 border border-stone-900 hover:border-amber-500/20 p-6 rounded-xs transition-all duration-300 group"
                id={`about-highlight-${index}`}
              >
                <div className="w-12 h-12 bg-amber-500/10 border border-amber-500/20 flex items-center justify-center rounded-xs mb-4 group-hover:bg-amber-500 group-hover:text-stone-950 transition-all text-amber-400">
                  <Icon size={20} />
                </div>
                <h4 className="text-stone-100 font-serif font-medium text-base mb-2 group-hover:text-amber-400 transition-colors">
                  {item.title}
                </h4>
                <p className="text-stone-400 text-xs sm:text-sm leading-relaxed">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

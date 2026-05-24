/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { HERO_AMBIANCE_IMG } from "../data";
import { Phone, Calendar, ArrowRight, MapPin, Utensils, Image, Sparkles, Gift, Info, Heart, Compass } from "lucide-react";
import { motion } from "motion/react";

interface HeroProps {
  onNavigate: (sectionId: string) => void;
}

const BG_IMAGES = [
  {
    url: "https://lh3.googleusercontent.com/gps-cs-s/APNQkAH9QNB7tRjbWPvtA3UzPU0wPQUP97UcSKSUwgZmJJNxNgHmrGM1cRsz2ua2ZoKZNtMNcLZwcElJTN6Yg4O4csQDlWz_mGi-8L4NOM76Lue0TFb3TvDodSZjNM-2Lpfrggx21cpYVCcmPgfP=s1360-w1360-h1020-rw",
    label: "Main Royal Hallway",
    desc: "Real photograph of our gorgeous dining area and signature setups"
  },
  {
    url: HERO_AMBIANCE_IMG,
    label: "Gold Ambiance Seating",
    desc: "Premium lighting and majestic booth tables"
  }
];

export default function Hero({ onNavigate }: HeroProps) {
  const [currentBg, setCurrentBg] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentBg((prev) => (prev + 1) % BG_IMAGES.length);
    }, 6500);
    return () => clearInterval(timer);
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-stone-950 pt-20"
    >
      {/* Background Image overlays with seamless cross-fade duration */}
      <div className="absolute inset-0 z-0 select-none pointer-events-none">
        {BG_IMAGES.map((bg, idx) => (
          <img
            key={idx}
            src={bg.url}
            alt={bg.label}
            className={`absolute inset-0 w-full h-full object-cover object-center scale-102 filter brightness-45 transition-opacity duration-[1400ms] ease-in-out ${
              currentBg === idx ? "opacity-100" : "opacity-0"
            }`}
            referrerPolicy="no-referrer"
          />
        ))}
        <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/45 to-black/70 z-10" />
        <div className="absolute inset-0 bg-radial-gradient from-transparent via-stone-950/20 to-stone-950/90 z-10" />
      </div>

      {/* Deluxe Ambient Lighting Effect */}
      <div className="absolute top-1/4 left-1/3 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none z-10" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-stone-500/5 rounded-full blur-3xl pointer-events-none z-10" />

      {/* Editorial Content Container */}
      <div className="relative z-20 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-12 md:pt-16 pb-24">
        {/* Subtle Luxury Ribbon */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 bg-stone-900/80 backdrop-blur-md border border-amber-500/20 rounded-full mb-8"
          id="hero-ribbon"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-ping" />
          <span className="text-[10px] sm:text-xs uppercase tracking-[0.3em] font-sans text-amber-400 font-medium">
            FINE VEGETARIAN MULTI-CUISINE
          </span>
        </motion.div>

        {/* Cinematic Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-serif font-light leading-[1.05] tracking-tight mb-8"
          id="hero-main-title"
        >
          <span className="bg-gradient-to-b from-stone-100 via-stone-200 to-stone-400 bg-clip-text text-transparent block">
            Dining Elevated
          </span>
          <span className="font-serif italic bg-gradient-to-r from-amber-200 via-amber-400 to-amber-600 bg-clip-text text-transparent font-normal block mt-3">
            Into an Experience
          </span>
        </motion.h1>

        {/* Sophisticated Description for SEO and Marketing */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 0.4 }}
          className="text-stone-300 text-sm sm:text-base md:text-lg max-w-2xl mx-auto text-balance leading-relaxed tracking-wide font-sans mb-12"
          id="hero-subphrase"
        >
          Indulge in a premium gastronomic voyage at <strong className="text-stone-100 font-semibold">The Local House</strong>. 
          As Naraingarh's premier multi-cuisine vegetarian destination, we merge pristine ingredients 
          with luxurious, warm hospitality on Chandigarh–Nahan Road. Ideal for family feasts, cherished couples, and private celebrations.
        </motion.p>

        {/* Strategic CTA Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-4 sm:gap-6"
          id="hero-cta-button-group"
        >
          {/* Main Action: Book a Table */}
          <button
            onClick={() => onNavigate("reservations")}
            className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-stone-950 font-serif text-sm uppercase tracking-widest font-bold shadow-xl shadow-amber-500/10 hover:shadow-amber-500/25 active:scale-[0.98] transition-all flex items-center justify-center gap-2.5 rounded-xs"
            id="hero-action-book"
          >
            <Calendar size={16} />
            <span>Book a Table</span>
          </button>

          {/* Secondary Action: View Menu */}
          <button
            onClick={() => onNavigate("menu")}
            className="w-full sm:w-auto px-8 py-4 bg-stone-900/90 backdrop-blur-md border border-stone-800 hover:border-amber-500/40 text-stone-200 hover:text-amber-400 font-serif text-sm uppercase tracking-widest font-semibold transition-all flex items-center justify-center gap-2.5 rounded-xs"
            id="hero-action-menu"
          >
            <span>View Deluxe Menu</span>
            <ArrowRight size={16} />
          </button>

          {/* Core Online Food Orders */}
          <a
            href="https://www.swiggy.com/city/naraingarh/the-local-house-nahan-road-lotton-chungi-rest374646?utm_source=GooglePlaceOrder&utm_campaign=GoogleMap&is_retargeting=true&media_source=GooglePlaceOrder"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-6 py-4 bg-[#FC8019]/10 hover:bg-[#FC8019]/25 border border-[#FC8019]/30 hover:border-[#FC8019]/50 text-[#FC8019] hover:text-[#fff] font-serif text-xs uppercase tracking-widest font-bold transition-all flex items-center justify-center gap-2 rounded-xs"
            id="hero-action-swiggy"
          >
            <span className="w-2 h-2 rounded-full bg-[#FC8019] animate-pulse" />
            <span>Order on Swiggy</span>
          </a>

          <a
            href="https://www.zomato.com/ambala/the-local-house-naraingarh-locality/order"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-6 py-4 bg-[#E23744]/10 hover:bg-[#E23744]/25 border border-[#E23744]/30 hover:border-[#E23744]/50 text-[#E23744] hover:text-[#fff] font-serif text-xs uppercase tracking-widest font-bold transition-all flex items-center justify-center gap-2 rounded-xs"
            id="hero-action-zomato"
          >
            <span className="w-2 h-2 rounded-full bg-[#E23744] animate-pulse" />
            <span>Order on Zomato</span>
          </a>

          {/* Tertiary Action: Direct Call */}
          <a
            href="tel:+9991150789"
            className="w-full sm:w-auto px-6 py-4 bg-transparent hover:bg-white/5 border border-white/10 text-stone-300 hover:text-stone-100 text-xs uppercase tracking-widest transition-all flex items-center justify-center gap-2 rounded-xs font-mono"
            id="hero-action-call"
          >
            <Phone size={14} className="text-amber-500" />
            <span>Call 99911 50789</span>
          </a>

          {/* Directions Link */}
          <a
            href="https://maps.google.com/?q=The+Local+House+Naraingarh+adjoining+Bank+of+India+Chandigarh+Nahan+Road"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-6 py-4 bg-transparent hover:bg-stone-900/30 text-stone-400 hover:text-amber-400 text-xs uppercase tracking-widest transition-all flex items-center justify-center gap-2 rounded-xs"
            id="hero-action-directions"
          >
            <MapPin size={14} />
            <span>Directions</span>
          </a>

          {/* 360 Immersive Photosphere Tour */}
          <a
            href="https://www.google.com/local/place/fid/0x390fa7b6036fba5d:0x96ad837017caa6d/photosphere?iu=https://streetviewpixels-pa.googleapis.com/v1/thumbnail?panoid%3DUoip1Bg-qWiXCI3FEBDBjQ%26cb_client%3Dlu.gallery.gps%26w%3D160%26h%3D106%26yaw%3D237.29912%26pitch%3D0%26thumbfov%3D100&ik=CAISFlVvaXAxQmctcVdpWENJM0ZFQkRCalE%3D"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-6 py-4 bg-amber-500/10 hover:bg-amber-500/25 border border-amber-500/30 hover:border-amber-500/50 text-amber-500 hover:text-[#fff] font-serif text-xs uppercase tracking-widest font-bold transition-all flex items-center justify-center gap-2 rounded-xs"
            id="hero-action-360-vr"
          >
            <Compass size={14} className="text-amber-500" />
            <span>360° Interior Tour</span>
          </a>
        </motion.div>

        {/* Dynamic Atmospheric Perspectives Toggle Bar */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="mt-12 bg-stone-950/70 border border-stone-850 px-5 py-4 max-w-lg mx-auto rounded-xs backdrop-blur-md flex flex-col sm:flex-row items-center justify-between gap-4 shadow-2xl"
          id="hero-perspective-control"
        >
          <div className="text-center sm:text-left">
            <span className="text-[9px] tracking-widest text-amber-400 font-mono uppercase font-bold block mb-0.5">
              🏡 PERSPECTIVE FEED: ACTIVE
            </span>
            <span className="text-stone-300 text-xs font-serif italic block leading-relaxed">
              {BG_IMAGES[currentBg].label}
            </span>
          </div>
          <div className="flex gap-2">
            {BG_IMAGES.map((bg, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentBg(idx)}
                className={`py-1.5 px-3 border text-[10px] font-mono tracking-widest uppercase transition-all duration-300 rounded-2xs cursor-pointer ${
                  currentBg === idx
                    ? "bg-amber-500 border-amber-500 text-stone-950 font-bold shadow-md shadow-amber-500/10"
                    : "bg-stone-900 hover:bg-stone-850 border-stone-800 text-stone-400 hover:text-stone-200"
                }`}
                title={bg.desc}
              >
                View {idx + 1}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Direct Experience Navigation Board (Visibly shows all options on the homepage layout) */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.8 }}
          className="mt-12 pt-8 border-t border-stone-900/60"
          id="hero-concierge-board"
        >
          <h2 className="text-[10px] tracking-[0.3em] uppercase text-amber-500 font-sans font-semibold mb-6 flex items-center justify-center gap-2">
            <span className="w-1 h-[1px] bg-amber-500/35" />
            Direct Experience Navigation
            <span className="w-1 h-[1px] bg-amber-500/35" />
          </h2>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 max-w-4xl mx-auto" id="concierge-grid">
            {/* 1. Deluxe Menu */}
            <button
              onClick={() => onNavigate("menu")}
              className="group p-4 bg-stone-900/60 backdrop-blur-md border border-stone-850 hover:border-amber-500/30 rounded-xs text-left transition-all hover:-translate-y-1 cursor-pointer flex flex-col justify-between h-28"
            >
              <div className="w-8 h-8 rounded-full bg-amber-500/10 text-amber-400 flex items-center justify-center group-hover:bg-amber-500/20 transition-all">
                <Utensils size={14} />
              </div>
              <div>
                <span className="text-[11px] font-serif uppercase tracking-widest text-stone-100 group-hover:text-amber-400 block transition-colors">
                  Deluxe Menu
                </span>
                <span className="text-[9px] text-stone-400 mt-1 block leading-tight">
                  Rich multi-cuisine items
                </span>
              </div>
            </button>

            {/* 2. Atmosphere Gallery */}
            <button
              onClick={() => onNavigate("gallery")}
              className="group p-4 bg-stone-900/60 backdrop-blur-md border border-stone-850 hover:border-amber-500/30 rounded-xs text-left transition-all hover:-translate-y-1 cursor-pointer flex flex-col justify-between h-28"
            >
              <div className="w-8 h-8 rounded-full bg-amber-500/10 text-amber-400 flex items-center justify-center group-hover:bg-amber-500/20 transition-all">
                <Image size={14} />
              </div>
              <div>
                <span className="text-[11px] font-serif uppercase tracking-widest text-stone-100 group-hover:text-amber-400 block transition-colors">
                  Our Gallery
                </span>
                <span className="text-[9px] text-stone-400 mt-1 block leading-tight">
                  Lush premium interiors
                </span>
              </div>
            </button>

            {/* 3. Table Reservation */}
            <button
              onClick={() => onNavigate("reservations")}
              className="group p-4 bg-emerald-950/20 backdrop-blur-md border border-emerald-900/30 hover:border-emerald-500/40 rounded-xs text-left transition-all hover:-translate-y-1 cursor-pointer flex flex-col justify-between h-28"
            >
              <div className="w-8 h-8 rounded-full bg-emerald-500/10 text-emerald-400 flex items-center justify-center group-hover:bg-emerald-500/20 transition-all">
                <Calendar size={14} />
              </div>
              <div>
                <span className="text-[11px] font-serif uppercase tracking-widest text-emerald-400 group-hover:text-emerald-300 block transition-colors font-semibold">
                  Reserve Table
                </span>
                <span className="text-[9px] text-stone-400 mt-1 block leading-tight">
                  WhatsApp direct desk
                </span>
              </div>
            </button>

            {/* 4. Signature Masterpieces */}
            <button
              onClick={() => onNavigate("signatures")}
              className="group p-4 bg-stone-900/60 backdrop-blur-md border border-stone-850 hover:border-amber-500/30 rounded-xs text-left transition-all hover:-translate-y-1 cursor-pointer flex flex-col justify-between h-28"
            >
              <div className="w-8 h-8 rounded-full bg-amber-500/10 text-amber-400 flex items-center justify-center group-hover:bg-amber-500/20 transition-all">
                <Sparkles size={14} />
              </div>
              <div>
                <span className="text-[11px] font-serif uppercase tracking-widest text-stone-100 group-hover:text-amber-400 block transition-colors">
                  Chef's Spec.
                </span>
                <span className="text-[9px] text-stone-400 mt-1 block leading-tight">
                  Handcrafted specialty
                </span>
              </div>
            </button>

            {/* 5. Luxury Celebrations */}
            <button
              onClick={() => onNavigate("celebrations")}
              className="group p-4 bg-stone-900/60 backdrop-blur-md border border-stone-850 hover:border-amber-500/30 rounded-xs text-left transition-all hover:-translate-y-1 cursor-pointer flex flex-col justify-between h-28"
            >
              <div className="w-8 h-8 rounded-full bg-amber-500/10 text-amber-400 flex items-center justify-center group-hover:bg-amber-500/20 transition-all">
                <Gift size={14} />
              </div>
              <div>
                <span className="text-[11px] font-serif uppercase tracking-widest text-stone-100 group-hover:text-amber-400 block transition-colors">
                  Celebrations
                </span>
                <span className="text-[9px] text-stone-400 mt-1 block leading-tight">
                  Parties & events
                </span>
              </div>
            </button>

            {/* 6. Heritage Story */}
            <button
              onClick={() => onNavigate("about")}
              className="group p-4 bg-stone-900/60 backdrop-blur-md border border-stone-850 hover:border-amber-500/30 rounded-xs text-left transition-all hover:-translate-y-1 cursor-pointer flex flex-col justify-between h-28"
            >
              <div className="w-8 h-8 rounded-full bg-amber-500/10 text-amber-400 flex items-center justify-center group-hover:bg-amber-500/20 transition-all">
                <Info size={14} />
              </div>
              <div>
                <span className="text-[11px] font-serif uppercase tracking-widest text-stone-100 group-hover:text-amber-400 block transition-colors">
                  Our Story
                </span>
                <span className="text-[9px] text-stone-400 mt-1 block leading-tight">
                  Fine dining philosophy
                </span>
              </div>
            </button>

            {/* 7. Guest Reviews */}
            <button
              onClick={() => onNavigate("testimonials")}
              className="group p-4 bg-stone-900/60 backdrop-blur-md border border-stone-850 hover:border-amber-500/30 rounded-xs text-left transition-all hover:-translate-y-1 cursor-pointer flex flex-col justify-between h-28"
            >
              <div className="w-8 h-8 rounded-full bg-amber-500/10 text-amber-400 flex items-center justify-center group-hover:bg-amber-500/20 transition-all">
                <Heart size={14} />
              </div>
              <div>
                <span className="text-[11px] font-serif uppercase tracking-widest text-stone-100 group-hover:text-amber-400 block transition-colors">
                  Reviews
                </span>
                <span className="text-[9px] text-stone-400 mt-1 block leading-tight">
                  What our diners write
                </span>
              </div>
            </button>

            {/* 8. Contact Desk */}
            <button
              onClick={() => onNavigate("contact")}
              className="group p-4 bg-stone-900/60 backdrop-blur-md border border-stone-850 hover:border-amber-500/30 rounded-xs text-left transition-all hover:-translate-y-1 cursor-pointer flex flex-col justify-between h-28"
            >
              <div className="w-8 h-8 rounded-full bg-amber-500/10 text-amber-400 flex items-center justify-center group-hover:bg-amber-500/20 transition-all">
                <MapPin size={14} />
              </div>
              <div>
                <span className="text-[11px] font-serif uppercase tracking-widest text-stone-100 group-hover:text-amber-400 block transition-colors">
                  Contact Us
                </span>
                <span className="text-[9px] text-stone-400 mt-1 block leading-tight">
                  Location & numbers
                </span>
              </div>
            </button>
          </div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 cursor-pointer hidden md:flex flex-col items-center gap-1.5"
          onClick={() => onNavigate("about")}
          id="hero-scroll-indicator"
        >
          <span className="text-[10px] uppercase tracking-widest text-stone-500">Discover More</span>
          <div className="w-[1px] h-10 bg-amber-500/40 relative">
            <span className="absolute top-0 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-amber-500" />
          </div>
        </motion.div>
      </div>

      {/* Decorative Gold Side Borders */}
      <div className="absolute left-6 top-1/2 -translate-y-1/2 h-1/3 w-[1px] bg-gradient-to-b from-transparent via-amber-500/20 to-transparent hidden xl:block" />
      <div className="absolute right-6 top-1/2 -translate-y-1/2 h-1/3 w-[1px] bg-gradient-to-b from-transparent via-amber-500/20 to-transparent hidden xl:block" />
    </section>
  );
}

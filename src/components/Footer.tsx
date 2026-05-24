/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { Phone, MapPin, Clock, ArrowUp, Compass, Instagram, Facebook } from "lucide-react";

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const footerLinksLeft = [
    { label: "Home Base", id: "home" },
    { label: "About Legacy", id: "about" },
    { label: "Deluxe Menu", id: "menu" },
    { label: "Signature Plates", id: "signatures" }
  ];

  const footerLinksRight = [
    { label: "Visual Gallery", id: "gallery" },
    { label: "Book a Table", id: "reservations" },
    { label: "Celebration Hub", id: "celebrations" },
    { label: "Host Testimonials", id: "testimonials" }
  ];

  return (
    <footer id="main-footer" className="bg-stone-950 border-t border-amber-500/10 text-stone-300 py-16 text-left relative z-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top brand header section */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-stone-900 items-start">
          {/* Brand Identity */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex flex-col">
              <span className="font-serif text-2xl tracking-widest text-amber-500 uppercase font-medium">
                THE LOCAL HOUSE
              </span>
              <span className="text-[10px] uppercase tracking-[0.25em] text-stone-500 font-sans mt-0.5">
                FINE VEGETARIAN MULTI-CUISINE
              </span>
            </div>
            <p className="text-stone-450 text-xs sm:text-sm leading-relaxed max-w-sm">
              We translate our deep passion for pure vegetarian ingredients into an ultra-luxurious dining experience. Located adjacent to Bank of India in Naraingarh, Haryana.
            </p>
            <div className="pt-2 flex flex-wrap gap-2.5">
              <a
                href="https://www.swiggy.com/city/naraingarh/the-local-house-nahan-road-lotton-chungi-rest374646?utm_source=GooglePlaceOrder&utm_campaign=GoogleMap&is_retargeting=true&media_source=GooglePlaceOrder"
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 bg-[#FC8019]/15 hover:bg-[#FC8019] text-[#FC8019] hover:text-stone-950 border border-[#FC8019]/35 hover:border-transparent font-serif text-[11px] uppercase tracking-wider font-extrabold rounded-xs transition-colors flex items-center gap-1.5"
              >
                <span>Order on Swiggy</span>
              </a>
              <a
                href="https://www.zomato.com/ambala/the-local-house-naraingarh-locality/order"
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 bg-[#E23744]/15 hover:bg-[#E23744] text-[#E23744] hover:text-white border border-[#E23744]/35 hover:border-transparent font-serif text-[11px] uppercase tracking-wider font-extrabold rounded-xs transition-colors flex items-center gap-1.5"
              >
                <span>Order on Zomato</span>
              </a>
            </div>

            {/* Luxurious Handled Social Media Connections */}
            <div className="pt-3.5 flex items-center gap-3" id="footer-socials-row">
              <span className="text-stone-500 font-sans text-xs tracking-wider">Social Channels:</span>
              <a
                href="https://www.instagram.com/thelocalhousenaraingarh/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-stone-900 hover:bg-[#E1306C] border border-stone-850 hover:border-transparent text-stone-400 hover:text-white flex items-center justify-center transition-all duration-300 shadow-lg group active:scale-95 cursor-pointer"
                title="Follow us on Instagram"
              >
                <Instagram size={14} className="transition-transform group-hover:scale-110" />
              </a>
              <a
                href="https://www.facebook.com/thelocalhousenaraingarh/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-stone-900 hover:bg-[#1877F2] border border-stone-850 hover:border-transparent text-stone-400 hover:text-white flex items-center justify-center transition-all duration-300 shadow-lg group active:scale-95 cursor-pointer"
                title="Follow us on Facebook"
              >
                <Facebook size={14} className="transition-transform group-hover:scale-110" />
              </a>
            </div>
          </div>

          {/* Quick links block 1 */}
          <div className="md:col-span-3 col-span-6 space-y-4" id="footer-links-col-1">
            <h4 className="font-serif text-sm text-stone-100 uppercase tracking-widest font-medium">
              Navigation
            </h4>
            <div className="flex flex-col space-y-2.5 text-xs sm:text-sm">
              {footerLinksLeft.map((link) => (
                <button
                  key={link.id}
                  onClick={() => onNavigate(link.id)}
                  className="text-stone-400 hover:text-amber-500 transition-colors text-left font-serif cursor-pointer hover:underline"
                >
                  • {link.label}
                </button>
              ))}
            </div>
          </div>

          {/* Quick links block 2 */}
          <div className="md:col-span-3 col-span-6 space-y-4" id="footer-links-col-2">
            <h4 className="font-serif text-sm text-stone-100 uppercase tracking-widest font-medium">
              RESOURCES
            </h4>
            <div className="flex flex-col space-y-2.5 text-xs sm:text-sm">
              {footerLinksRight.map((link) => (
                <button
                  key={link.id}
                  onClick={() => onNavigate(link.id)}
                  className="text-stone-400 hover:text-amber-500 transition-colors text-left font-serif cursor-pointer hover:underline"
                >
                  • {link.label}
                </button>
              ))}
            </div>
          </div>

          {/* Scroll top helper badge */}
          <div className="md:col-span-1 flex justify-end">
            <button
              onClick={handleScrollTop}
              className="p-3 bg-stone-900 hover:bg-stone-850 border border-stone-800 rounded-full text-amber-500 hover:text-amber-400 transition-all shadow-md group active:scale-95 cursor-pointer"
              title="Scroll to Peak"
            >
              <ArrowUp size={16} className="group-hover:-translate-y-0.5 transition-transform" />
            </button>
          </div>
        </div>

        {/* Bottom copyright line, showing SEO optimized tags */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-6 text-xs text-stone-500">
          <p className="font-sans text-center md:text-left">
            &copy; 2026 The Local House. All rights reserved. <br className="hidden sm:inline" />
            Created with pure love & premium hospitality standards on Chandigarh–Nahan Road, Naraingarh.
          </p>

          <div className="flex items-center gap-4 flex-wrap justify-center font-serif italic text-stone-450">
            <span>Premium Restaurant in Naraingarh</span>
            <span>•</span>
            <span>Best Vegetarian Food in Naraingarh</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

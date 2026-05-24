/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { Menu, X, Phone, Calendar, Instagram, Facebook } from "lucide-react";

interface NavbarProps {
  onNavigate: (sectionId: string) => void;
  activeSection: string;
}

export default function Navbar({ onNavigate, activeSection }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Home", id: "home" },
    { label: "About", id: "about" },
    { label: "Menu", id: "menu" },
    { label: "Signatures", id: "signatures" },
    { label: "Gallery", id: "gallery" },
    { label: "Celebrations", id: "celebrations" },
    { label: "Testimonials", id: "testimonials" },
    { label: "Contact", id: "contact" }
  ];

  const handleLinkClick = (id: string) => {
    onNavigate(id);
    setIsMobileMenuOpen(false);
  };

  return (
    <nav
      id="main-navbar"
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        isScrolled
          ? "bg-stone-950/95 backdrop-blur-md border-b border-amber-500/20 py-4 shadow-xl"
          : "bg-gradient-to-b from-black/80 to-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo / Title */}
          <div 
            onClick={() => handleLinkClick("home")}
            className="cursor-pointer group flex flex-col shrink-0"
            id="nav-logo-container"
          >
            <span className="font-serif text-xl sm:text-2xl letter tracking-widest text-amber-500 group-hover:text-amber-400 transition-colors uppercase font-medium whitespace-nowrap">
              THE LOCAL HOUSE
            </span>
            <span className="text-[9px] uppercase tracking-[0.25em] text-stone-400 font-sans -mt-1 group-hover:text-stone-300 transition-colors whitespace-nowrap">
              Naraingarh, Haryana
            </span>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden xl:flex items-center space-x-6 xl:space-x-7 shrink-0" id="desktop-nav-links">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleLinkClick(link.id)}
                className={`text-sm tracking-widest uppercase transition-all duration-300 relative py-1 hover:text-amber-400 whitespace-nowrap ${
                  activeSection === link.id
                    ? "text-amber-500 font-medium"
                    : "text-stone-300"
                }`}
                id={`nav-link-${link.id}`}
              >
                {link.label}
                {activeSection === link.id && (
                  <span className="absolute bottom-0 left-0 w-full h-[1px] bg-amber-500" />
                )}
              </button>
            ))}
          </div>

          {/* Action Buttons & Contacts */}
          <div className="hidden xl:flex items-center space-x-3 shrink-0" id="nav-action-buttons">
            <a
              href="tel:+9991150789"
              className="flex items-center gap-2 text-stone-300 hover:text-amber-500 text-sm font-sans tracking-wider transition-colors border-r border-stone-800 pr-3 shrink-0 whitespace-nowrap"
              id="nav-phone-link"
            >
              <Phone size={14} className="text-amber-500" />
              <span>99911 50789</span>
            </a>

            {/* Social Icons inside desktop Header */}
            <div className="flex items-center gap-2 pr-3 border-r border-stone-800 shrink-0 select-none">
              <a
                href="https://www.instagram.com/thelocalhousenaraingarh/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-7 h-7 rounded-full bg-stone-900 border border-stone-850 text-stone-400 hover:text-white hover:bg-[#E1306C] flex items-center justify-center transition-all shadow-sm"
                title="Instagram"
              >
                <Instagram size={13} />
              </a>
              <a
                href="https://www.facebook.com/thelocalhousenaraingarh/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-7 h-7 rounded-full bg-stone-900 border border-stone-850 text-stone-400 hover:text-white hover:bg-[#1877F2] flex items-center justify-center transition-all shadow-sm"
                title="Facebook"
              >
                <Facebook size={13} />
              </a>
            </div>
            
            {/* Zomato Order Direct */}
            <a
              href="https://www.zomato.com/ambala/the-local-house-naraingarh-locality/order"
              target="_blank"
              rel="noopener noreferrer"
              className="px-3.5 py-2 bg-[#E23744]/10 hover:bg-[#E23744]/20 text-[#E23744] hover:text-[#ff4e5c] border border-[#E23744]/25 hover:border-[#E23744]/50 font-serif text-[10px] sm:text-xs uppercase tracking-widest font-extrabold rounded-xs transition-all duration-300 whitespace-nowrap shrink-0 flex items-center gap-1"
              id="nav-order-zomato"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#E23744]" />
              Zomato
            </a>

            {/* Swiggy Order Direct */}
            <a
              href="https://www.swiggy.com/city/naraingarh/the-local-house-nahan-road-lotton-chungi-rest374646?utm_source=GooglePlaceOrder&utm_campaign=GoogleMap&is_retargeting=true&media_source=GooglePlaceOrder"
              target="_blank"
              rel="noopener noreferrer"
              className="px-3.5 py-2 bg-[#FC8019]/10 hover:bg-[#FC8019]/20 text-[#FC8019] hover:text-[#ff9239] border border-[#FC8019]/25 hover:border-[#FC8019]/50 font-serif text-[10px] sm:text-xs uppercase tracking-widest font-extrabold rounded-xs transition-all duration-300 whitespace-nowrap shrink-0 flex items-center gap-1"
              id="nav-order-swiggy"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#FC8019]" />
              Swiggy
            </a>

            <button
              onClick={() => handleLinkClick("reservations")}
              className="px-5 py-2 bg-gradient-to-r from-amber-500 via-amber-600 to-amber-700 hover:from-amber-600 hover:to-amber-700 text-stone-950 font-serif text-xs uppercase tracking-widest font-extrabold rounded-xs shadow-lg shadow-amber-500/20 hover:shadow-amber-500/30 transform hover:scale-[1.02] active:scale-[0.97] transition-all duration-300 whitespace-nowrap shrink-0 cursor-pointer"
              id="nav-reservations-btn"
            >
              Book Table
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="xl:hidden flex items-center gap-3">
            <a
              href="tel:+9991150789"
              className="p-2 bg-stone-900 border border-stone-800 rounded-xs text-amber-500 hover:text-amber-400"
              title="Call Us"
            >
              <Phone size={16} />
            </a>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 text-stone-300 hover:text-amber-500 transition-colors"
              id="mobile-menu-toggle"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Horizontal Scrolling Navigation Bar (Visibly shows all options on the homepage at the top) */}
        <div 
          className="xl:hidden flex items-center gap-2 overflow-x-auto py-2.5 mt-3 -mx-4 px-4 scroll-smooth border-t border-stone-900/40 whitespace-nowrap" 
          id="mobile-horizontal-subnav" 
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {/* Swiggy Quick Order Pill */}
          <a
            href="https://www.swiggy.com/city/naraingarh/the-local-house-nahan-road-lotton-chungi-rest374646?utm_source=GooglePlaceOrder&utm_campaign=GoogleMap&is_retargeting=true&media_source=GooglePlaceOrder"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[10px] tracking-wider uppercase px-3.5 py-2 rounded-xs bg-[#FC8019]/10 text-[#FC8019] border border-[#FC8019]/35 font-bold shrink-0 whitespace-nowrap cursor-pointer flex items-center gap-1"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#FC8019] animate-pulse" />
            Swiggy 🛵
          </a>

          {/* Zomato Quick Order Pill */}
          <a
            href="https://www.zomato.com/ambala/the-local-house-naraingarh-locality/order"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[10px] tracking-wider uppercase px-3.5 py-2 rounded-xs bg-[#E23744]/10 text-[#E23744] border border-[#E23744]/35 font-bold shrink-0 whitespace-nowrap cursor-pointer flex items-center gap-1"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#E23744] animate-pulse" />
            Zomato 🔴
          </a>

          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => handleLinkClick(link.id)}
              className={`text-[10px] tracking-wider uppercase px-3.5 py-2 rounded-xs transition-all shrink-0 whitespace-nowrap cursor-pointer ${
                activeSection === link.id
                  ? "bg-amber-500/10 text-amber-400 border border-amber-500/30 font-semibold"
                  : "text-stone-400 hover:text-amber-400 bg-stone-900/60 border border-stone-850"
              }`}
              id={`mobile-subnav-link-${link.id}`}
            >
              {link.label}
            </button>
          ))}
          {/* Direct WhatsApp Call check direct pill */}
          <button
            onClick={() => handleLinkClick("reservations")}
            className="text-[10px] tracking-wider uppercase px-3.5 py-2 rounded-xs bg-emerald-950/80 text-emerald-400 border border-emerald-500/40 font-semibold shrink-0 whitespace-nowrap cursor-pointer flex items-center gap-1"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            Book Table 🍽️
          </button>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      {isMobileMenuOpen && (
        <div
          className="xl:hidden bg-stone-950 border-b border-stone-850 shadow-2xl absolute top-full left-0 w-full text-center transition-all duration-300 py-6"
          id="mobile-nav-panel"
        >
          <div className="flex flex-col space-y-4 px-4">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleLinkClick(link.id)}
                className={`text-sm tracking-wider uppercase py-2 transition-colors ${
                  activeSection === link.id
                    ? "text-amber-500 font-semibold border-b border-amber-500/30 max-w-[120px] mx-auto w-full"
                    : "text-stone-300 hover:text-amber-400"
                }`}
                id={`mobile-nav-link-${link.id}`}
              >
                {link.label}
              </button>
            ))}
            
            {/* Quick Online Ordering Section */}
            <div className="py-3 px-6 bg-stone-900/40 rounded-xs border border-stone-900 flex flex-col gap-2 max-w-[280px] mx-auto w-full">
              <span className="text-[10px] tracking-widest text-stone-500 uppercase font-sans">Order Online Daily</span>
              <div className="grid grid-cols-2 gap-2">
                <a
                  href="https://www.swiggy.com/city/naraingarh/the-local-house-nahan-road-lotton-chungi-rest374646?utm_source=GooglePlaceOrder&utm_campaign=GoogleMap&is_retargeting=true&media_source=GooglePlaceOrder"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-2.5 px-2 bg-[#FC8019] hover:bg-[#ff9239] text-stone-950 font-sans text-xs uppercase tracking-wider font-extrabold rounded-xs flex items-center justify-center gap-1"
                >
                  Swiggy 🛵
                </a>
                <a
                  href="https://www.zomato.com/ambala/the-local-house-naraingarh-locality/order"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-2.5 px-2 bg-[#E23744] hover:bg-[#ff4e5c] text-white font-sans text-xs uppercase tracking-wider font-extrabold rounded-xs flex items-center justify-center gap-1"
                >
                  Zomato 🔴
                </a>
              </div>
            </div>

            {/* Mobile Social media box */}
            <div className="py-3 px-6 bg-stone-900/40 rounded-xs border border-stone-900 flex flex-col gap-2 max-w-[280px] mx-auto w-full">
              <span className="text-[10px] tracking-widest text-stone-500 uppercase font-sans">Follow Our Socials</span>
              <div className="grid grid-cols-2 gap-2">
                <a
                  href="https://www.instagram.com/thelocalhousenaraingarh/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-2 px-2 bg-stone-900 hover:bg-[#E1306C]/10 border border-stone-800 hover:border-[#E1306C]/40 text-stone-400 hover:text-[#FF3E7F] font-sans text-[11px] uppercase tracking-wider font-semibold rounded-xs flex items-center justify-center gap-1.5 transition-colors"
                >
                  <Instagram size={13} />
                  <span>Instagram</span>
                </a>
                <a
                  href="https://www.facebook.com/thelocalhousenaraingarh/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-2 px-2 bg-stone-900 hover:bg-[#1877F2]/10 border border-stone-800 hover:border-[#1877F2]/40 text-stone-400 hover:text-[#4295FF] font-sans text-[11px] uppercase tracking-wider font-semibold rounded-xs flex items-center justify-center gap-1.5 transition-colors"
                >
                  <Facebook size={13} />
                  <span>Facebook</span>
                </a>
              </div>
            </div>

            <div className="pt-4 border-t border-stone-900 flex flex-col gap-3">
              <a
                href="tel:+9991150789"
                className="flex items-center justify-center gap-2 text-stone-300 py-2 border border-stone-800 rounded-sm hover:border-amber-500/40 transition-colors"
              >
                <Phone size={14} className="text-amber-500" />
                <span className="font-mono text-sm font-semibold">99911 50789</span>
              </a>
              <button
                onClick={() => handleLinkClick("reservations")}
                className="w-full py-3 bg-amber-500 hover:bg-amber-600 text-stone-950 font-serif text-sm uppercase tracking-widest font-extrabold shadow-md"
              >
                Reserve A Table
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}

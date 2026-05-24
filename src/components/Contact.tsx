/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { MapPin, Phone, Clock, Mail, Compass, ExternalLink, Calendar, Instagram, Facebook } from "lucide-react";

export default function Contact() {
  const directionsUrl = "https://maps.google.com/?q=The+Local+House+Naraingarh+adjoining+Bank+of+India+Chandigarh+Nahan+Road";

  return (
    <section id="contact" className="py-24 bg-stone-900/45 relative overflow-hidden text-stone-100 text-left border-t border-stone-850">
      {/* Small Ambient Glow */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-amber-500/[0.015] rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Title Block */}
        <div className="text-center mb-16">
          <span className="text-amber-500 text-xs sm:text-sm font-sans font-medium tracking-[0.25em] uppercase block mb-3">
            Contact & Geography
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-stone-100 font-normal tracking-tight">
            How to <span className="italic text-amber-400">Locate Us</span>
          </h2>
          <div className="w-16 h-0.5 bg-amber-500 mx-auto mt-4" />
          <p className="text-stone-400 mt-4 text-xs sm:text-sm max-w-xl mx-auto text-center">
            Pristinely situated on Chandigarh–Nahan highway next to major local landmarks. Drop in for lunch, dinner, or custom private catering plans today.
          </p>
        </div>

        {/* Contact layout grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch" id="contact-info-grid">
          {/* Column A: Contact coordinates */}
          <div className="lg:col-span-5 space-y-8 flex flex-col justify-between" id="contact-details-panel">
            <div className="space-y-6">
              <h3 className="font-serif text-2xl text-stone-100 font-normal">
                Let's Start a <span className="italic text-amber-400">Conversation</span>
              </h3>
              <p className="text-stone-400 text-xs sm:text-sm leading-relaxed font-sans">
                Our customer managers are available daily to answer queries, reserve VIP corner tables, arrange customized kitty party buffet structures, or configure regional spice preferences for your guests.
              </p>
            </div>

            {/* Coordinates list */}
            <div className="space-y-6 py-6 border-y border-stone-850">
              {/* Address detail */}
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-amber-500/10 border border-amber-500/20 text-amber-400 flex items-center justify-center rounded-xs shrink-0 mt-0.5">
                  <MapPin size={18} />
                </div>
                <div>
                  <span className="text-[10px] uppercase tracking-wider text-amber-500 block">Registered Address</span>
                  <p className="text-stone-200 text-xs sm:text-sm leading-relaxed font-sans mt-0.5 font-medium">
                    The Local House <br />
                    Adjoining Bank of India, Chandigarh Nahan Road, <br />
                    Naraingarh, Ambala - 134203, Haryana, India
                  </p>
                </div>
              </div>

              {/* Phone call detail */}
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-amber-500/10 border border-amber-500/20 text-amber-400 flex items-center justify-center rounded-xs shrink-0 mt-0.5 animate-pulse">
                  <Phone size={18} />
                </div>
                <div>
                  <span className="text-[10px] uppercase tracking-wider text-amber-500 block">Interactive Hotlines</span>
                  <a
                    href="tel:+9991150789"
                    className="text-stone-200 hover:text-amber-400 text-sm sm:text-base font-bold font-mono tracking-wide mt-0.5 block transition-colors"
                  >
                    +91 99911 50789
                  </a>
                  <span className="text-[10px] text-stone-500">Tap phone code above to call instantly</span>
                </div>
              </div>

              {/* WhatsApp detail */}
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center rounded-xs shrink-0 mt-0.5">
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                    <path d="M12.004 2C6.48 2 2.004 6.477 2.004 12c0 1.762.456 3.48 1.323 5.006L2 22l5.138-1.348c1.47.8 3.116 1.22 4.866 1.22 5.524 0 10-4.477 10-10S17.528 2 12.004 2zm0 1.636c4.615 0 8.364 3.75 8.364 8.364 0 4.615-3.75 8.364-8.364 8.364-1.515 0-2.997-.403-4.296-1.168l-.307-.182-3.19.836.852-3.111-.2-.318c-.832-1.328-1.272-2.868-1.272-4.42 0-4.615 3.75-8.364 8.364-8.364zm-3.642 4.41c-.225 0-.442.053-.615.176-.17.12-.416.326-.416.793 0 .8.583 1.57.663 1.68.082.11 1.132 1.728 2.744 2.423.383.166.683.265.916.34.385.122.736.105 1.013.064.31-.046.953-.39 1.087-.77.134-.378.134-.702.094-.77-.04-.067-.148-.11-.311-.19-.162-.083-.954-.47-1.101-.524-.148-.054-.257-.08-.364.08-.108.163-.42.524-.515.63-.095.108-.19.122-.353.04-.162-.08-.684-.252-1.303-.804-.482-.43-.807-.96-.902-1.121-.094-.162-.01-.25.071-.33.073-.074.162-.19.243-.284.08-.095.108-.163.162-.27.054-.11.027-.204-.014-.285-.04-.08-.364-.88-.5-1.205-.13-.317-.263-.274-.364-.28-.094-.005-.203-.005-.31-.005z" />
                  </svg>
                </div>
                <div>
                  <span className="text-[10px] uppercase tracking-wider text-emerald-400 block font-medium">WhatsApp Booking Messenger</span>
                  <a
                    href="https://wa.me/919991150789?text=Hello%20The%20Local%20House!"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-stone-200 hover:text-emerald-400 text-sm sm:text-base font-bold font-mono tracking-wide mt-0.5 block transition-colors"
                  >
                    +91 99911 50789
                  </a>
                  <span className="text-[10px] text-stone-500">Send direct texts/questions on WhatsApp</span>
                </div>
              </div>

              {/* Serving Hours detail */}
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-amber-500/10 border border-amber-500/20 text-amber-400 flex items-center justify-center rounded-xs shrink-0 mt-0.5">
                  <Clock size={18} />
                </div>
                <div>
                  <span className="text-[10px] uppercase tracking-wider text-amber-500 block">Operational Hours</span>
                  <p className="text-stone-200 text-xs sm:text-sm mt-0.5 font-medium">
                    Open Daily: <span className="text-amber-400">11:00 AM – 11:00 PM</span>
                  </p>
                  <span className="text-[10px] text-stone-500">Full seven days service (including National Holidays)</span>
                </div>
              </div>
            </div>

            {/* Quick action triggers */}
            <div className="pt-4 space-y-4" id="contact-callouts-container">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <a
                  href="tel:+9991150789"
                  className="py-3 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-stone-950 font-serif text-xs uppercase tracking-widest font-bold shadow-md text-center rounded-xs flex items-center justify-center gap-1.5 transition-all"
                >
                  Call: 99911 50789
                </a>
                <a
                  href="https://wa.me/919991150789?text=Hello%20The%20Local%20House!"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-3 bg-emerald-600 hover:bg-emerald-500 text-stone-950 font-sans text-xs uppercase tracking-widest font-bold shadow-md text-center rounded-xs flex items-center justify-center gap-1.5 transition-all"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M12.004 2C6.48 2 2.004 6.477 2.004 12c0 1.762.456 3.48 1.323 5.006L2 22l5.138-1.348c1.47.8 3.116 1.22 4.866 1.22 5.524 0 10-4.477 10-10S17.528 2 12.004 2zm0 1.636c4.615 0 8.364 3.75 8.364 8.364 0 4.615-3.75 8.364-8.364 8.364-1.515 0-2.997-.403-4.296-1.168l-.307-.182-3.19.836.852-3.111-.2-.318c-.832-1.328-1.272-2.868-1.272-4.42 0-4.615 3.75-8.364 8.364-8.364zm-3.642 4.41c-.225 0-.442.053-.615.176-.17.12-.416.326-.416.793 0 .8.583 1.57.663 1.68.082.11 1.132 1.728 2.744 2.423.383.166.683.265.916.34.385.122.736.105 1.013.064.31-.046.953-.39 1.087-.77.134-.378.134-.702.094-.77-.04-.067-.148-.11-.311-.19-.162-.083-.954-.47-1.101-.524-.148-.054-.257-.08-.364.08-.108.163-.42.524-.515.63-.095.108-.19.122-.353.04-.162-.08-.684-.252-1.303-.804-.482-.43-.807-.96-.902-1.121-.094-.162-.01-.25.071-.33.073-.074.162-.19.243-.284.08-.095.108-.163.162-.27.054-.11.027-.204-.014-.285-.04-.08-.364-.88-.5-1.205-.13-.317-.263-.274-.364-.28-.094-.005-.203-.005-.31-.005z" />
                  </svg>
                  WhatsApp Chat
                </a>
                <a
                  href={directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-3 bg-stone-950 border border-stone-850 text-stone-300 hover:text-amber-400 text-xs uppercase font-serif tracking-widest font-semibold flex items-center justify-center gap-1.5 transition-colors rounded-xs"
                >
                  <span>Driving Routes</span>
                  <ExternalLink size={12} />
                </a>
              </div>

              {/* Online Delivery Section */}
              <div className="bg-stone-950/40 border border-stone-850 p-4 rounded-xs" id="contact-delivery-box">
                <span className="text-[10px] tracking-widest uppercase text-stone-400 block mb-2.5 font-mono">
                  🛵 Online Delivery Orders (Naraingarh)
                </span>
                <div className="grid grid-cols-2 gap-3">
                  <a
                    href="https://www.swiggy.com/city/naraingarh/the-local-house-nahan-road-lotton-chungi-rest374646?utm_source=GooglePlaceOrder&utm_campaign=GoogleMap&is_retargeting=true&media_source=GooglePlaceOrder"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-2 px-3 bg-[#FC8019]/15 hover:bg-[#FC8019] text-[#FC8019] hover:text-stone-950 border border-[#FC8019]/30 hover:border-transparent font-serif text-[11px] uppercase tracking-widest font-extrabold rounded-xs transition-all text-center flex items-center justify-center gap-1"
                  >
                    Swiggy 🛵
                  </a>
                  <a
                    href="https://www.zomato.com/ambala/the-local-house-naraingarh-locality/order"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-2 px-3 bg-[#E23744]/15 hover:bg-[#E23744] text-[#E23744] hover:text-white border border-[#E23744]/30 hover:border-transparent font-serif text-[11px] uppercase tracking-widest font-extrabold rounded-xs transition-all text-center flex items-center justify-center gap-1"
                  >
                    Zomato 🔴
                  </a>
                </div>
              </div>

              {/* Social Channels Section */}
              <div className="bg-stone-950/40 border border-stone-850 p-4 rounded-xs" id="contact-socials-box">
                <span className="text-[10px] tracking-widest uppercase text-stone-400 block mb-2.5 font-mono">
                  📸 Follow Our Social Journey
                </span>
                <div className="grid grid-cols-2 gap-3">
                  <a
                    href="https://www.instagram.com/thelocalhousenaraingarh/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-2.5 px-3 bg-stone-900 hover:bg-[#E1306C]/15 text-[#E1306C] hover:text-white border border-[#E1306C]/30 hover:border-transparent font-serif text-[11px] uppercase tracking-widest font-semibold rounded-xs transition-all text-center flex items-center justify-center gap-1.5"
                  >
                    <Instagram size={13} />
                    <span>Instagram</span>
                  </a>
                  <a
                    href="https://www.facebook.com/thelocalhousenaraingarh/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-2.5 px-3 bg-stone-900 hover:bg-[#1877F2]/15 text-[#1877F2] hover:text-white border border-[#1877F2]/30 hover:border-transparent font-serif text-[11px] uppercase tracking-widest font-semibold rounded-xs transition-all text-center flex items-center justify-center gap-1.5"
                  >
                    <Facebook size={13} />
                    <span>Facebook</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Column B: Embedded map rendering */}
          <div className="lg:col-span-7 flex flex-col justify-between" id="contact-map-layout">
            <div className="border border-stone-850 p-2.5 bg-stone-900 rounded-xs shadow-2xl h-full flex flex-col">
              {/* Google Map Embedded Iframe Area */}
              <div className="bg-stone-950/80 border border-stone-850 flex-1 min-h-[300px] w-full relative group overflow-hidden mb-3.5 rounded-xs">
                {/* Genuine map fallback graphics with highly creative design OR a real Google Map location Embed */}
                {/* To ensure an extremely interactive, polished result, we inject an elegant high-contrast dark-mode Google Maps iframe centered on Chandigarh-Nahan Road adjoining Bank Of India */}
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3448.513524673356!2d77.1274191!3d30.293674699999998!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390faf6644eb972b%3A0xeebd58e2397dddf0!2sThe%20Local%20House!5e0!3m2!1sen!2sin!4v1716500000000!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  style={{ border: 0, filter: "invert(90%) hue-rotate(180deg) contrast(120%) brightness(95%)" }}
                  allowFullScreen={false}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="The Local House Naraingarh Map Embed"
                  className="absolute inset-0 w-full h-full"
                />
              </div>

              {/* Map Footer note */}
              <div className="px-4 py-3 bg-stone-950 border border-stone-850 rounded-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs">
                <span className="text-stone-400 font-sans">
                  📍 Adjoining <strong className="text-stone-200">Bank of India</strong> branch on Chandigarh–Nahan Highway
                </span>
                <a
                  href={directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-amber-500 hover:text-amber-400 font-serif text-[11px] uppercase tracking-widest font-semibold flex items-center gap-1 shrink-0"
                >
                  Open in Google Maps
                  <ExternalLink size={12} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

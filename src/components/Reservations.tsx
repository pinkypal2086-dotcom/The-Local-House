/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Calendar, Clock, Users, Gift, MessageSquare, CheckCircle, Smartphone, User, Sparkles } from "lucide-react";
import { Reservation } from "../types";

export default function Reservations() {
  const [formData, setFormData] = useState<Reservation>({
    name: "",
    phone: "",
    date: "",
    time: "19:00",
    guests: 4,
    occasion: "Family Gathering",
    specialRequest: ""
  });

  const [formErrors, setFormErrors] = useState<{[key: string]: string}>({});
  const [successBooking, setSuccessBooking] = useState<{ referenceCode: string; data: Reservation } | null>(null);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  const occasions = [
    "Family Gathering",
    "Birthday Celebration",
    "Anniversary Event",
    "Romantic Couple Dining",
    "Casual Social Outing",
    "Kitty Party Special",
    "Business Meeting"
  ];

  const timeSlots = [
    "11:30", "12:00", "12:30", "13:00", "13:30", "14:00", "14:30", "15:00",
    "18:00", "18:30", "19:00", "19:30", "20:00", "20:30", "21:00", "21:30", "22:00"
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === "guests" ? parseInt(value) || 2 : value
    }));
    
    // Clear errors when typing
    if (formErrors[name]) {
      setFormErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Verification schema
    const errors: {[key: string]: string} = {};
    if (!formData.name.trim()) errors.name = "Guest name is required";
    if (!formData.phone.trim()) {
      errors.phone = "Phone number is required";
    } else if (!/^[0-9\s+-]{10,14}$/.test(formData.phone.replace(/\s+/g, ""))) {
      errors.phone = "Please provide an authentic phone format";
    }
    if (!formData.date) errors.date = "Reservation date is required";
    if (!formData.time) errors.time = "Dining slot is required";

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    setIsSubmitting(true);
    
    // Simulate luxury API response delay, then dispatch and open WhatsApp
    setTimeout(() => {
      const codeSuffix = Math.floor(1000 + Math.random() * 9000);
      const referenceCode = `TLH-${codeSuffix}`;
      
      const whatsappText = `*The Local House Table Reservation Request* 🍽️\n----------------------------------\n*Booking Code:* ${referenceCode}\n*Name:* ${formData.name}\n*Phone:* ${formData.phone}\n*Date:* ${formData.date}\n*Time Option:* ${formData.time} ${parseInt(formData.time.split(":")[0]) < 16 ? "Lunch" : "Dinner"}\n*Guests:* ${formData.guests} Persons\n*Occasion:* ${formData.occasion}\n${formData.specialRequest ? `*Special Request:* ${formData.specialRequest}` : ""}\n----------------------------------\nPlease confirm my premium vegetarian dining reservation. Thank you!`;
      
      const encodedMessage = encodeURIComponent(whatsappText);
      const destinationUrl = `https://wa.me/919991150789?text=${encodedMessage}`;
      
      setSuccessBooking({
        referenceCode,
        data: { ...formData }
      });
      setIsSubmitting(false);

      // Reset form variables
      setFormData({
        name: "",
        phone: "",
        date: "",
        time: "19:00",
        guests: 4,
        occasion: "Family Gathering",
        specialRequest: ""
      });

      // Safely open the WhatsApp link
      try {
        window.open(destinationUrl, "_blank");
      } catch (err) {
        console.error("Popup blocked, fallback available on button click:", err);
      }
    }, 1200);
  };

  return (
    <section id="reservations" className="py-24 bg-stone-950 relative overflow-hidden text-stone-100">
      {/* Visual luxury ambient backwash */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-amber-500/[0.02] rounded-full blur-3xl pointer-events-none -z-0" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Title Block */}
        <div className="text-center mb-12">
          <span className="text-amber-500 text-xs sm:text-sm font-sans font-medium tracking-[0.25em] uppercase block mb-3">
            Secure Your Table
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-stone-100 font-normal tracking-tight">
            Reserve An <span className="italic text-amber-400">Exclusive Table</span>
          </h2>
          <div className="w-16 h-0.5 bg-amber-500 mx-auto mt-4" />
          <p className="text-stone-400 mt-4 text-xs sm:text-sm max-w-xl mx-auto">
            Experience our legendary vegetarian multi-cuisine menu. We open daily until 11:00 PM. Book for family dining, anniversaries, kitty parties, or romantic outings.
          </p>
        </div>

        {/* Interactive Form or Confirmation screen */}
        {!successBooking ? (
          <div className="bg-stone-900 border border-stone-850 p-6 sm:p-10 rounded-sm shadow-2xl relative" id="booking-container">
            {/* Top decorative accent */}
            <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-amber-500 via-amber-600 to-amber-700" />

            {/* Direct WhatsApp Callout Banner */}
            <div className="mb-8 p-4 bg-emerald-950/30 border border-emerald-900/40 rounded-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-start gap-3">
                <div className="text-emerald-400 mt-0.5 shrink-0 bg-emerald-500/10 p-2 rounded-xs">
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                    <path d="M12.004 2C6.48 2 2.004 6.477 2.004 12c0 1.762.456 3.48 1.323 5.006L2 22l5.138-1.348c1.47.8 3.116 1.22 4.866 1.22 5.524 0 10-4.477 10-10S17.528 2 12.004 2zm0 1.636c4.615 0 8.364 3.75 8.364 8.364 0 4.615-3.75 8.364-8.364 8.364-1.515 0-2.997-.403-4.296-1.168l-.307-.182-3.19.836.852-3.111-.2-.318c-.832-1.328-1.272-2.868-1.272-4.42 0-4.615 3.75-8.364 8.364-8.364zm-3.642 4.41c-.225 0-.442.053-.615.176-.17.12-.416.326-.416.793 0 .8.583 1.57.663 1.68.082.11 1.132 1.728 2.744 2.423.383.166.683.265.916.34.385.122.736.105 1.013.064.31-.046.953-.39 1.087-.77.134-.378.134-.702.094-.77-.04-.067-.148-.11-.311-.19-.162-.083-.954-.47-1.101-.524-.148-.054-.257-.08-.364.08-.108.163-.42.524-.515.63-.095.108-.19.122-.353.04-.162-.08-.684-.252-1.303-.804-.482-.43-.807-.96-.902-1.121-.094-.162-.01-.25.071-.33.073-.074.162-.19.243-.284.08-.095.108-.163.162-.27.054-.11.027-.204-.014-.285-.04-.08-.364-.88-.5-1.205-.13-.317-.263-.274-.364-.28-.094-.005-.203-.005-.31-.005z" />
                  </svg>
                </div>
                <div className="text-left">
                  <h4 className="text-xs font-semibold text-emerald-400 uppercase tracking-widest">Connect on WhatsApp</h4>
                  <p className="text-stone-300 text-xs mt-1">
                    Book directly with our desk on WhatsApp instead of filling out this form. Tap the button to chat.
                  </p>
                </div>
              </div>
              <a
                href="https://wa.me/919991150789?text=Hello%20The%20Local%20House!%250AI%20would%20like%20to%20reserve%20a%20premium%20table%20please.%20Can%20you%20help%20me%20with%20availability%3F"
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 bg-emerald-500 hover:bg-emerald-400 text-stone-950 font-sans text-[11px] font-bold uppercase tracking-widest px-4 py-3 rounded-xs flex items-center justify-center gap-1.5 transition-all text-center shadow-lg shadow-emerald-500/10 cursor-pointer"
              >
                Chat on WhatsApp
              </a>
            </div>

            <form onSubmit={handleFormSubmit} className="space-y-6" id="reservation-booking-form">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Guest Name */}
                <div className="space-y-1.5 flex flex-col items-start w-full">
                  <label className="text-[11px] uppercase tracking-wider text-stone-400 font-medium flex items-center gap-1.5">
                    <User size={12} className="text-amber-500" />
                    Full Guest Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Enter your name"
                    className={`w-full bg-stone-950 border text-xs sm:text-sm px-4 py-3 rounded-xs outline-none focus:border-amber-500/50 transition-colors ${
                      formErrors.name ? "border-red-500" : "border-stone-800"
                    }`}
                    id="booking-name-input"
                  />
                  {formErrors.name && (
                    <span className="text-[10px] text-red-500 font-medium">{formErrors.name}</span>
                  )}
                </div>

                {/* Guest Phone */}
                <div className="space-y-1.5 flex flex-col items-start w-full">
                  <label className="text-[11px] uppercase tracking-wider text-stone-400 font-medium flex items-center gap-1.5">
                    <Smartphone size={12} className="text-amber-500" />
                    Mobile Number
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="e.g. 99911 50789"
                    className={`w-full bg-stone-950 border text-xs sm:text-sm px-4 py-3 rounded-xs outline-none focus:border-amber-500/50 transition-colors ${
                      formErrors.phone ? "border-red-500" : "border-stone-800"
                    }`}
                    id="booking-phone-input"
                  />
                  {formErrors.phone && (
                    <span className="text-[10px] text-red-500 font-medium">{formErrors.phone}</span>
                  )}
                </div>

                {/* Booking Date */}
                <div className="space-y-1.5 flex flex-col items-start w-full">
                  <label className="text-[11px] uppercase tracking-wider text-stone-400 font-medium flex items-center gap-1.5">
                    <Calendar size={12} className="text-amber-500" />
                    Preferred Dining Date
                  </label>
                  <input
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleInputChange}
                    className={`w-full bg-stone-950 border text-xs sm:text-sm px-4 py-3 rounded-xs outline-none focus:border-amber-500/50 transition-colors ${
                      formErrors.date ? "border-red-500" : "border-stone-800"
                    }`}
                    id="booking-date-input"
                  />
                  {formErrors.date && (
                    <span className="text-[10px] text-red-500 font-medium">{formErrors.date}</span>
                  )}
                </div>

                {/* Booking Time Slots */}
                <div className="space-y-1.5 flex flex-col items-start w-full">
                  <label className="text-[11px] uppercase tracking-wider text-stone-400 font-medium flex items-center gap-1.5">
                    <Clock size={12} className="text-amber-500" />
                    Dining Time Slot
                  </label>
                  <select
                    name="time"
                    value={formData.time}
                    onChange={handleInputChange}
                    className="w-full bg-stone-950 border border-stone-850 text-xs sm:text-sm px-4 py-3 rounded-xs outline-none focus:border-amber-500/50 text-stone-300 transition-colors cursor-pointer"
                    id="booking-time-select"
                  >
                    {timeSlots.map((slot) => (
                      <option key={slot} value={slot} className="bg-stone-950">
                        {slot} {parseInt(slot.split(":")[0]) < 16 ? "Lunch" : "Dinner"}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Guests count */}
                <div className="space-y-1.5 flex flex-col items-start w-full">
                  <label className="text-[11px] uppercase tracking-wider text-stone-400 font-medium flex items-center gap-1.5">
                    <Users size={12} className="text-amber-500" />
                    Total Guests
                  </label>
                  <select
                    name="guests"
                    value={formData.guests}
                    onChange={handleInputChange}
                    className="w-full bg-stone-950 border border-stone-850 text-xs sm:text-sm px-4 py-3 rounded-xs outline-none focus:border-amber-500/50 text-stone-300 transition-colors cursor-pointer"
                    id="booking-guests-select"
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 15, 20].map((num) => (
                      <option key={num} value={num} className="bg-stone-950">
                        {num} {num === 1 ? "Person" : "Guests"}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Special Occasion */}
                <div className="space-y-1.5 flex flex-col items-start w-full">
                  <label className="text-[11px] uppercase tracking-wider text-stone-400 font-medium flex items-center gap-1.5">
                    <Gift size={12} className="text-amber-500" />
                    Dining Occasion
                  </label>
                  <select
                    name="occasion"
                    value={formData.occasion}
                    onChange={handleInputChange}
                    className="w-full bg-stone-950 border border-stone-850 text-xs sm:text-sm px-4 py-3 rounded-xs outline-none focus:border-amber-500/50 text-stone-300 transition-colors cursor-pointer"
                    id="booking-occasion-select"
                  >
                    {occasions.map((occ) => (
                      <option key={occ} value={occ} className="bg-stone-950">
                        {occ}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Special message field */}
              <div className="space-y-1.5 flex flex-col items-start w-full">
                <label className="text-[11px] uppercase tracking-wider text-stone-400 font-medium flex items-center gap-1.5">
                  <MessageSquare size={12} className="text-amber-500" />
                  Special Requests (Optional)
                </label>
                <textarea
                  name="specialRequest"
                  value={formData.specialRequest}
                  onChange={handleInputChange}
                  rows={3}
                  placeholder="Tell us if you want Jain preparation (no garlic/onion), a high-chair for a toddler, anniversary flower accents, or custom celebratory cake orders."
                  className="w-full bg-stone-950 border border-stone-800 text-xs sm:text-sm px-4 py-3 rounded-xs outline-none focus:border-amber-500/50 transition-colors resize-none"
                  id="booking-requests-input"
                />
              </div>

              {/* Notice line */}
              <div className="p-3 bg-stone-950/80 border border-stone-850 text-[11px] sm:text-xs text-stone-400 text-left rounded-xs">
                ✨ <strong className="text-amber-500">Event Notice:</strong> For grand parties, kitty parties, pre-wedding gatherings, or customized corporate dinners of over 20 guests, please contact our general manager directly at <a href="tel:+9991150789" className="text-amber-400 underline font-semibold font-mono">99911 50789</a> to secure dedicated group menus and exclusive seating layouts.
              </div>

              {/* Primary action button */}
              <div className="pt-4">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 disabled:from-amber-700 disabled:to-amber-800 text-stone-950 font-serif text-sm uppercase tracking-widest font-bold shadow-xl shadow-amber-500/10 active:scale-[0.99] transition-all cursor-pointer rounded-xs"
                  id="booking-submit-btn"
                >
                  {isSubmitting ? "Validating Seat Availability..." : "Confirm My Table Reservation"}
                </button>
              </div>
            </form>
          </div>
        ) : (
          /* High-end luxurious voucher slip display */
          <div className="bg-stone-900 border border-amber-500/30 p-8 sm:p-12 text-center rounded-sm shadow-2xl relative max-w-2xl mx-auto" id="booking-voucher-slip">
            <div className="w-16 h-16 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-8 h-8 fill-current" viewBox="0 0 24 24">
                <path d="M12.004 2C6.48 2 2.004 6.477 2.004 12c0 1.762.456 3.48 1.323 5.006L2 22l5.138-1.348c1.47.8 3.116 1.22 4.866 1.22 5.524 0 10-4.477 10-10S17.528 2 12.004 2zm0 1.636c4.615 0 8.364 3.75 8.364 8.364 0 4.615-3.75 8.364-8.364 8.364-1.515 0-2.997-.403-4.296-1.168l-.307-.182-3.19.836.852-3.111-.2-.318c-.832-1.328-1.272-2.868-1.272-4.42 0-4.615 3.75-8.364 8.364-8.364zm-3.642 4.41c-.225 0-.442.053-.615.176-.17.12-.416.326-.416.793 0 .8.583 1.57.663 1.68.082.11 1.132 1.728 2.744 2.423.383.166.683.265.916.34.385.122.736.105 1.013.064.31-.046.953-.39 1.087-.77.134-.378.134-.702.094-.77-.04-.067-.148-.11-.311-.19-.162-.083-.954-.47-1.101-.524-.148-.054-.257-.08-.364.08-.108.163-.42.524-.515.63-.095.108-.19.122-.353.04-.162-.08-.684-.252-1.303-.804-.482-.43-.807-.96-.902-1.121-.094-.162-.01-.25.071-.33.073-.074.162-.19.243-.284.08-.095.108-.163.162-.27.054-.11.027-.204-.014-.285-.04-.08-.364-.88-.5-1.205-.13-.317-.263-.274-.364-.28-.094-.005-.203-.005-.31-.005z" />
              </svg>
            </div>

            <span className="text-[11px] font-mono tracking-widest uppercase text-emerald-400 block mb-1">
              RESERVATION PREPARED
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl text-stone-100 font-normal">
              Finalize on WhatsApp
            </h3>
            <p className="text-stone-400 text-xs sm:text-sm mt-3 max-w-md mx-auto">
              We have compiled your reservation table request! <strong className="text-stone-300">Tap below to open WhatsApp</strong> to send this message and secure instant confirmation.
            </p>

            {/* Voucher Box */}
            <div className="border border-stone-800 bg-stone-950 p-6 rounded-xs my-8 text-left relative overflow-hidden">
              {/* Corner circles like a real ticket */}
              <div className="absolute top-1/2 -left-3 w-6 h-6 bg-stone-900 rounded-full -translate-y-1/2 border-r border-stone-800" />
              <div className="absolute top-1/2 -right-3 w-6 h-6 bg-stone-900 rounded-full -translate-y-1/2 border-l border-stone-800" />

              <div className="text-center pb-4 border-b border-stone-850/60 mb-4">
                <span className="text-[10px] font-mono uppercase text-stone-500 block">Draft Reference code</span>
                <span className="font-mono text-amber-400 text-lg font-bold tracking-wider">{successBooking.referenceCode}</span>
              </div>

              <div className="grid grid-cols-2 gap-y-4 gap-x-6 text-xs font-mono">
                <div>
                  <span className="text-stone-550 block text-[9px] uppercase tracking-wider">Host Guest</span>
                  <span className="text-stone-200 text-sm font-sans">{successBooking.data.name}</span>
                </div>
                <div>
                  <span className="text-stone-550 block text-[9px] uppercase tracking-wider">Contact Phone</span>
                  <span className="text-stone-200 text-sm">{successBooking.data.phone}</span>
                </div>
                <div>
                  <span className="text-stone-550 block text-[9px] uppercase tracking-wider">Selected Date</span>
                  <span className="text-stone-200 text-sm">{successBooking.data.date}</span>
                </div>
                <div>
                  <span className="text-stone-550 block text-[9px] uppercase tracking-wider">Time Slot</span>
                  <span className="text-stone-200 text-sm">{successBooking.data.time} {parseInt(successBooking.data.time.split(":")[0]) < 16 ? "Lunch" : "Dinner"}</span>
                </div>
                <div>
                  <span className="text-stone-550 block text-[9px] uppercase tracking-wider">Table Size</span>
                  <span className="text-stone-100 text-sm font-sans">{successBooking.data.guests} Guests</span>
                </div>
                <div>
                  <span className="text-stone-550 block text-[9px] uppercase tracking-wider">Occasion</span>
                  <span className="text-amber-500 font-sans font-medium text-xs sm:text-sm">{successBooking.data.occasion}</span>
                </div>
              </div>

              {successBooking.data.specialRequest && (
                <div className="mt-4 pt-4 border-t border-stone-850/60 text-xs">
                  <span className="text-stone-550 block text-[9px] uppercase tracking-wider mb-1">Tailored Instructions</span>
                  <p className="text-stone-400 italic font-sans">"{successBooking.data.specialRequest}"</p>
                </div>
              )}
            </div>

            {/* Main Action to Dispatch WhatsApp */}
            <div className="mb-6">
              <a
                href={`https://wa.me/919991150789?text=${encodeURIComponent(
                  `*The Local House Table Reservation Request* 🍽️\n----------------------------------\n*Booking Code:* ${successBooking.referenceCode}\n*Name:* ${successBooking.data.name}\n*Phone:* ${successBooking.data.phone}\n*Date:* ${successBooking.data.date}\n*Time Option:* ${successBooking.data.time} ${parseInt(successBooking.data.time.split(":")[0]) < 16 ? "Lunch" : "Dinner"}\n*Guests:* ${successBooking.data.guests} Persons\n*Occasion:* ${successBooking.data.occasion}\n${successBooking.data.specialRequest ? `*Special Request:* ${successBooking.data.specialRequest}` : ""}\n----------------------------------\nPlease confirm my premium vegetarian dining reservation. Thank you!`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-4 bg-emerald-600 hover:bg-emerald-500 text-stone-950 font-sans text-sm uppercase tracking-widest font-bold shadow-xl shadow-emerald-600/10 active:scale-[0.99] transition-all cursor-pointer rounded-xs flex items-center justify-center gap-2"
                id="booking-whatsapp-dispatch-btn"
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M12.004 2C6.48 2 2.004 6.477 2.004 12c0 1.762.456 3.48 1.323 5.006L2 22l5.138-1.348c1.47.8 3.116 1.22 4.866 1.22 5.524 0 10-4.477 10-10S17.528 2 12.004 2zm0 1.636c4.615 0 8.364 3.75 8.364 8.364 0 4.615-3.75 8.364-8.364 8.364-1.515 0-2.997-.403-4.296-1.168l-.307-.182-3.19.836.852-3.111-.2-.318c-.832-1.328-1.272-2.868-1.272-4.42 0-4.615 3.75-8.364 8.364-8.364zm-3.642 4.41c-.225 0-.442.053-.615.176-.17.12-.416.326-.416.793 0 .8.583 1.57.663 1.68.082.11 1.132 1.728 2.744 2.423.383.166.683.265.916.34.385.122.736.105 1.013.064.31-.046.953-.39 1.087-.77.134-.378.134-.702.094-.77-.04-.067-.148-.11-.311-.19-.162-.083-.954-.47-1.101-.524-.148-.054-.257-.08-.364.08-.108.163-.42.524-.515.63-.095.108-.19.122-.353.04-.162-.08-.684-.252-1.303-.804-.482-.43-.807-.96-.902-1.121-.094-.162-.01-.25.071-.33.073-.074.162-.19.243-.284.08-.095.108-.163.162-.27.054-.11.027-.204-.014-.285-.04-.08-.364-.88-.5-1.205-.13-.317-.263-.274-.364-.28-.094-.005-.203-.005-.31-.005z" />
                </svg>
                Send Request via WhatsApp
              </a>
            </div>

            {/* Quick Actions */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                onClick={() => setSuccessBooking(null)}
                className="w-full sm:w-auto px-6 py-2.5 bg-stone-900 hover:bg-stone-850 border border-stone-800 text-stone-300 text-xs font-serif uppercase tracking-widest transition-all rounded-xs cursor-pointer"
              >
                Book Another Table
              </button>
              <a
                href="https://maps.google.com/?q=The+Local+House+Naraingarh+adjoining+Bank+of+India+Chandigarh+Nahan+Road"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-6 py-2.5 bg-stone-800 hover:bg-stone-750 text-stone-200 text-xs font-serif uppercase tracking-widest transition-all rounded-xs flex items-center justify-center gap-1.5"
              >
                Get Road Directions
              </a>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

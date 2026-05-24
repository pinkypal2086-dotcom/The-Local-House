/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { TESTIMONIALS } from "../data";
import { Testimonial } from "../types";
import { Star, MessageCircle, Quote, ThumbsUp, PenTool, CheckCircle } from "lucide-react";

export default function Reviews() {
  const [reviewsList, setReviewsList] = useState<Testimonial[]>(TESTIMONIALS);
  const [isFormOpen, setIsFormOpen] = useState<boolean>(false);
  const [newReview, setNewReview] = useState({
    name: "",
    rating: 5,
    location: "Naraingarh",
    comment: ""
  });
  const [formError, setFormError] = useState<string>("");
  const [formSuccess, setFormSuccess] = useState<boolean>(false);

  // Quick stats computed locally
  const averageRating = 4.8; 
  const totalVerifiedRatings = 634; // Authentic from Justdial snippet

  const handleRatingChange = (score: number) => {
    setNewReview((prev) => ({ ...prev, rating: score }));
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setNewReview((prev) => ({ ...prev, [name]: value }));
    if (formError) setFormError("");
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!newReview.name.trim()) {
      setFormError("Guest name is required");
      return;
    }
    if (!newReview.comment.trim() || newReview.comment.length < 10) {
      setFormError("Please provide a helpful feedback comment (min 10 characters)");
      return;
    }

    const createdReview: Testimonial = {
      id: `custom-t-${Date.now()}`,
      name: newReview.name,
      location: newReview.location.trim() || "Visitor",
      rating: newReview.rating,
      comment: newReview.comment,
      date: "Just now"
    };

    setReviewsList((prev) => [createdReview, ...prev]);
    setNewReview({
      name: "",
      rating: 5,
      location: "Naraingarh",
      comment: ""
    });
    setFormSuccess(true);
    setFormError("");
    
    // Auto collapse after successful submission delay
    setTimeout(() => {
      setIsFormOpen(false);
      setFormSuccess(false);
    }, 2000);
  };

  const renderStars = (ratingValue: number) => {
    return (
      <div className="flex items-center gap-0.5">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            size={14}
            className={`${
              i < ratingValue ? "fill-amber-500 text-amber-500" : "text-stone-700"
            }`}
          />
        ))}
      </div>
    );
  };

  return (
    <section id="testimonials" className="py-24 bg-stone-950 relative overflow-hidden text-left">
      {/* Decorative backwash */}
      <div className="absolute right-0 bottom-0 w-96 h-96 bg-amber-500/[0.01] rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Title Block */}
        <div className="text-center mb-16">
          <span className="text-amber-500 text-xs sm:text-sm font-sans font-medium tracking-[0.25em] uppercase block mb-3">
            Guest Testimonials
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-stone-100 font-normal tracking-tight">
            Loved by <span className="italic text-amber-400">Local Families</span>
          </h2>
          <div className="w-16 h-0.5 bg-amber-500 mx-auto mt-4" />
          
          {/* Quick Stats overview panel */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-6 text-stone-400 text-xs" id="reviews-stats-panel">
            <div className="flex items-center gap-2 border-r border-stone-850 pr-6">
              <span className="text-stone-100 text-lg sm:text-xl font-bold font-serif">4.2 ★</span>
              <span>General Justdial Rating</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-stone-100 text-base sm:text-lg font-bold font-mono">634+</span>
              <span>Verified Patron Reviews</span>
            </div>
          </div>
        </div>

        {/* Action: Toggle form trigger */}
        <div className="flex justify-center mb-12" id="reviews-trigger-panel">
          {!isFormOpen && (
            <button
              onClick={() => setIsFormOpen(true)}
              className="px-6 py-3 bg-stone-900 hover:bg-stone-850 border border-stone-800 text-amber-500 hover:text-amber-400 text-xs uppercase tracking-widest font-serif rounded-xs flex items-center gap-2 transition-all cursor-pointer shadow-md"
            >
              <PenTool size={14} />
              <span>Compose Dinner Review</span>
            </button>
          )}
        </div>

        {/* Interactive write a review form */}
        {isFormOpen && (
          <div className="max-w-xl mx-auto bg-stone-900 border border-stone-800 p-6 sm:p-8 rounded-sm shadow-xl mb-12 relative" id="reviews-input-form-box">
            <h3 className="font-serif text-lg text-stone-100 mb-4 flex items-center gap-2">
              <MessageCircle size={18} className="text-amber-500" />
              How was your experience with us?
            </h3>

            {formSuccess ? (
              <div className="text-center py-6 space-y-2">
                <CheckCircle size={36} className="text-green-500 mx-auto mb-2" />
                <p className="text-stone-200 font-serif text-base">Thank your for your review!</p>
                <p className="text-stone-400 text-xs">Your opinion is precious to our kitchen staff.</p>
              </div>
            ) : (
              <form onSubmit={handleReviewSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Guest Name */}
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase tracking-wider text-stone-400">Guest Name</label>
                    <input
                      type="text"
                      name="name"
                      value={newReview.name}
                      onChange={handleInputChange}
                      placeholder="e.g. Anand Soni"
                      className="w-full bg-stone-950 border border-stone-800 text-xs px-3 py-2.5 rounded-xs outline-none text-stone-200 focus:border-amber-500/50 transition-colors"
                    />
                  </div>

                  {/* Guest City */}
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase tracking-wider text-stone-400">Your Location / City</label>
                    <input
                      type="text"
                      name="location"
                      value={newReview.location}
                      onChange={handleInputChange}
                      placeholder="e.g. Naraingarh local"
                      className="w-full bg-stone-950 border border-stone-800 text-xs px-3 py-2.5 rounded-xs outline-none text-stone-200 focus:border-amber-500/50 transition-colors"
                    />
                  </div>
                </div>

                {/* Star rating selector */}
                <div className="space-y-1 text-left">
                  <label className="text-[10px] uppercase tracking-wider text-stone-400 block mb-1">Star Assessment</label>
                  <div className="flex items-center gap-1.5 bg-stone-950 border border-stone-800 p-2.5 rounded-xs max-w-[200px]">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <button
                        type="button"
                        key={i}
                        onClick={() => handleRatingChange(i + 1)}
                        className="text-stone-605 hover:scale-110 active:scale-95 transition-all text-stone-500 cursor-pointer"
                        title={`Give ${i + 1} Stars`}
                      >
                        <Star
                          size={18}
                          className={`${
                            i < newReview.rating
                              ? "fill-amber-500 text-amber-500"
                              : "text-stone-700 hover:text-amber-500/50"
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>

                {/* Comment area */}
                <div className="space-y-1">
                  <label className="text-[10px] uppercase tracking-wider text-stone-400">Your Review Remark</label>
                  <textarea
                    name="comment"
                    value={newReview.comment}
                    onChange={handleInputChange}
                    rows={3}
                    placeholder="Describe our food quality, tandoor flavours, staff behavior, hygiene etc."
                    className="w-full bg-stone-950 border border-stone-800 text-xs px-3 py-2.5 rounded-xs outline-none text-stone-200 focus:border-amber-500/50 transition-colors resize-none"
                  />
                </div>

                {formError && <p className="text-[10px] text-red-500 font-medium">{formError}</p>}

                {/* Submit button group */}
                <div className="flex items-center gap-3 pt-2">
                  <button
                    type="submit"
                    className="flex-1 py-2.5 bg-amber-500 hover:bg-amber-600 text-stone-950 font-serif text-xs uppercase tracking-widest font-bold rounded-xs cursor-pointer shadow-md"
                  >
                    Submit Review Slip
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsFormOpen(false)}
                    className="px-4 py-2.5 bg-transparent hover:bg-stone-800 text-stone-400 text-xs uppercase font-serif tracking-widest rounded-xs"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}
          </div>
        )}

        {/* Reviews dynamic responsive display slider/grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6" id="reviews-cards-grid">
          {reviewsList.map((review) => (
            <div
              key={review.id}
              className="bg-stone-900/40 border border-stone-900 hover:border-amber-500/10 p-6 sm:p-8 rounded-xs relative group transition-all duration-300 flex flex-col justify-between"
              id={`review-card-${review.id}`}
            >
              <div>
                {/* Quotation icon overlay */}
                <Quote className="absolute right-6 top-6 text-stone-800 h-10 w-10 pointer-events-none select-none opacity-40 group-hover:text-amber-500/10 transition-colors" />

                {/* Top star rating */}
                <div className="mb-4">
                  {renderStars(review.rating)}
                </div>

                {/* Comment text */}
                <p className="text-stone-300 text-xs sm:text-sm leading-relaxed mb-6 italic font-sans">
                  "{review.comment}"
                </p>
              </div>

              {/* Author info */}
              <div className="pt-4 border-t border-stone-950 flex items-center justify-between text-xs text-stone-400">
                <div className="flex flex-col">
                  <span className="font-serif text-stone-200 font-medium text-sm">
                    {review.name}
                  </span>
                  <span className="text-[10px] text-stone-500 uppercase tracking-widest">
                    {review.location}
                  </span>
                </div>
                <div className="flex items-center gap-1 text-[10px] text-stone-550">
                  <span>{review.date}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

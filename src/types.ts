/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  isSignature?: boolean;
  allergenInfo?: string[];
  spiceLevel?: 1 | 2 | 3 | 0; // 0 = non-spicy, 3 = extra hot
  tag?: string; // e.g., "Chef's Special", "Best Seller", "House Crafted"
}

export interface DishDetails extends MenuItem {
  image: string;
  tastingNote: string;
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Reservation {
  name: string;
  phone: string;
  date: string;
  time: string;
  guests: number;
  occasion: string;
  specialRequest?: string;
}

export interface GalleryItem {
  id: string;
  url: string;
  title: string;
  category: "ambience" | "culinary" | "gatherings";
}

export interface PhysicalMenuPage {
  id: string;
  url: string;
  title: string;
  description: string;
}

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MenuItem, DishDetails, Testimonial, GalleryItem, PhysicalMenuPage } from "./types";

// Images generated for the application
export const HERO_AMBIANCE_IMG = "data:image/jpeg;base64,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~Eit9fN9Z6F/N1pU5jS6K5/U9R+NKjQXAn0RPl7yK4vU/L/XNOnfbyrrEshQ5ff09vpooCAmYHeB6x8aeSntX6/jUhpXW09evvq7bGwA6IAd/fSAonTf2vXXid9p8fwrTfmLZ6X+gZrn8isZ5vM0UBmvTf4v4v9q8S6eyr|tB2W0Y6Tq3t1rfChW7L8eNTS9OfyIn8Hszp1I6Y66mZ/6rGatC6H/C1WXY2AabUhQfSTBAt7Zk8aF2S8XInuV6O7644+XwoL3YvX1EAdntrj09+7Xn6K99N6efH/WnKkR66VfS9Z99Kuz9pXrPxpUDId063v7ffUdp/qG1pB8f9KVT6n+O0X7N2R49qV7RPlWIdv6Z6g/1KVTbW4vVff/n+rYdfVbTjNMc6VTpD9r+RInG2fXTZPlvX5YV9FPh00bC+VTp9H9W8euzgK9fI5dfNOn/TUt9D9G70fTf/ADfCqI6V+T66WvH7/upUqyexofSfcS09v8dO4q0u06+uvKVCKyw+Z8rX9dPM8u/3d1KlTE/aOndgY0YfDlxSbyLCOZ591Dsf8qmK6M4vL0YnKlKVAkWzGZgXjSKVKn6F3X7ThS7L90ZHtnfDEYpxSXClSUmwygfCoycQ1XlKrkcZp8+p1mU/X0/6WpVMn7N45p89/ypVIW3+x7C+i7P0UqVAYuPInLSuvofpOnXlyVv8At4V0vKj0b+FexypVIlX4fqXTYGx23VbQQoEId6TKIFrH3A2oXgvk8fF/nqx6Xb7OVKlUfEm3WovWPGo3pZ6fkT2pXnPfRDeP5O0NZ0KeW6IymZAMidO69KlV2LJJyqyXW4YY5PSttgH8ouF+cI6RKwF9Wb3g208TVq+UHeBfzbCuZAnrKBykxqNY7BSpVT/lKTo2dPBY4Sklx9TNPyp9N9P10ubRz9/wpxD6Bv/Uf2uVKlS8BfTf1OfZ9G+VqUpUvAjZ9D7P/9k=";
export const PANEER_TIKKA_IMG = "/src/assets/images/paneer_tikka_luxury_1779610713190.png";
export const BEVERAGE_IMG = "/src/assets/images/luxury_beverage_1779610733155.png";
export const DAL_MAKHANI_IMG = "/src/assets/images/luxury_dal_makhani_1779614180060.png";
export const TANDOORI_PLATTER_IMG = "/src/assets/images/luxury_tandoori_platter_1779614374781.png";

export const MENU_CATEGORIES = [
  { id: "starters", name: "Veg Starters", icon: "Flame" },
  { id: "paneer", name: "Paneer Specialties", icon: "Sparkles" },
  { id: "tandoori", name: "Tandoori Items", icon: "Compass" },
  { id: "chaap", name: "Chaap Specialties", icon: "UtensilsCrossed" },
  { id: "momos", name: "Gourmet Momos", icon: "CircleDot" },
  { id: "noodles", name: "Noodle Blends", icon: "Milestone" },
  { id: "chinese", name: "Chinese Mains", icon: "Grid" },
  { id: "classics", name: "Indian Classics", icon: "Heart" },
  { id: "platters", name: "Signature Platters", icon: "Layers" }
];

export const MENU_ITEMS: MenuItem[] = [
  // Veg Starters
  {
    id: "v-manchurian",
    name: "Golden Veg Manchurian",
    description: "Finely chopped fresh seasonal vegetable dumplings, glazed in our house-crafted light dark soy and fresh ginger infusion.",
    price: 295,
    category: "starters",
    spiceLevel: 1,
    tag: "Best Seller"
  },
  {
    id: "honey-chilli",
    name: "Crisp Honey Chilli Potato",
    description: "Hand-cut crispy potatoes tossed with roasted sesame, fresh spring scallions, and a premium organic honey glaze.",
    price: 275,
    category: "starters",
    spiceLevel: 1
  },
  
  // Paneer Specialties
  {
    id: "p-butter-masala",
    name: "Royal Paneer Butter Masala",
    description: "Charcoal-roasted cottage cheese cubes simmered in a velvet-textured pomodoro sauce, finished with fresh butter and dry fenugreek leaves.",
    price: 360,
    category: "paneer",
    isSignature: true,
    spiceLevel: 1,
    tag: "Chef's Recommendation"
  },
  {
    id: "kadhai-paneer",
    name: "Artisanal Kadhai Paneer",
    description: "Fresh cottage cheese wok-tossed with sweet bell peppers, red onions, and hand-crushed aromatic copper-pot spices.",
    price: 350,
    category: "paneer",
    spiceLevel: 2,
    tag: "Crowd Favorite"
  },
  {
    id: "paneer-lababdar",
    name: "Paneer Lababdar",
    description: "Grated and cubed cottage cheese served in an ultra-luxurious cashew-nut and fresh tomato gravy with ginger juliennes.",
    price: 365,
    category: "paneer",
    spiceLevel: 1
  },

  // Tandoori Items
  {
    id: "paneer-tikka-classic",
    name: "House Special Paneer Tikka",
    description: "Succulent cubes of fresh house-made cottage cheese marinated with Kashmiri red chilies and hand-crushed roasted spices, cooked in our clay tandoor.",
    price: 340,
    category: "tandoori",
    spiceLevel: 2
  },
  {
    id: "paneer-malai",
    name: "Paneer Malai Tikka Premium",
    description: "Delicate cheese chunks marinated in fresh heavy cream, ground green cardamom, and cashew paste, char-grilled till soft perfection.",
    price: 355,
    category: "tandoori",
    isSignature: true,
    spiceLevel: 0,
    tag: "House Craft"
  },
  {
    id: "paneer-achari",
    name: "Paneer Achari Tikka",
    description: "Paneer triangles treated with tangy pickled spice marinade and lemon nectar, baked on skewers over smoldering embers.",
    price: 345,
    category: "tandoori",
    spiceLevel: 2
  },

  // Chaap Specialties
  {
    id: "soya-tikka-chaap",
    name: "Signature Soya Tikka Chaap",
    description: "Marinated high-protein soy skewers baked in the tandoor and basted with melted butter and fresh lime juice.",
    price: 310,
    category: "chaap",
    spiceLevel: 2,
    tag: "High Protein"
  },
  {
    id: "afghani-chaap",
    name: "Melt-In-Mouth Afghani Chaap",
    description: "Soy skewers bathed in a rich garlic cream, yogurt, and toasted white pepper mixture, slow cooked to a tender glaze.",
    price: 325,
    category: "chaap",
    spiceLevel: 0
  },
  {
    id: "masala-chaap",
    name: "Spiced Masala Chaap Gravy",
    description: "Tender roasted soy pieces served in a luscious, spicy semi-dry thick onion and bell pepper gravy.",
    price: 320,
    category: "chaap",
    spiceLevel: 3
  },

  // Momos
  {
    id: "tandoori-momos",
    name: "Clay-Oven Tandoori Momos",
    description: "Steamed vegetable dumplings coated in a fiery yogurt spice paste, flame-charred in the clay tandoor and garnished with fresh coriander.",
    price: 260,
    category: "momos",
    isSignature: true,
    spiceLevel: 2,
    tag: "Signature Starter"
  },
  {
    id: "kurkure-momos",
    name: "Golden Kurkure Momos",
    description: "Crunch-crusted dumplings packed with seasoned sprouts and cabbage, deep fried to amber gold and served with hot garlic-chilli dip.",
    price: 245,
    category: "momos",
    spiceLevel: 2
  },
  {
    id: "veg-steamed-momos",
    name: "Crystal Steamed Veg Dumplings",
    description: "Translucent thin wrappers filled with minced exotic greens, served with our dynamic tomato-sesame Himalayan dip.",
    price: 210,
    category: "momos",
    spiceLevel: 1
  },

  // Noodles
  {
    id: "hakka-noodles",
    name: "Gourmet Veg Hakka Noodles",
    description: "Wok-fried high-quality wheat noodles tossed with crisp juliennes of carrot, cabbage, and sweet pepper in a seasoned wok oil.",
    price: 240,
    category: "noodles",
    spiceLevel: 1
  },
  {
    id: "chilli-garlic-noodles",
    name: "Sichuan Chilli Garlic Noodles",
    description: "Spicy and pungent eggless noodles tossed with hand-pounded red fire chiles, burnt garlic flakes, and a splash of rice vinegar.",
    price: 255,
    category: "noodles",
    spiceLevel: 3,
    tag: "Extra Fiery"
  },

  // Chinese Mains
  {
    id: "paneer-chilli",
    name: "Wok-Tossed Paneer Chilli Dry",
    description: "Crispy cottage cheese squares, red and yellow peppers, and red onions tossed with premium dark soy oil and garlic glaze.",
    price: 320,
    category: "chinese",
    spiceLevel: 2
  },
  {
    id: "veg-manchurian-gravy",
    name: "Veg Manchurian Gravy",
    description: "Moist vegetable globes served swimming in a thick, sweet and spicy coriander-heavy dark gravy sauce.",
    price: 290,
    category: "chinese",
    spiceLevel: 2
  },

  // Indian Classics
  {
    id: "dal-makhani",
    name: "Royal Dal Makhani Local House",
    description: "Slow-simmered whole black lentils and red kidney beans, slow-cooked overnight with white butter, fresh curd, and vine-ripened tomatoes.",
    price: 310,
    category: "classics",
    spiceLevel: 1,
    tag: "Slow Cooked 24hrs"
  },
  {
    id: "malai-kofta",
    name: "Mughlai Malai Kofta",
    description: "Delicate golden cheese and dry-fruit clusters floated on a rich creamy cardamom-infused white ivory gravy.",
    price: 345,
    category: "classics",
    spiceLevel: 0
  },

  // Platters
  {
    id: "royal-platter",
    name: "The Local House Grand Royal Platter",
    description: "An incredible royal selection containing skewers of Paneer Malai Tikka, Afghani Soya Chaap, Tandoori Momos, accompanied by tandoori roti, and fresh mint chutney.",
    price: 550,
    category: "platters",
    isSignature: true,
    spiceLevel: 1,
    tag: "Feast for Two"
  },
  {
    id: "chinese-feast",
    name: "The Emperor's Chinese Feast",
    description: "A combination platter of Veg Hakka Noodles, Golden Veg Manchurian crisp spheres, Chilli Paneer dry, and hot green pepper salad.",
    price: 495,
    category: "platters",
    spiceLevel: 2
  }
];

export const SIGNATURE_DISHES: DishDetails[] = [
  {
    id: "paneer-malai",
    name: "Premium Paneer Malai Tikka",
    description: "Mouth-melting cottage cheese squares steep-marinated in our house-secret white cashew cheese creme, laced with cardamoms, char-roasted slowly in our deep clay tandoor until a golden halo forms.",
    price: 355,
    category: "tandoori",
    isSignature: true,
    image: PANEER_TIKKA_IMG,
    tastingNote: "Velvety texture with a subtle sweet-smoky kiss, complemented by fresh micro-coriander and saffron ghee wash."
  },
  {
    id: "royal-platter",
    name: "The Grand Royal Tandoori Platter",
    description: "The ultimate gathering platter. Curated for local families and visiting travelers alike, featuring selected portions of Soya Tikka, Paneer Achari, Tandoori Gourmet Momos, and roasted red bell salad.",
    price: 550,
    category: "platters",
    isSignature: true,
    image: TANDOORI_PLATTER_IMG,
    tastingNote: "An expansive panorama of smoky, tangy, cream-laced clay-oven flavors designed for mutual indulgence."
  },
  {
    id: "royal-dal-makhani",
    name: "24-Hour Velvet Dal Makhani",
    description: "Sourced high-grade organic black urad lentils, double-washed and simmered over charcoal embers for more than 24 hours. Tempered with rich yellow butter, cold-pressed pure ghee, and smooth hand-ground spices.",
    price: 310,
    category: "classics",
    isSignature: true,
    image: DAL_MAKHANI_IMG,
    tastingNote: "Deep, rich earthy notes of garlic and butter, leaving a heavy creaminess on the plate that satisfies completely."
  },
  {
    id: "gold-saffron-beverage",
    name: "Saffron Spiked Amrit Nectar",
    description: "An artisanal non-alcoholic blend of whole natural saffron fibers, green dry cardamoms, cold sweet milk whey, and organic clover honey, served in chilled heavy-glass chalices.",
    price: 220,
    category: "drinks",
    isSignature: true,
    image: BEVERAGE_IMG,
    tastingNote: "Intensely cooling and sweet, an optimal palate cleanser after our robust, warm tandoori highlights."
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "res-1",
    name: "Rajesh Sharma",
    location: "Ambala City",
    rating: 5,
    comment: "The absolute best vegetarian restaurant on Chandigarh-Nahan Road. The Paneer Malai Tikka is incredibly soft, and the service is exceptionally premium. Clean, respectful environment.",
    date: "2 weeks ago"
  },
  {
    id: "res-2",
    name: "Meenakshi Gupta",
    location: "Naraingarh Local",
    rating: 5,
    comment: "We booked double tables for our dad's 60th birthday celebration. The staff handled the 25 guests perfectly, decorated the table with standard lighting, and served piping hot platters. Highly recommend the grand Royal Platter!",
    date: "1 month ago"
  },
  {
    id: "res-3",
    name: "Vikram Jeet Singh",
    location: "Chandigarh",
    rating: 4,
    comment: "Wonderful stopover while traveling through Nahan road next to Bank of India. High-quality food materials, no synthetic oils, and pure vegetarian values. Clean restrooms and ample roadside parking.",
    date: "3 days ago"
  },
  {
    id: "res-4",
    name: "Anjali Saini",
    location: "Naraingarh",
    rating: 5,
    comment: "Outstanding Chinese Noodles and Tandoori Momos! The Local House has truly elevated the casual dining experience in Naraingarh. Feels highly upscale but prices are very reasonable.",
    date: "3 weeks ago"
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "g-7",
    url: "https://lh3.googleusercontent.com/gps-cs-s/APNQkAGXrFNXKT3bQAuOMc3x--XhO7jG63QztQNl7eu8QiR22DAE3EIXKwyUEVt1RQF7oK2k0A9Zws0LyG9A-HpwTL2E_t5FOAtg33dDZBPKmqTYlu64rYepKVNFBIhX9pOWcsWOSg1f=s1360-w1360-h1020-rw",
    title: "Palatial Arches & Gold Seating Layout",
    category: "ambience"
  },
  {
    id: "g-8",
    url: "https://lh3.googleusercontent.com/gps-cs-s/APNQkAFuYVmjCH_RddfdJYpxvt2bX_Eeo2Sn4cFhF_CwU9kL1aMuOmzFQ77f-TOyTLrYwpGw4ZUedO7WNERquVQIrizjvXWay3T-ZMulvHWL2wFz0FozOutBbf19wWfpXV389NfsBqZY=s1360-w1360-h1020-rw",
    title: "Grand Entrance Portal and Reception Hall",
    category: "ambience"
  },
  {
    id: "g-9",
    url: "https://lh3.googleusercontent.com/gps-cs-s/APNQkAFlmWwjPGxYoCC1Hzx4aGVcp8WOnZWiT08clmY7huI0znxzzeRNT4hkvORTREzXmIgB-deNNKpidKzpB99GrDtP5CXkGa87j21HQZaJGOnvubLJlNaT6sA47IAA-vwAI8NbURww3Q=s1360-w1360-h1020-rw",
    title: "Royal Banquet Buffet and Hot Serving Stations",
    category: "gatherings"
  },
  {
    id: "g-10",
    url: "https://lh3.googleusercontent.com/gps-cs-s/APNQkAE8NxVLYQy4Ru8HQYEEOgSc1IEnSznAg9CoR-ykJfTwCLDGHo3JfxogBXEmTFpFN4u41AsLNXVokf0TMeYBN3ZOjG2oWpfSBZGzYOjtKecv9VExgcns_2_eCJ45nhwfk8uwBX6Gbw=s1360-w1360-h1020-rw",
    title: "Luxury Alcove Tables and Premium Decor",
    category: "ambience"
  },
  {
    id: "g-11",
    url: "https://lh3.googleusercontent.com/gps-cs-s/APNQkAHZPJkiLhJaGCDMZtOwFTDYXzShAU9HDhaTld-GoLPsxSn-rYG-f-IGpdvk4JJ5HFWzOGHOd1kwZ9Co_51TljNOMMAHpAe75oPp8-XGJEpVVMrzfvfvE7b8UrmF3Dm10uCHDRRoBaxU6OA=s1360-w1360-h1020-rw",
    title: "Sip of Luxury: Artisanal Mocktails and Refreshments",
    category: "culinary"
  },
  {
    id: "g-12",
    url: "https://lh3.googleusercontent.com/gps-cs-s/APNQkAGy7u3o4pU90AXR5vW-jYAQ_5iEIReglHxkPrEf2O37kT0V6fvIbdIN96hxfKeV6s2RzSVhm_8jbNousqYgoE5rPsOh2r9abkJIhj6-5EYvtyReY6-WL3yJiLlAchfF1YdBrSaa=s1360-w1360-h1020-rw",
    title: "Tandoori Vegetable Platter with House Grills",
    category: "culinary"
  },
  {
    id: "g-13",
    url: "https://lh3.googleusercontent.com/gps-cs-s/APNQkAGHrbuGT_Rte27eqZufcFwPZ12_YTIduYyT5D05ZlVzn3Ws0gYq8bsVvFd4N62tVKNHklBxN3ug8jJ0YjeRVTz7qtec-jSmBaPzjhX6-nyQ_dJ8cYAOlgTs4OZ93E8TFkgKZ1xj-A=s1360-w1360-h1020-rw",
    title: "Extravagant Custom Setup for Family Celebrations",
    category: "gatherings"
  },
  {
    id: "g-14",
    url: "https://lh3.googleusercontent.com/gps-cs-s/APNQkAE1keQE4NLHpBmPfNpIHZYk45jLzcU_HRnYm_catiQX-vYw3NKr6cpnC-TGGfIIx7wgsuK7LsH88uEn0fUN84n65vc1qWLVXMRS_rVmtsgNxzbEMG-NHrWn7Wa9xeUKbxSV3xxNrA=s1360-w1360-h1020-rw",
    title: "Spacious Multi-seat Grand Banquet Setup",
    category: "gatherings"
  },
  {
    id: "g-15",
    url: "https://lh3.googleusercontent.com/gps-cs-s/APNQkAEpIZbFD7_A-KbOpXYq4hommN1rOwqmbc6UhBg-ya5KIeSr-p3veYhxEG-E675s0FMLThHzu6WKVZQ69SwKDH-J6jWZURVP40-rnfP6UjlmHts2leeQJflUyqkjwR3iWCe-o3sr=s1360-w1360-h1020-rw",
    title: "Golden Plated Gourmet Dumplings & Starters",
    category: "culinary"
  },
  {
    id: "g-16",
    url: "https://lh3.googleusercontent.com/gps-cs-s/APNQkAHBhtmQmN1djaUSSb--2RJptTtp6KZHfWoymplYSBHQLQXRAX4_eIhP0QJMHpoXrIKZYlmKEcJAU01aqv2zNHDB-CTskkZvKZ0GAqE1243xX2-9BRgvn2cCjLjUEfYvYeMoxbRlCQ=s1360-w1360-h1020-rw",
    title: "Cozy Family Lounges and Intimate Lighting",
    category: "ambience"
  },
  {
    id: "g-17",
    url: "https://lh3.googleusercontent.com/gps-cs-s/APNQkAFPMmZahmNdJNYYa6ZCGUDgD62zBPhHxUFU7-e_qcVQ_Y1vqPcdAq0HSpSeOtkAoiQjKQpZEok4KM1QjXIzhVbZEWmwdbnsLVA0N4qFDvY21NX1SKciLjk7bq_vSVQdXSfrFFry=s1360-w1360-h1020-rw",
    title: "Traditional Copper Tableware & Fine Dining",
    category: "culinary"
  },
  {
    id: "g-18",
    url: "https://lh3.googleusercontent.com/gps-cs-s/APNQkAGm5UeGCJxksmEl0-QqDjT9c5tqKK9RwicLYdXiZ7RtsQFkmdRDKNgjnef5ErLFX-T4y3XKL3XccyLW6FuBAz9nPN7WvuEiyZbuSjtXq4ohbilCLcQb1xuL40C_AkUaBS-XRlHPAA=s1360-w1360-h1020-rw",
    title: "Beautiful Arched Seating and Golden Ceiling Accents",
    category: "ambience"
  },
  {
    id: "g-19",
    url: "https://lh3.googleusercontent.com/gps-cs-s/APNQkAGppEX7YXDQxMdODjalUAEBV7yEqvgtLjkpWceTONNjURwmMZsyx4y3zS7dNB8K3zuhd6Jwhw1j2yLrRNdTgBtzxVjWkPafGpxYew8Z5yGpFhT0h9sTqHIC32HhKeLZoumlce0=s1360-w1360-h1020-rw",
    title: "Regal Banquet Buffet Setup with Amber Spotlight Glow",
    category: "gatherings"
  },
  {
    id: "g-20",
    url: "https://lh3.googleusercontent.com/gps-cs-s/APNQkAFM8ghScl5qcJSzIZpGLCmJAQSivk0FA3SUHPQHOU12VYTuewj2f2PWc0eA7YvVL3Q_rRN-l4YrYN_cqsWzU_M-Qjp_bQve9HEE8aTFQJtNC6UUpJAF814kzU5Yst0bE9xijwY=s1360-w1360-h1020-rw",
    title: "Majestic Golden Dining Hall View",
    category: "ambience"
  },
  {
    id: "g-21",
    url: "https://lh3.googleusercontent.com/gps-cs-s/APNQkAHkEgMqMddxbR_1J7GTkSRH8NXmCcMuT980Z8vCMASNfpVTUT9syueUvv-D5S1TNXdzPXmOnXugpY4Jyxd9G_PN4zzbCenTOGAYslBkysVOCIuizbZTcNiPXtBgdPtc8pN9JVL3FQ=s1360-w1360-h1020-rw",
    title: "Premium Royal Booth Seating under Shimmering Chandeliers",
    category: "ambience"
  }
];

export const PHYSICAL_MENU_PAGES: PhysicalMenuPage[] = [
  {
    id: "pmenu-1",
    url: "https://lh3.googleusercontent.com/gps-cs-s/APNQkAF4Ngsb5sY5m8cjuNztWbAwMpMADJUyo8-K6-yhrD5Jz4E6r21YkwlJkrkymmJGLi88ExK0mdd3OT7FzrdAGronTdX-2Zf2RWf7mQ7y27ErVZ1u9tr36cORAXn4ITuQuPS_SnG_=s1360-w1360-h1020-rw",
    title: "Page 1: Soups, Shakes & Beverages",
    description: "Cold mocktails, mineral shakes, and standard hot appetizing start-up soups."
  },
  {
    id: "pmenu-2",
    url: "https://lh3.googleusercontent.com/gps-cs-s/APNQkAE_wyonx4EKsKFpcFcaFvzinBJXQq61MMJsx9LfKnNkWIkSrM7dBBw0N3wFFCx_xXutFO6GiT1R65cxlJFOKOLUvpX5VH3q6tS6PHZCQyGXUPGq34EF-tYAqSBVNrqm0CdWTGTA=s1360-w1360-h1020-rw",
    title: "Page 2: Clay-Oven Charcoal Starters",
    description: "Sizzling Paneer Tikkas, Soya Afghani sticks, and premium vegetable starters."
  },
  {
    id: "pmenu-3",
    url: "https://lh3.googleusercontent.com/gps-cs-s/APNQkAFBHH9xzG5UnLcDjH49ruHWctx68vmIN2GUjhecmGdwUVRx7O-RcxEh_G8QeA6S4ZmAiR6LcZCSp9H25t5mfSri-8f2ilYVEaW8ffyqv0MIMpS5Gp7dqdAIrGGS9Nlezq9ZpU9PzQ=s1360-w1360-h1020-rw",
    title: "Page 3: Paneer Specials & Curries",
    description: "Simmered Royal Paneer Butter Masala and rich slow-cooked copper-pot specials."
  },
  {
    id: "pmenu-4",
    url: "https://lh3.googleusercontent.com/gps-cs-s/APNQkAFD-2UAFMd4E-_kUWjo53dlCjzWUZlNaVwc-3a_x8GpMNhmWevEtYdhtEQ4e3y7KZL1LbGWJ8nzRvg0WIjX1BDB3FrAVj_4AIp1mrprc-73788-AR2wg2V6RAPEaN01ZyiM4PmX=s1360-w1360-h1020-rw",
    title: "Page 4: Traditional Indian Main Course",
    description: "Kadhai Paneer, signature black lentils, and standard north Indian favorites."
  },
  {
    id: "pmenu-5",
    url: "https://lh3.googleusercontent.com/gps-cs-s/APNQkAGCccXuIsP8AAgqLVtvdpRqIIucUhb4n-NEsgIVgCmqAeHCdZqPySdJj3YmDoQb7YB6_756758FVNxpzAWHPJNJ4xgeXUIouyF1kR8yCj8J4q7Q3HdyG5SBa6v2Gj_NehEhWqn3=s1360-w1360-h1020-rw",
    title: "Page 5: Wok-Tossed Fusion Noodles",
    description: "Stir-fried ginger Manchurian and spiced noodles prepared by experienced cooks."
  },
  {
    id: "pmenu-6",
    url: "https://lh3.googleusercontent.com/gps-cs-s/APNQkAGbHSGx34d-ItcQiPvzpn-FVhc8ffxCjk8twTPQ41KBd0jUwHi7rPg4fpu9YMvaRaLM9xcXvEduD9rZmk_5tEKrbSlt-WHWmFF6GmA7MjwNrO1fJuEYzWGWmmpqT47lrGzWiGPnAg=s1360-w1360-h1020-rw",
    title: "Page 6: Gourmet Hand-Folded Momos & Fast Food",
    description: "Crispy Kurkure momos, and hot steamed garlic filled options, next level taste."
  },
  {
    id: "pmenu-7",
    url: "https://lh3.googleusercontent.com/gps-cs-s/APNQkAE53tvKkI3NJYMmnnYTuqugRDlFNnRGu8OgcKzcO_s6ec7DgppTddmJWQjhFH1fksqwdo1b_hXItbHmyaDNL_Advw7TCUq27j8iyVhiwvzNwzfnYpnapEoBCykAtSOmkDIIYvPi=s1360-w1360-h1020-rw",
    title: "Page 7: Deluxe Family Combos & Desserts",
    description: "Sweet endings and full multi-item thali options for a complete gathering."
  }
];

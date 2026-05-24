/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Menu from "./components/Menu";
import SignatureDishes from "./components/SignatureDishes";
import Gallery from "./components/Gallery";
import Reservations from "./components/Reservations";
import Celebrations from "./components/Celebrations";
import Reviews from "./components/Reviews";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  const [activeSection, setActiveSection] = useState<string>("home");

  // Track the actual visible screen section for luxury navbar highlighted active tab
  useEffect(() => {
    const sections = ["home", "about", "menu", "signatures", "gallery", "celebrations", "testimonials", "contact"];

    const handleScroll = () => {
      const scrollPosition = window.scrollY + 250; // Offset for sticky navbar clearance

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavigate = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      // Offset height check to avoid header blocking title line
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
      
      setActiveSection(sectionId);
    }
  };

  return (
    <div className="bg-stone-950 min-h-screen text-stone-100 font-sans selection:bg-amber-500 selection:text-stone-950 antialiased overflow-x-hidden">
      {/* Premium Sticky Navigation Bar */}
      <Navbar onNavigate={handleNavigate} activeSection={activeSection} />

      {/* Hero Section */}
      <Hero onNavigate={handleNavigate} />

      {/* Legacy & Philosophy */}
      <About />

      {/* Double-layered Grid Menus */}
      <Menu />

      {/* Culinary Masterpieces Signatures */}
      <SignatureDishes />

      {/* Atmosphere Gallery */}
      <Gallery />

      {/* Celebration Planning Hub */}
      <Celebrations />

      {/* Guest reviews & custom inputs */}
      <Reviews />

      {/* Secure a Table */}
      <Reservations />

      {/* Map Embed and Contacts */}
      <Contact />

      {/* Foot banner */}
      <Footer onNavigate={handleNavigate} />
    </div>
  );
}


"use client";

import { useState } from "react";
import SmoothScroll from "../components/SmoothScroll";
import Header from "../components/Header";
import Hero from "../components/Hero";
import MenuSection from "../components/MenuSection";
import MenuOverlay from "../components/MenuOverlay";
import WhyOnTop from "../components/WhyOnTop";
import ColorTransitions from "../components/ColorTransitions";
import ParallaxGallery from "../components/ParallaxGallery";
import ReservationSection from "../components/ReservationSection";
import ContactFooter from "../components/ContactFooter";

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <SmoothScroll>
        <Header onMenuClick={() => setMenuOpen(true)} />
        <Hero onMenuClick={() => setMenuOpen(true)} />
        <MenuSection onOpenMenu={() => setMenuOpen(true)} />
        <WhyOnTop />
        <ParallaxGallery />
        <ColorTransitions />
        <ReservationSection />
        <ContactFooter />
      </SmoothScroll>
      <MenuOverlay isOpen={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}

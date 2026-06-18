"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const images = [
  "/trade-card.png",
  "/Screenshot 2026-06-17 033240.png",
  "/Screenshot 2026-06-17 041541.png",
  "/images/OVERVIEW.png",
  "/images/PHILOSOPHY.png",
  "/images/GLOBAL_REACH.png",
];

export const Slide05 = React.memo(() => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % images.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [images.length]);

  const valueProps = [
    {
      title: "The A to Z Showcase",
      body: "One click, and global buyers see your verified identity, statutory compliance, and full manufacturing capability.",
    },
    {
      title: "Instant Shareability",
      body: "Scale your outreach. Share your secure Sovereign Link across platforms instead of forwarding dead WhatsApp PDFs.",
    },
    {
      title: "Save Sales Bandwidth",
      body: "Buyers land directly on your profile, explore your pre-classified inventory, and get exactly what they need. Zero manual data entry for your team.",
    },
    {
      title: "24/7 AI Assistance",
      body: "While you sleep, your integrated AI agent handles buyer queries, matches technical specs, and locks qualified meetings directly to your calendar.",
    },
  ];

  return (
    <section className="min-h-[100svh] w-full snap-start snap-always flex flex-col justify-center items-center relative overflow-hidden bg-[#0A0A0A] px-4 sm:px-6 md:px-12 py-8 sm:py-10 md:py-6">
      {/* Top Navigation — fluid insets */}
      <div className="absolute top-6 sm:top-8 left-4 right-4 sm:left-8 sm:right-8 md:left-20 md:right-20 flex justify-between items-center z-20 text-[0.6rem] sm:text-xs tracking-[0.1em] sm:tracking-[0.15em] font-[family-name:var(--font-cormorant)] font-light uppercase">
        <div className="text-[#D4CAA3]">HINDTRADE AI</div>
        <div className="text-[#D4CAA3] hidden sm:block">Slide 05 · The Product</div>
      </div>

      {/* Watermark */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(500px,80vw)] h-[min(500px,80vw)] md:w-[800px] md:h-[800px] opacity-[0.04] z-0 pointer-events-none flex items-center justify-center" aria-hidden="true">
        <img
          src="/images/LOGO.png"
          alt=""
          loading="lazy"
          className="w-full h-full object-contain invert brightness-[1.5] contrast-[1.2] sepia-[0.8] hue-rotate-[-10deg] saturate-[1.5]"
        />
      </div>

      {/* Faint radial gold/champagne glow — viewport-clamped, blur reduced on mobile */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 0.15 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 1.5 }}
        className="absolute top-1/2 right-0 -translate-y-1/2 w-[min(600px,100vw)] h-[min(600px,80vh)] bg-[#D4CAA3] blur-[60px] md:blur-[150px] rounded-full pointer-events-none z-0"
        aria-hidden="true"
      />

      {/* Main Content Grid */}
      <div className="flex flex-col md:flex-row items-center justify-between flex-1 max-w-7xl mx-auto z-10 w-full gap-8 sm:gap-10 lg:gap-20 pt-10 sm:pt-12 md:pt-12">

        {/* Left Column: Sales Copy & Value Props */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="w-full md:w-5/12 flex flex-col"
        >
          {/* Top Kicker */}
          <span className="text-[0.6rem] sm:text-xs md:text-sm font-sans tracking-[0.15em] sm:tracking-[0.2em] font-medium text-[#D4CAA3] uppercase mb-3 sm:mb-4" style={{ textShadow: "0 0 15px rgba(212, 202, 163, 0.4)" }}>
            01 | THE IDENTITY LAYER
          </span>

          {/* Main Heading */}
          <h2
            className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-[family-name:var(--font-cormorant)] font-light text-white leading-[1.1] tracking-tight mb-6 sm:mb-8 md:mb-10 [text-wrap:balance]"
            style={{ textShadow: "0 0 30px rgba(255, 255, 255, 0.15)" }}
          >
            Your Entire Factory.<br className="hidden sm:block" /><span className="sm:hidden"> </span>In One Link.
          </h2>

          {/* Value Props */}
          <div className="flex flex-col space-y-4 sm:space-y-5 md:space-y-6">
            {valueProps.map((prop, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: 0.3 + index * 0.15, ease: "easeOut" }}
                className="flex items-start gap-3 sm:gap-4"
              >
                {/* Custom dash/icon */}
                <div className="mt-2 w-3 h-[1px] bg-[#D4CAA3]/60 shrink-0 shadow-[0_0_8px_rgba(212,202,163,0.5)]" />

                <div>
                  <h4 className="text-sm sm:text-base md:text-lg font-[family-name:var(--font-cormorant)] font-light text-[#D4CAA3] uppercase tracking-wide mb-1">
                    {prop.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-[#E5E5E5]/70 font-sans font-extralight leading-relaxed max-w-sm">
                    {prop.body}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Right Column: Trade Card Image Carousel */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="w-full md:w-7/12 flex flex-col items-center lg:items-end justify-center"
        >
          <div className="relative group perspective-[2000px] w-full max-w-[600px]">
            {/* Sleek glassmorphism wrapper with 3D tilt effect — tilt disabled on mobile */}
            <motion.div
              whileHover={{ rotateY: -5, rotateX: 2, scale: 1.02 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="relative rounded-xl border border-white/10 bg-black/80 md:bg-white/[0.02] md:backdrop-blur-sm p-1.5 sm:p-2 shadow-2xl shadow-black/50 transform-gpu overflow-hidden"
              style={{ transformStyle: "preserve-3d", aspectRatio: "16/10" }}
            >
              {/* Outer Glow */}
              <div className="absolute -inset-0.5 bg-gradient-to-br from-[#D4CAA3]/20 to-transparent rounded-xl opacity-0 group-hover:opacity-100 transition duration-700 blur-sm pointer-events-none" aria-hidden="true" />

              {/* Animated Image Carousel */}
              <div className="relative w-full h-full rounded-lg bg-[#0A0A0A]/50 overflow-hidden shadow-inner shadow-black/40 border-[0.5px] border-white/5">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={currentImageIndex}
                    src={images[currentImageIndex]}
                    alt={`HindTrade Showcase ${currentImageIndex + 1}`}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.8, ease: "easeInOut" }}
                    className="absolute inset-0 w-full h-full object-contain"
                    loading="lazy"
                  />
                </AnimatePresence>
              </div>

              {/* Corner Accents */}
              <div className="absolute -top-1 -left-1 w-3 sm:w-4 h-3 sm:h-4 border-t border-l border-[#D4CAA3]/50 rounded-tl-xl z-20 transition-all duration-500 group-hover:w-6 group-hover:h-6" />
              <div className="absolute -bottom-1 -right-1 w-3 sm:w-4 h-3 sm:h-4 border-b border-r border-[#D4CAA3]/50 rounded-br-xl z-20 transition-all duration-500 group-hover:w-6 group-hover:h-6" />
            </motion.div>

            {/* Carousel Indicators — 44px touch targets */}
            <div className="mt-4 sm:mt-6 flex justify-center gap-2 sm:gap-3">
              {images.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentImageIndex(idx)}
                  className="min-w-[44px] min-h-[44px] flex items-center justify-center"
                  aria-label={`Go to image ${idx + 1}`}
                >
                  <div
                    className={`h-1.5 rounded-full transition-all duration-500 ${idx === currentImageIndex
                        ? "w-8 bg-[#D4CAA3] shadow-[0_0_8px_rgba(212,202,163,0.6)]"
                        : "w-2 bg-white/20 hover:bg-white/40"
                      }`}
                  />
                </button>
              ))}
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
});

Slide05.displayName = "Slide05";

export default Slide05;

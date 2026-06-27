'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from "framer-motion";
import Slide08 from "@/components/pitch/Slide08";

const images = [
  "/images/trade-dossier-4.png",
  "/images/trade-dossier-3.png",
  "/images/trade-dossier-2.png",
  "/images/trade-dossier-1.png",
];

export function FeatureSections() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % images.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const valueProps = [
    {
      title: "THE MARKETPLACE BOTTLENECK",
      body: "Bypass fragmented supplier lists and unverified traders. With one click, gain access to verified factory identities, statutory compliance, and transparent manufacturing capabilities.",
    },
    {
      title: "ELIMINATE MANUAL FRICTION",
      body: "Stop chasing dead-cycle email chains and unverified WhatsApp PDFs. Access our secure, live Sovereign Ledger for every factory node.",
    },
    {
      title: "PRECISION SOURCING AT SCALE",
      body: "Buyers land directly on pre-classified, HSN-mapped inventory. Get exactly what you need—technical specs, lead times, and capacity—without manual data entry or communication delays.",
    },
    {
      title: "24/7 TECHNICAL SALES ENGINE",
      body: "While your team is offline, our integrated AI agent handles technical qualification, matches specs against production logs, and locks qualified meetings directly to your procurement calendar.",
    },
  ];

  return (
    <>
      {/* Feature 1: The Identity Layer (Migrated from Slide05) */}
      <section className="py-16 md:py-32 max-w-[1400px] w-full mx-auto px-4 sm:px-8 md:px-16 border-b border-white/5 relative overflow-hidden min-h-[100svh] flex items-center">
        {/* Faint radial gold/champagne glow behind image on the right */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 0.15 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.5 }}
          className="absolute top-1/2 right-0 -translate-y-1/2 w-[min(600px,100vw)] h-[min(600px,80vh)] bg-[#D4CAA3] blur-[60px] md:blur-[150px] rounded-full pointer-events-none z-0"
        />

        {/* Main Content Grid */}
        <div className="flex flex-col lg:flex-row items-center justify-between h-full z-10 w-full gap-10 lg:gap-20">
          
          {/* Left Column: Sales Copy & Value Props */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="w-full lg:w-[45%] flex flex-col relative z-10"
          >
            {/* Top Kicker */}
            <span className="text-[10px] md:text-sm font-sans tracking-[0.2em] font-medium text-[#D4CAA3] uppercase mb-3 md:mb-4" style={{ textShadow: "0 0 15px rgba(212, 202, 163, 0.4)" }}>
              01 | THE IDENTITY LAYER
            </span>

            {/* Main Heading */}
            <h2
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-[family-name:var(--font-cormorant)] font-light text-white leading-[1.1] tracking-tight mb-8 md:mb-10 [text-wrap:balance]"
              style={{ textShadow: "0 0 30px rgba(255, 255, 255, 0.15)" }}
            >
              Your Entire Procurement.<br />In One OS.
            </h2>

            {/* Value Props */}
            <div className="flex flex-col space-y-4 md:space-y-6">
              {valueProps.map((prop, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6, delay: 0.1 + index * 0.1, ease: "easeOut" }}
                  className="flex items-start gap-3 md:gap-4"
                >
                  {/* Custom dash/icon */}
                  <div className="mt-2 w-3 h-[1px] bg-[#D4CAA3]/60 shrink-0 shadow-[0_0_8px_rgba(212,202,163,0.5)]" />

                  <div>
                    <h4 className="text-sm sm:text-base md:text-lg font-[family-name:var(--font-cormorant)] font-light text-[#D4CAA3] uppercase tracking-wide mb-1">
                      {prop.title}
                    </h4>
                    <p className="text-xs sm:text-sm text-[#E5E5E5]/70 font-sans font-light leading-relaxed max-w-md">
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
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="w-full lg:w-[55%] flex flex-col items-center lg:items-end justify-center relative z-10"
          >
            <div className="relative group perspective-[2000px] w-full max-w-[600px] mx-auto lg:mr-0">
              {/* Sleek glassmorphism wrapper with 3D tilt effect */}
              <motion.div
                whileHover={{ rotateY: -3, rotateX: 2, scale: 1.02 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="relative rounded-xl border border-white/10 bg-[#0A0A0A]/90 md:bg-white/[0.02] md:backdrop-blur-sm p-1.5 md:p-2 shadow-2xl shadow-black/50 transform-gpu overflow-hidden w-full"
                style={{ transformStyle: "preserve-3d", aspectRatio: "16/10" }}
              >
                {/* Outer Glow */}
                <div className="absolute -inset-0.5 bg-gradient-to-br from-[#D4CAA3]/20 to-transparent rounded-xl opacity-0 md:group-hover:opacity-100 transition duration-700 blur-sm pointer-events-none" />

                {/* Animated Image Carousel */}
                <div className="relative w-full h-full rounded-lg bg-[#0A0A0A]/50 overflow-hidden shadow-inner shadow-black/40 border-[0.5px] border-white/5">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={currentImageIndex % images.length}
                      src={images[currentImageIndex % images.length]}
                      alt={`HindTrade Showcase ${(currentImageIndex % images.length) + 1}`}
                      initial={{ opacity: 0, scale: 1.05 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.8, ease: "easeInOut" }}
                      className="absolute inset-0 w-full h-full object-contain"
                      loading="lazy"
                    />
                  </AnimatePresence>
                </div>
              </motion.div>

              {/* Carousel Indicators - Wrapped in touch targets */}
              <div className="flex justify-center gap-1 sm:gap-2 mt-4 md:mt-6">
                {images.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentImageIndex(index)}
                    className="min-w-[44px] min-h-[44px] flex items-center justify-center focus:outline-none"
                    aria-label={`Go to slide ${index + 1}`}
                  >
                    <div className={`h-[2px] transition-all duration-300 ${
                      index === currentImageIndex 
                        ? "w-6 sm:w-8 bg-[#D4CAA3] shadow-[0_0_8px_rgba(212,202,163,0.8)]" 
                        : "w-3 sm:w-4 bg-white/20 hover:bg-white/40"
                    }`} />
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Sovereign Pedigree Timeline (Migrated from Slide08) */}
      <div id="journey" className="w-full bg-[#0A0A0A] border-b border-white/5">
        <Slide08 />
      </div>

      {/* Feature 2: The Onboarding Experience (Migrated from Slide06) */}
      <section className="w-full py-16 md:py-32 bg-[#0A0A0A] border-b border-white/5 relative overflow-hidden min-h-[100svh]">
        {/* Main Content Container */}
        <div className="flex flex-col justify-center items-center h-full max-w-[1400px] mx-auto px-4 sm:px-6 md:px-12 z-10 w-full">
          
          {/* Header Section */}
          <div className="text-center mb-10 md:mb-16">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="text-2xl sm:text-3xl md:text-5xl font-serif font-light text-[#F9F6EE] mb-3 md:mb-4 leading-[1.15] tracking-[0.02em] uppercase [text-wrap:balance]"
              style={{ textShadow: "0 0 30px rgba(212, 202, 163, 0.2)" }}
            >
              THE ONBOARDING EXPERIENCE
            </motion.h2>

            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-xs sm:text-sm md:text-base text-[#E5E5E5] font-sans font-extralight max-w-2xl mx-auto leading-relaxed [text-wrap:balance]"
            >
              White-glove integration. We do the heavy lifting, you keep running your factory.
            </motion.p>
          </div>

          {/* Sovereign Pipeline Graph */}
          <div className="relative w-full mb-16 md:mb-24 mt-8 md:mt-12">
            {/* The Pipeline Track */}
            <div className="absolute left-[15px] md:left-[5%] top-6 md:top-[15px] w-[1px] md:w-[90%] h-[calc(100%-60px)] md:h-[1px] bg-gradient-to-b md:bg-gradient-to-r from-transparent via-white/10 to-transparent z-0" />

            <div className="flex flex-col md:flex-row gap-6 md:gap-6 relative z-10 w-full">
              {[
                { id: "01", title: "GLOBAL NODE DISCOVERY", desc: "Browse our network of physically verified, Tier-1 Indian manufacturing nodes. Filter by compliance, capacity, and production history." },
                { id: "02", title: "TECHNICAL INTEGRATION", desc: "We map factory specs to your procurement standards. Every factory node is digitized to ensure zero spec-drift during production." },
                { id: "03", title: "AI-ASSISTED PROCUREMENT", desc: "Agent Ekayan standardizes the inventory taxonomy. You get real-time visibility into production schedules and compliance status." },
                { id: "04", title: "DIRECT-TO-FACTORY FULFILLMENT", desc: "Lock contracts, generate compliant export docs, and orchestrate logistics. Secure, transparent, and direct-to-factory." },
              ].map((step, idx) => (
                <div key={idx} className="flex flex-row md:flex-col items-start w-full relative group flex-1">
                  
                  {/* Node Dot Container */}
                  <div className="relative w-8 h-8 md:w-full md:h-8 mb-0 md:mb-8 flex justify-center items-center z-10 shrink-0 mt-2 md:mt-0">
                    <motion.div 
                      initial={{ scale: 0, opacity: 0 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      viewport={{ once: true, margin: "-50px" }}
                      transition={{ duration: 0.5, delay: 0.1 + idx * 0.15 }}
                      className="w-2.5 h-2.5 md:w-3 md:h-3 rounded-full bg-[#0A0A0A] border-[1.5px] border-white/30 md:group-hover:border-[#D4CAA3] md:group-hover:bg-[#D4CAA3] transition-all duration-500 shadow-[0_0_0_rgba(212,202,163,0)] md:group-hover:shadow-[0_0_20px_rgba(212,202,163,0.8)]" 
                    />
                  </div>
                  
                  {/* Card Content */}
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.6, delay: 0.2 + idx * 0.15 }}
                    className="border-[0.5px] border-white/[0.08] bg-[#0A0A0A]/90 md:bg-[#111111]/50 md:backdrop-blur-sm p-5 md:p-8 flex flex-col justify-start relative md:group-hover:-translate-y-2 md:group-hover:border-[#D4CAA3]/50 transition-all duration-500 rounded-sm ml-4 md:ml-0 flex-1 w-full"
                  >
                    <div className="text-[#D4CAA3] text-[9px] md:text-xs font-sans tracking-[0.2em] mb-2 md:mb-4 uppercase">
                      {step.id} | {step.title}
                    </div>
                    <p className="text-xs md:text-base text-[#E5E5E5]/80 font-sans font-extralight leading-relaxed">
                      {step.desc}
                    </p>
                  </motion.div>

                </div>
              ))}
            </div>
          </div>

          {/* The HindTrade Promise Banner */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="w-full border border-white/10 bg-[#0A0A0A]/90 md:bg-zinc-950/90 md:backdrop-blur-md p-6 sm:p-8 md:p-12 text-center relative overflow-hidden group md:hover:border-white/20 transition-all duration-700 max-w-5xl mx-auto"
          >
            {/* Subtle light flair */}
            <div className="hidden md:block absolute top-0 left-0 w-1/3 h-full bg-gradient-to-r from-white/[0.04] to-transparent skew-x-12 -translate-x-full group-hover:translate-x-[300%] transition-transform duration-1500 ease-in-out" />
            
            <h3 className="text-lg md:text-2xl font-[family-name:var(--font-cormorant)] text-white uppercase tracking-[0.1em] md:tracking-[0.2em] mb-4 md:mb-8 flex justify-center items-center gap-2 md:gap-4 [text-wrap:balance]">
              <span className="text-white/80 font-light text-base md:text-xl">✦</span>
              THE HINDTRADE PROMISE
              <span className="text-white/80 font-light text-base md:text-xl">✦</span>
            </h3>
            
            <p className="font-[family-name:var(--font-cormorant)] text-base sm:text-lg md:text-xl italic text-slate-200 leading-relaxed max-w-4xl mx-auto mb-6 md:mb-10 [text-wrap:balance]">
              "We do not chase blind internet traffic. We build an exclusive network of verified exporters and treat them as partners. Your factory's operational problems dictate our tech roadmap—your issues become our next features."
            </p>

            <div className="flex flex-col items-center justify-center gap-2 md:gap-3 border-t border-white/20 pt-6 md:pt-8 max-w-2xl mx-auto">
              <span className="text-[9px] md:text-[10px] tracking-[0.15em] md:tracking-[0.2em] text-white uppercase font-bold">
                Complimentary for Members
              </span>
              <span className="font-sans text-[10px] md:text-xs text-slate-300/80 tracking-wide md:tracking-wider leading-relaxed">
                We schedule dedicated webinars and on-site meetups for your staff, training your workforce on how to leverage AI in global trade and scale efficiently.
              </span>
            </div>
          </motion.div>

        </div>
      </section>

    </>
  );
}

"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const solutions = [
  {
    id: "01",
    title: "TRADE CARD",
    subtitle: "Your Verified Digital Identity",
    body: '"Like LinkedIn — but for exporters. Your IEC, GST, shipment history, and certifications — all verified and visible."',
  },
  {
    id: "02",
    title: "AGENT EKAYAN",
    subtitle: "Neuro-Symbolic HSN Engine",
    body: '"Not a keyword matcher. A reasoning engine. Uses GRI Rules 1–6 deterministic logic to classify your every product with a full audit trail."',
  },
  {
    id: "03",
    title: "VERIFIED INVENTORY",
    subtitle: "Pre-HSN Classified + Visual",
    body: '"Your entire product catalogue — digitized, HSN classified, visually represented. Dead PDFs replaced. Forever."',
  },
  {
    id: "04",
    title: "ZERO-TOUCH DOCUMENTATION",
    subtitle: "Coming Q4 2026",
    body: '"Proforma invoice. Packing list. LC extraction. BOL generation. One click. Your team spends zero hours on paperwork."',
  },
  {
    id: "05",
    title: "24/7 AI NEGOTIATOR",
    subtitle: "Your Always-On Sales Head",
    body: '"Our AI agent takes inbound queries 24/7, understands exact technical specs, and locks qualified meetings directly into your calendar."',
  },
  {
    id: "06",
    title: "CUSTOM ORDER ROUTING",
    subtitle: "High-Value Network Bypassing",
    body: '"If a custom order matches your factory\'s exact capabilities, our team personally notifies you and routes the high-value deal directly to your unit."',
  },
];

export const Slide04 = React.memo(() => {
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  return (
    <section className="min-h-[100svh] w-full snap-start snap-always flex flex-col justify-center items-center relative overflow-hidden bg-[#0A0A0A] px-4 sm:px-6 md:px-12 py-8 sm:py-10 md:py-6">
      {/* Top Navigation — fluid insets */}
      <div className="absolute top-6 sm:top-8 left-4 right-4 sm:left-8 sm:right-8 md:left-20 md:right-20 flex justify-between items-center z-20 text-[0.6rem] sm:text-xs tracking-[0.1em] sm:tracking-[0.15em] font-[family-name:var(--font-cormorant)] font-light uppercase">
        <div className="text-[#D4CAA3]">HINDTRADE AI</div>
        <div className="text-[#D4CAA3] hidden sm:block">Slide 04 · The Solution</div>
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

      {/* Center Content */}
      <div className="flex flex-col items-center justify-center flex-1 max-w-6xl mx-auto z-10 w-full pt-12 sm:pt-14 md:pt-16">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center mb-5 sm:mb-6 md:mb-8"
        >
          <span className="text-[0.6rem] sm:text-xs tracking-[0.1em] sm:tracking-[0.15em] font-[family-name:var(--font-cormorant)] font-light text-[#D4CAA3] uppercase mb-3 sm:mb-4 block">
            WHAT WE BUILD
          </span>
          <h2
            className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-[family-name:var(--font-cormorant)] font-light text-[#F9F6EE] leading-[1.15] tracking-tight uppercase [text-wrap:balance]"
            style={{ textShadow: "0 0 30px rgba(249, 246, 238, 0.2)" }}
          >
            THE SOLUTION
          </h2>
        </motion.div>

        {/* Bento Box Grid — scrollable on mobile, no max-h clamp on small screens */}
        <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 md:gap-8 lg:gap-12 mb-6 sm:mb-8 md:overflow-y-auto md:max-h-[65vh] pb-4 sm:pb-6 md:pb-8 pt-2 sm:pt-4 px-1 sm:px-4 hide-scrollbar">
          {solutions.map((item, index) => {
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{
                  duration: 0.7,
                  delay: 0.1 * index,
                  ease: "easeOut",
                }}
                className="relative border border-white/[0.08] bg-black/80 md:bg-gradient-to-br md:from-white/[0.04] md:to-transparent md:backdrop-blur-sm p-5 sm:p-6 md:p-8 overflow-hidden group md:hover:-translate-y-2 md:hover:border-[#D4CAA3]/30 transition-all duration-700 h-full flex flex-col justify-start"
              >
                {/* Massive faded background number */}
                <span className="text-7xl sm:text-8xl md:text-9xl font-black text-white/[0.03] absolute -bottom-6 -right-4 pointer-events-none md:group-hover:text-white/[0.05] transition-colors duration-700" aria-hidden="true">
                  {item.id}
                </span>

                {/* Hover Reveal Overlay — DESKTOP ONLY (hidden on touch/mobile) */}
                <div className="absolute inset-0 p-6 sm:p-8 flex items-center justify-center bg-[#0a0a0a]/95 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-all duration-500 z-20 hidden md:flex">
                  <p className="text-base sm:text-lg md:text-xl font-[family-name:var(--font-cormorant)] italic text-center leading-relaxed text-[#D4CAA3]/90">
                    {item.body}
                  </p>
                </div>

                <div className="relative z-10 flex flex-col space-y-2 sm:space-y-3 md:space-y-4 w-full h-full">
                  <div>
                    <h3 className="text-base sm:text-lg md:text-xl font-[family-name:var(--font-cormorant)] text-[#D4CAA3] uppercase tracking-[0.08em] sm:tracking-[0.1em] mb-1 sm:mb-2">
                      {item.title}
                    </h3>
                    <h4 className="text-sm sm:text-base md:text-lg font-sans font-medium text-white">
                      {item.subtitle}
                    </h4>
                  </div>

                  {/* Mobile-only inline body text — replaces hover-reveal on touch */}
                  <p className="md:hidden text-xs sm:text-sm font-[family-name:var(--font-cormorant)] italic text-[#D4CAA3]/70 leading-relaxed">
                    {item.body}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* CTA Button — 44px touch target */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-1 sm:mt-2"
        >
          <button
            onClick={() => setIsProfileOpen(true)}
            className="group relative border-[0.5px] border-[#D4CAA3]/40 px-6 sm:px-8 py-3 sm:py-3.5 min-h-[44px] text-[10px] md:text-xs font-sans tracking-[0.15em] sm:tracking-[0.2em] text-[#D4CAA3] uppercase bg-[#D4CAA3]/5 hover:bg-[#D4CAA3]/10 hover:border-[#D4CAA3]/80 transition-colors duration-500"
            style={{ boxShadow: "0 0 20px rgba(212, 202, 163, 0.1)" }}
          >
            VIEW LIVE EXPORTER PROFILE &nbsp;→
          </button>
        </motion.div>

      </div>

      {/* ═══════════════ SLIDE-OVER MODAL ═══════════════ */}
      <AnimatePresence>
        {isProfileOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              onClick={() => setIsProfileOpen(false)}
              className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md"
            />

            {/* Sliding Panel */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.5, ease: [0.32, 0.72, 0, 1] }}
              className="fixed top-0 right-0 bottom-0 z-50 w-full md:w-[85%] lg:w-[75%] h-full bg-[#0A0A0A] border-l border-white/[0.08] overflow-y-auto"
            >
              {/* Close Button — 44px touch target */}
              <button
                onClick={() => setIsProfileOpen(false)}
                className="sticky top-0 z-20 w-full flex justify-end p-4 sm:p-5"
              >
                <span className="flex items-center justify-center w-11 h-11 min-w-[44px] min-h-[44px] rounded-full border-[0.5px] border-white/20 bg-black/50 backdrop-blur-md text-zinc-400 hover:text-white hover:border-white/50 transition-colors duration-300 cursor-pointer text-lg">
                  ✕
                </span>
              </button>

              {/* Profile Image Content */}
              <div className="px-4 sm:px-6 pb-20 max-w-5xl mx-auto mt-[-40px]">
                <div className="mb-6 sm:mb-8 text-center">
                  <h3 className="text-xl sm:text-2xl font-[family-name:var(--font-cormorant)] text-[#F9F6EE] uppercase tracking-[0.1em] font-light">
                    Trade Card Preview
                  </h3>
                  <p className="text-[0.6rem] sm:text-xs tracking-[0.1em] sm:tracking-[0.15em] font-sans text-[#D4CAA3] uppercase mt-2">
                    Verified Digital Identity
                  </p>
                </div>

                <img
                  src="/images/PROFILE.png"
                  className="w-full h-auto rounded-lg shadow-2xl border border-white/10"
                  alt="Live Profile"
                  loading="lazy"
                />
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </section>
  );
});

Slide04.displayName = "Slide04";

export default Slide04;

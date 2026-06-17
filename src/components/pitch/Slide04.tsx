"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const solutions = [
  {
    id: "01",
    title: "TRADE CARD",
    subtitle: "Your Verified Digital Identity",
    body: '"Like LinkedIn \u2014 but for exporters. Your IEC, GST, shipment history, and certifications \u2014 all verified and visible."',
  },
  {
    id: "02",
    title: "AGENT EKAYAN",
    subtitle: "Neuro-Symbolic HSN Engine",
    body: '"Not a keyword matcher. A reasoning engine. Uses GRI Rules 1\u20136 deterministic logic to classify your every product with a full audit trail."',
  },
  {
    id: "03",
    title: "VERIFIED INVENTORY",
    subtitle: "Pre-HSN Classified + Visual",
    body: '"Your entire product catalogue \u2014 digitized, HSN classified, visually represented. Dead PDFs replaced. Forever."',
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
    <section className="h-screen w-full snap-start snap-always flex flex-col justify-center items-center relative overflow-hidden bg-[#0A0A0A]">
      {/* Top Navigation */}
      <div className="absolute top-8 left-20 right-20 flex justify-between items-center z-20 text-xs tracking-[0.15em] font-[family-name:var(--font-cormorant)] font-light uppercase">
        <div className="text-[#D4CAA3]">HINDTRADE AI</div>
        <div className="text-[#D4CAA3]">Slide 04 · The Solution</div>
      </div>

      {/* Watermark */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] md:w-[800px] md:h-[800px] opacity-[0.04] z-0 pointer-events-none flex items-center justify-center">
        <img
          src="/images/LOGO.png"
          alt="Konark Chakra"
          className="w-full h-full object-contain invert brightness-[1.5] contrast-[1.2] sepia-[0.8] hue-rotate-[-10deg] saturate-[1.5]"
        />
      </div>

      {/* Center Content */}
      <div className="flex flex-col items-center justify-center h-full max-w-6xl mx-auto px-6 z-10 w-full pt-16">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center mb-8"
        >
          <span className="text-xs tracking-[0.15em] font-[family-name:var(--font-cormorant)] font-light text-[#D4CAA3] uppercase mb-4 block">
            WHAT WE BUILD
          </span>
          <h2
            className="text-3xl md:text-5xl font-[family-name:var(--font-cormorant)] font-light text-[#F9F6EE] leading-[1.15] tracking-tight uppercase"
            style={{ textShadow: "0 0 30px rgba(249, 246, 238, 0.2)" }}
          >
            THE SOLUTION
          </h2>
        </motion.div>

        {/* Bento Box Grid */}
        <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 mb-8 overflow-y-auto max-h-[60vh] md:max-h-[65vh] pb-8 pt-4 px-4 hide-scrollbar">
          {solutions.map((item, index) => {
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, margin: "-50px" }}
                transition={{
                  duration: 0.7,
                  delay: 0.1 * index,
                  ease: "easeOut",
                }}
                className="relative border border-white/[0.08] bg-gradient-to-br from-white/[0.04] to-transparent backdrop-blur-sm p-8 overflow-hidden group hover:-translate-y-2 hover:border-[#D4CAA3]/30 transition-all duration-700 h-full flex flex-col justify-start"
              >
                {/* Massive faded background number */}
                <span className="text-9xl font-black text-white/[0.03] absolute -bottom-6 -right-4 pointer-events-none group-hover:text-white/[0.05] transition-colors duration-700">
                  {item.id}
                </span>

                {/* Hover Reveal Overlay */}
                <div className="absolute inset-0 p-8 flex items-center justify-center bg-[#0a0a0a]/95 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-all duration-500 z-20">
                  <p className="text-xl font-[family-name:var(--font-cormorant)] italic text-center leading-relaxed text-[#D4CAA3]/90">
                    {item.body}
                  </p>
                </div>

                <div className="relative z-10 flex flex-col space-y-4 w-full h-full">
                  <div>
                    <h3 className="text-lg md:text-xl font-[family-name:var(--font-cormorant)] text-[#D4CAA3] uppercase tracking-[0.1em] mb-2">
                      {item.title}
                    </h3>
                    <h4 className="text-base md:text-lg font-sans font-medium text-white">
                      {item.subtitle}
                    </h4>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, margin: "-50px" }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-2"
        >
          <button
            onClick={() => setIsProfileOpen(true)}
            className="group relative border-[0.5px] border-[#D4CAA3]/40 px-8 py-3.5 text-[10px] md:text-xs font-sans tracking-[0.2em] text-[#D4CAA3] uppercase bg-[#D4CAA3]/5 hover:bg-[#D4CAA3]/10 hover:border-[#D4CAA3]/80 transition-all duration-500"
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
              {/* Close Button */}
              <button
                onClick={() => setIsProfileOpen(false)}
                className="sticky top-0 z-20 w-full flex justify-end p-5"
              >
                <span className="flex items-center justify-center w-10 h-10 rounded-full border-[0.5px] border-white/20 bg-black/50 backdrop-blur-md text-zinc-400 hover:text-white hover:border-white/50 transition-all duration-300 cursor-pointer text-lg">
                  ✕
                </span>
              </button>

              {/* Profile Image Content */}
              <div className="px-6 pb-20 max-w-5xl mx-auto mt-[-40px]">
                <div className="mb-8 text-center">
                  <h3 className="text-2xl font-[family-name:var(--font-cormorant)] text-[#F9F6EE] uppercase tracking-[0.1em] font-light">
                    Trade Card Preview
                  </h3>
                  <p className="text-xs tracking-[0.15em] font-sans text-[#D4CAA3] uppercase mt-2">
                    Verified Digital Identity
                  </p>
                </div>

                <img
                  src="/images/PROFILE.png"
                  className="w-full h-auto rounded-lg shadow-2xl border border-white/10"
                  alt="Live Profile"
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

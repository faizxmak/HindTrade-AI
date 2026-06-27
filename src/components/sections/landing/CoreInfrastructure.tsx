"use client";

import React from "react";
import { motion } from "framer-motion";

const solutions = [
  {
    id: "01",
    title: "VERIFIED FACTORY IDENTITY",
    subtitle: "Your Verified Digital Identity",
    body: "Access factories with 100% verified compliance (IEC/GST). Eliminate middleman risk; see production capacity, quality history, and statutory certifications in one immutable dashboard.",
  },
  {
    id: "02",
    title: "AI-POWERED PROCUREMENT",
    subtitle: "Neuro-Symbolic HSN Engine",
    body: "Precision HSN classification ensures 0% customs friction. Our engine auto-maps your technical specs to factory capabilities, ensuring perfect matches every time.",
  },
  {
    id: "03",
    title: "END-TO-END VISIBILITY",
    subtitle: "Pre-HSN Classified + Visual",
    body: "From raw material to finished good, view the complete audit trail. Access digitized inventories that are pre-qualified for your specific export markets.",
  },
  {
    id: "04",
    title: "SECURE TRADE EXECUTION",
    subtitle: "Coming Q4 2026",
    body: "From order to port. We orchestrate escrow-backed payments and compliant logistics, ensuring your goods move from factory floor to global destination without dead-cycle friction.",
  },
  {
    id: "05",
    title: "24/7 TECHNICAL SALES AGENT",
    subtitle: "Your Always-On Sales Head",
    body: '"Our AI agent takes inbound queries 24/7, understands exact technical specs, and locks qualified meetings directly into your calendar."',
  },
  {
    id: "06",
    title: "CAPACITY-BASED ROUTING",
    subtitle: "High-Value Network Bypassing",
    body: '"If a custom order matches your factory\'s exact capabilities, our team personally notifies you and routes the high-value deal directly to your unit."',
  },
];

export function CoreInfrastructure() {

  return (
    <section id="solution" className="min-h-[100svh] w-full flex flex-col justify-center items-center relative overflow-hidden bg-[#0A0A0A] py-16 md:py-32">
      
      {/* Watermark */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(500px,80vw)] h-[min(500px,80vh)] md:w-[800px] md:h-[800px] opacity-[0.04] z-0 pointer-events-none flex items-center justify-center">
        <img
          src="/images/LOGO.png"
          alt="Konark Chakra"
          className="w-full h-full object-contain invert brightness-[1.5] contrast-[1.2] sepia-[0.8] hue-rotate-[-10deg] saturate-[1.5]"
        />
      </div>

      {/* Center Content */}
      <div className="flex flex-col items-center justify-center h-full max-w-6xl mx-auto px-4 sm:px-6 z-10 w-full">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center mb-10 md:mb-16"
        >
          <span className="text-[10px] md:text-xs tracking-[0.15em] font-[family-name:var(--font-cormorant)] font-light text-[#D4CAA3] uppercase mb-3 md:mb-4 block">
            The Solution Ecosystem
          </span>
          <h2
            className="text-3xl sm:text-4xl md:text-6xl font-serif font-light text-[#F9F6EE] leading-[1.15] tracking-tight uppercase [text-wrap:balance]"
            style={{ textShadow: "0 0 30px rgba(249, 246, 238, 0.2)" }}
          >
            CORE INFRASTRUCTURE
          </h2>
        </motion.div>

        {/* Bento Box Grid */}
        <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-8 md:gap-12 mb-8 md:mb-16">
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
                className="relative border border-white/[0.08] bg-[#0A0A0A]/90 md:bg-white/[0.04] md:backdrop-blur-sm p-6 md:p-12 overflow-hidden group transition-all duration-700 md:min-h-[250px] flex flex-col justify-start"
              >
                {/* Massive faded background number */}
                <span className="text-7xl md:text-9xl font-black text-white/[0.03] absolute -bottom-4 md:-bottom-6 -right-2 md:-right-4 pointer-events-none md:group-hover:text-white/[0.05] transition-colors duration-700">
                  {item.id}
                </span>

                {/* Hover Reveal Overlay (Desktop Only) */}
                <div className="hidden md:flex absolute inset-0 p-8 items-center justify-center bg-[#0a0a0a]/95 backdrop-blur-md opacity-0 group-hover:opacity-100 transition-all duration-500 z-20">
                  <p className="text-xl md:text-2xl font-[family-name:var(--font-cormorant)] italic text-center leading-relaxed text-[#D4CAA3]/90 px-4">
                    {item.body}
                  </p>
                </div>

                <div className="relative z-10 flex flex-col space-y-2 md:space-y-4 w-full h-full justify-center">
                  <div>
                    <h3 className="text-lg md:text-2xl font-[family-name:var(--font-cormorant)] text-[#D4CAA3] uppercase tracking-[0.1em] mb-1 md:mb-2">
                      {item.title}
                    </h3>
                    <h4 className="text-sm md:text-lg font-sans font-medium text-white/90">
                      {item.subtitle}
                    </h4>
                  </div>
                  {/* Inline text on mobile, hidden on desktop where hover works */}
                  <p className="md:hidden text-xs sm:text-sm font-[family-name:var(--font-cormorant)] italic text-[#D4CAA3]/70 leading-relaxed pt-2">
                    {item.body}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

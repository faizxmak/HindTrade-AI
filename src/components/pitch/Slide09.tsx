"use client";

import React from "react";
import { motion } from "framer-motion";
import { Check, X } from "lucide-react";

const metrics = [
  {
    title: "01 | Buyer Trust & Identity",
    generic: "Mixed with unverified/fake traders. Zero institutional trust.",
    hindtrade: "Sovereign Verified Trade Card (100% IEC & GST vetted).",
  },
  {
    title: "02 | Product Discovery",
    generic: "Keyword spam. True technical capabilities remain hidden.",
    hindtrade: "Mapped by exact HSN and technical manufacturing specs.",
  },
  {
    title: "03 | Customs Compliance",
    generic: "Zero support. You bear the ₹50,000+ penalty for wrong HSN.",
    hindtrade: "Agent Ekayan applies GRI 1-6 deterministic logic. 98% accuracy.",
  },
  {
    title: "04 | Inquiry Handling",
    generic: "Manual WhatsApp/Emails. High friction, delayed responses.",
    hindtrade: "24/7 AI Negotiator instantly answers and locks meetings.",
  },
  {
    title: "05 | Global Timezones",
    generic: "Lose European/US buyers while your team sleeps.",
    hindtrade: "Always-on. Timezone friction is permanently eliminated.",
  },
  {
    title: "06 | Trade Documentation",
    generic: "Manual typing. Human errors ruin Proformas & LCs.",
    hindtrade: "Zero-Touch. Proforma, Packing List, BOL auto-generated in clicks.",
  },
  {
    title: "07 | Lead Quality",
    generic: "High volume of junk/spam inquiries. Time wasted filtering.",
    hindtrade: "Custom order routing. Only high-value, capability-matched deals.",
  },
  {
    title: "08 | Catalog Presentation",
    generic: "Dead PDFs and scattered, unstandardized images.",
    hindtrade: "Digitized, pre-classified, interactive visual inventory.",
  },
  {
    title: "09 | Customs Clearance",
    generic: "High risk of shipment holds and blocked Input Tax Credit (ITC).",
    hindtrade: "Auto-generates court-admissible audit defense packets.",
  },
  {
    title: "10 | Team Bandwidth",
    generic: "Sales team operates as data-entry clerks.",
    hindtrade: "Sales team focuses 100% on closing the actual deals.",
  },
  {
    title: "11 | Scale Dynamics",
    generic: "Linear. More exports require hiring more operational staff.",
    hindtrade: "Exponential. AI scales infinitely without adding headcount.",
  },
  {
    title: "12 | Financial ROI",
    generic: "Pay upfront lakhs for \"visibility\" with zero conversion guarantees.",
    hindtrade: "Invest in an autonomous digital workforce that drives direct revenue.",
  },
];

export const Slide09 = React.memo(() => {
  return (
    <section className="min-h-[100svh] w-full snap-start snap-always flex flex-col justify-center items-center relative overflow-hidden bg-[#0A0A0A] px-4 sm:px-6 md:px-8 py-8 sm:py-10 md:py-6 pt-12 sm:pt-14 md:pt-16">
      
      {/* Background Glow — viewport-clamped, blur reduced on mobile */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(800px,100vw)] h-[min(800px,100vh)] bg-[#D4CAA3]/5 blur-[60px] md:blur-[150px] rounded-full pointer-events-none z-0" aria-hidden="true" />

      {/* Main Content Container */}
      <div className="flex flex-col flex-1 max-w-7xl mx-auto z-10 w-full relative">
        
        {/* Header Section */}
        <div className="text-center mb-4 sm:mb-6 md:mb-8 w-full z-10 shrink-0">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-[0.6rem] sm:text-xs tracking-[0.15em] sm:tracking-[0.2em] font-sans font-medium text-[#D4CAA3] mb-2 sm:mb-3 uppercase block">
              ✦ ARCHITECTURAL SUPREMACY
            </span>
            <h2
              className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-[family-name:var(--font-cormorant)] font-light text-[#F9F6EE] leading-[1.15] tracking-[0.01em] sm:tracking-[0.02em] uppercase mb-3 sm:mb-4 [text-wrap:balance]"
              style={{ textShadow: "0 0 30px rgba(249, 246, 238, 0.15)" }}
            >
              The 12-Point Spec Analysis.
            </h2>
          </motion.div>
        </div>

        {/* Spec Table Container */}
        <div className="flex-1 w-full max-w-6xl mx-auto relative overflow-hidden rounded-xl border border-white/10 bg-black/80 md:bg-white/[0.01] md:backdrop-blur-md flex flex-col">
          
          {/* Table Header (Sticky) */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-0 border-b border-white/10 bg-[#0A0A0A]/90 md:backdrop-blur-xl z-20 shrink-0">
            <div className="hidden md:flex col-span-4 p-3 sm:p-4 md:p-6 items-center border-r border-white/5">
              <span className="text-[9px] sm:text-[10px] tracking-[0.1em] sm:tracking-[0.15em] font-sans font-medium text-[#E5E5E5]/60 uppercase">Operational Metric</span>
            </div>
            <div className="col-span-1 md:col-span-4 p-3 sm:p-4 md:p-6 flex flex-col items-center justify-center md:border-r border-white/5 bg-red-900/5">
              <span className="text-[9px] sm:text-[10px] tracking-[0.1em] sm:tracking-[0.15em] font-sans font-medium text-red-400/80 uppercase text-center">Generic B2B (The Bleed)</span>
            </div>
            <div className="col-span-1 md:col-span-4 p-3 sm:p-4 md:p-6 flex flex-col items-center justify-center bg-[#D4CAA3]/5 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-b from-[#D4CAA3]/10 to-transparent pointer-events-none" aria-hidden="true" />
              <span className="text-[9px] sm:text-[10px] tracking-[0.1em] sm:tracking-[0.15em] font-sans font-bold text-[#D4CAA3] uppercase shadow-sm text-center">HindTrade AI (The OS)</span>
            </div>
          </div>

          {/* Table Body (Scrollable) */}
          <div className="flex-1 overflow-y-auto overflow-x-hidden hide-scrollbar pb-16">
            <div className="flex flex-col">
              {metrics.map((metric, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "100px" }}
                  transition={{ duration: 0.4, delay: idx * 0.03 }}
                  className="grid grid-cols-1 md:grid-cols-12 gap-0 border-b border-white/5 hover:bg-white/[0.02] transition-colors duration-300 group"
                >
                  {/* Col 1: Metric */}
                  <div className="col-span-1 md:col-span-4 p-3 sm:p-4 md:p-6 flex items-center border-r border-white/5 border-b md:border-b-0">
                    <h4 className="text-xs sm:text-sm md:text-base font-[family-name:var(--font-cormorant)] text-[#F9F6EE] tracking-wide group-hover:text-[#D4CAA3] transition-colors duration-300">
                      {metric.title}
                    </h4>
                  </div>

                  {/* Col 2: Generic B2B */}
                  <div className="col-span-1 md:col-span-4 p-3 sm:p-4 md:p-6 flex flex-col items-center justify-center text-center border-r border-white/5 bg-red-900/[0.02] border-b md:border-b-0">
                    <X className="w-3 sm:w-4 h-3 sm:h-4 text-red-500/50 mb-1.5 sm:mb-2" />
                    <p className="text-[10px] sm:text-xs text-red-200/50 font-sans font-light leading-relaxed">
                      {metric.generic}
                    </p>
                  </div>

                  {/* Col 3: HindTrade AI */}
                  <div className="col-span-1 md:col-span-4 p-3 sm:p-4 md:p-6 flex flex-col items-center justify-center text-center bg-[#D4CAA3]/[0.05] relative group-hover:bg-[#D4CAA3]/10 transition-colors duration-300">
                    <Check className="w-4 sm:w-5 h-4 sm:h-5 text-[#D4CAA3] mb-1.5 sm:mb-2" strokeWidth={2.5} />
                    <p className="text-[10px] sm:text-xs text-[#F9F6EE] font-sans font-medium leading-relaxed">
                      {metric.hindtrade}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Bottom Fade Overlay for scroll indication */}
          <div className="absolute bottom-0 left-0 w-full h-16 sm:h-20 md:h-24 bg-gradient-to-t from-[#0A0A0A] to-transparent pointer-events-none z-10 rounded-b-xl" aria-hidden="true" />

        </div>

      </div>
    </section>
  );
});

Slide09.displayName = "Slide09";

export default Slide09;

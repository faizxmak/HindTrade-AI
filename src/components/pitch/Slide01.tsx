"use client";

import React from "react";
import { motion } from "framer-motion";

export const Slide01 = React.memo(() => {
  return (
    <motion.section
      initial={{ y: "100%" }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="min-h-[100svh] w-full snap-start snap-always flex flex-col justify-between items-center relative overflow-hidden bg-[#0A0A0A] px-4 sm:px-6 md:px-12 py-6 sm:py-8"
    >
      {/* Top Navigation — fluid insets */}
      <div className="w-full flex justify-between items-center z-20 text-xs tracking-[0.1em] sm:tracking-[0.15em] font-[family-name:var(--font-cormorant)] font-light uppercase pt-2">
        <div className="text-[#D4CAA3]">HINDTRADE AI</div>
        <div className="text-[#D4CAA3] hidden sm:block">Slide 01 · Intro &amp; Thesis</div>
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
      <div className="flex flex-col items-center justify-center flex-1 max-w-4xl mx-auto text-center z-10 w-full">

        {/* Top Kicker */}
        <motion.p
          initial={{ opacity: 0, y: -20, letterSpacing: "0.05em" }}
          animate={{ opacity: 1, y: 0, letterSpacing: "0.15em" }}
          transition={{ duration: 1.2, ease: [0.25, 0.1, 0.25, 1], delay: 0.1 }}
          className="mb-4 sm:mb-6 md:mb-8 text-[0.6rem] sm:text-xs font-sans text-[#D4CAA3] uppercase tracking-[0.1em] sm:tracking-[0.15em] [text-wrap:balance] break-words"
          style={{ textShadow: "0 0 15px rgba(212, 202, 163, 0.25)" }}
        >
          EXCLUSIVE FOLLOW-UP FOR THE ISGE EXHIBITORS
        </motion.p>

        {/* Main Heading */}
        <motion.h1
          initial={{ opacity: 0 }}
          animate={{
            opacity: 1,
            textShadow: [
              "0 0 20px rgba(212, 202, 163, 0.45), 0 0 40px rgba(212, 202, 163, 0.2)",
              "0 0 10px rgba(212, 202, 163, 0.2), 0 0 20px rgba(212, 202, 163, 0.1)",
              "0 0 20px rgba(212, 202, 163, 0.45), 0 0 40px rgba(212, 202, 163, 0.2)"
            ]
          }}
          transition={{
            opacity: { duration: 0.8, delay: 0.5 },
            textShadow: { duration: 4, repeat: Infinity, ease: "easeInOut" }
          }}
          className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-[family-name:var(--font-cormorant)] font-light text-[#F9F6EE] mb-2 sm:mb-3 leading-[1.05] tracking-[0.02em] sm:tracking-[0.04em] uppercase [text-wrap:balance]"
          style={{ textShadow: "0 0 30px rgba(249, 246, 238, 0.2)" }}
        >
          HINDTRADE AI
        </motion.h1>

        {/* Sub-heading */}
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8, ease: "easeOut" }}
          className="text-[0.6rem] sm:text-xs tracking-[0.1em] sm:tracking-[0.15em] font-[family-name:var(--font-cormorant)] font-light text-[#D4CAA3] mb-6 sm:mb-8 md:mb-10 uppercase"
        >
          India&apos;s First Verified Trade Intelligence Platform
        </motion.p>

        {/* Hero Paragraph */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.0 }}
          className="text-sm sm:text-base md:text-xl text-[#E5E5E5] font-sans font-light max-w-3xl mb-3 sm:mb-5 leading-snug [text-wrap:balance] [overflow-wrap:break-word]"
        >
        Jalandhar and Meerut build world-class products. But to global buyers, Still invisible.
Verification is scattered and manual. Inventory is trapped in dead PDFs. HindTrade AI changes this Permanently
        </motion.p>

        {/* Secondary Reality Paragraph */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.3 }}
          className="text-xs sm:text-sm md:text-base text-[#E5E5E5] font-sans font-extralight max-w-2xl mb-6 sm:mb-8 md:mb-10 leading-relaxed [text-wrap:balance]"
        >
          1 wrong HSN digit = ₹50,000+ penalty. We transform your physical manufacturing capability into an{" "}
          <span className="text-[#D4CAA3]">
            Institutional Verified Trade Identity
          </span>
          .
        </motion.p>

        {/* Pill Tags — Grid layout with 44px touch targets */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.5 }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-3 w-full max-w-sm sm:max-w-lg"
        >
          <span className="border-[0.5px] border-[#D4CAA3]/50 shadow-[0_0_10px_rgba(212,202,163,0.2)] px-4 py-2.5 min-h-[44px] flex items-center justify-center rounded-none text-[10px] font-sans tracking-[0.15em] sm:tracking-[0.2em] text-[#D4CAA3] uppercase bg-[#D4CAA3]/5">
            IIT ROPAR INCUBATED
          </span>
          <span className="border-[0.5px] border-[#D4CAA3]/50 shadow-[0_0_10px_rgba(212,202,163,0.2)] px-4 py-2.5 min-h-[44px] flex items-center justify-center rounded-none text-[10px] font-sans tracking-[0.15em] sm:tracking-[0.2em] text-[#D4CAA3] uppercase bg-[#D4CAA3]/5">
            PVT LTD REGISTERED
          </span>
          <span className="border-[0.5px] border-[#D4CAA3]/50 shadow-[0_0_10px_rgba(212,202,163,0.2)] px-4 py-2.5 min-h-[44px] flex items-center justify-center rounded-none text-[10px] font-sans tracking-[0.15em] sm:tracking-[0.2em] text-[#D4CAA3] uppercase bg-[#D4CAA3]/5">
            GITEX DUBAI 2026
          </span>
        </motion.div>
      </div>

      {/* Bottom Footer — relative flow, 2x2 grid on mobile */}
      <div className="w-full z-20 mt-6 sm:mt-8">
        <div className="grid grid-cols-2 gap-y-4 gap-x-4 md:grid-cols-4 md:gap-4 md:divide-x divide-[#D4CAA3]/30 border-t border-[#D4CAA3]/20 pt-4 text-left">
          <div className="px-2">
            <div className="text-zinc-600 text-[8px] tracking-[0.2em] mb-1 font-sans font-semibold uppercase">FOUNDER</div>
            <div className="text-zinc-300 text-[10px] tracking-wider font-sans font-medium">Harshit Choudhary · NIT Jalandhar</div>
          </div>
          <div className="px-2">
            <div className="text-zinc-600 text-[8px] tracking-[0.2em] mb-1 font-sans font-semibold uppercase">MISSION</div>
            <div className="text-zinc-300 text-[10px] tracking-wider font-sans font-medium">Build the Digital Trust Layer for 1.3M Indian SME Exporters</div>
          </div>
          <div className="px-2">
            <div className="text-zinc-600 text-[8px] tracking-[0.2em] mb-1 font-sans font-semibold uppercase">HERE FOR</div>
            <div className="text-zinc-300 text-[10px] tracking-wider font-sans font-medium">Onboarding Founding Manufacturers</div>
          </div>
          <div className="px-2">
            <div className="text-zinc-600 text-[8px] tracking-[0.2em] mb-1 font-sans font-semibold uppercase">STAGE</div>
            <div className="text-zinc-300 text-[10px] tracking-wider font-sans font-medium">Beta-Launch</div>
          </div>
        </div>
      </div>
    </motion.section>
  );
});

Slide01.displayName = "Slide01";

export default Slide01;

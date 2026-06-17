"use client";

import React from "react";
import { motion } from "framer-motion";

export const Slide11 = React.memo(() => {
  return (
    <section className="h-screen w-full snap-start snap-always flex flex-col justify-center items-center relative overflow-hidden bg-[#0A0A0A] py-6">
      
      {/* Cinematic Background Glow (Centered) */}
      <div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] bg-[#D4CAA3]/10 blur-[120px] rounded-[100%] pointer-events-none z-0"
      />

      {/* Main Content Container */}
      <div className="flex flex-col max-w-5xl mx-auto px-6 md:px-12 z-10 w-full relative justify-center items-center h-full">
        
        {/* The Grand Vision */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: false }}
          transition={{ duration: 1 }}
          className="text-center w-full flex flex-col items-center justify-center"
        >
          <span className="text-xs md:text-sm tracking-[0.3em] font-sans font-bold text-[#D4CAA3] mb-8 block uppercase drop-shadow-[0_0_15px_rgba(212,202,163,0.3)]">
            ✦ Beyond Discovery: The Autonomous Future ✦
          </span>
          
          <div className="w-24 h-px bg-[#D4CAA3]/30 mb-8" />
          
          <h2 className="text-xl md:text-3xl lg:text-4xl font-[family-name:var(--font-cormorant)] font-light italic text-[#E5E5E5]/90 leading-relaxed tracking-wide px-4">
            "We are building the definitive operating system for Indian manufacturing. Beyond deep integrations with DGFT APIs and banking compliance portals, our immediate roadmap embeds global logistics partners and blockchain-backed payment escrows directly into your infrastructure. From automated sample management to real-time production tracking for your international buyers, executing cross-border trade will soon be as instantaneous and secure as a modern digital payment. Join the sovereign network today, and never touch a physical export document again."
          </h2>

          <div className="w-24 h-px bg-[#D4CAA3]/30 mt-8" />
        </motion.div>

      </div>
    </section>
  );
});

Slide11.displayName = "Slide11";

export default Slide11;

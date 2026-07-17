"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { RotatingFeaturedAsset } from "./RotatingFeaturedAsset";

export function HeroSection() {
  const scrollToRegistry = () => {
    document.getElementById("registry-grid")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="mb-24 pt-20">
      <div className="flex flex-col items-center text-center max-w-4xl mx-auto px-6">
        {/* The Hook Typography */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.25, 1, 0.5, 1] }}
          className="flex items-center gap-3 mb-8"
        >
          <div className="w-12 h-[1px] bg-gradient-to-r from-transparent via-[#D4CAA3]/50 to-transparent" />
          <span 
            className="inline-block uppercase text-[10px] font-semibold text-[#D4CAA3] antialiased tracking-[0.4em] drop-shadow-[0_2px_10px_rgba(0,0,0,0.95)]"
            style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif' }}
          >
            01 // THE ENTRY POINT
          </span>
          <div className="w-12 h-[1px] bg-gradient-to-r from-[#D4CAA3]/50 via-[#D4CAA3]/50 to-transparent" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.1, ease: [0.25, 1, 0.5, 1] }}
          className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl tracking-tight text-white leading-[1.1] drop-shadow-[0_4px_24px_rgba(0,0,0,0.95)] [text-wrap:balance] mb-8"
        >
          Welcome to India's Verified<br />
          <span className="text-white/80 italic font-light">Trade Infrastructure.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.2, ease: [0.25, 1, 0.5, 1] }}
          className="font-sans text-xs md:text-sm tracking-[0.15em] md:tracking-[0.2em] text-zinc-300 max-w-3xl mx-auto leading-[2.2] uppercase font-light drop-shadow-[0_2px_14px_rgba(0,0,0,1)] [text-wrap:balance] mb-12"
        >
          An AI-powered industrial registry connecting <span className="text-white font-medium">verified manufacturing capability</span>, trade intelligence, compliance, and export execution for global institutional procurement.
        </motion.p>

        {/* Action CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.3 }}
        >
          <button
            onClick={scrollToRegistry}
            className="px-10 py-4 bg-white text-black font-sans text-[11px] tracking-[0.25em] font-bold uppercase hover:bg-[#D4CAA3] transition-all duration-300 rounded-none flex items-center justify-center gap-3"
          >
            Explore India's Manufacturing Network <ArrowRight className="w-4 h-4" />
          </button>
        </motion.div>
      </div>

      {/* Extracted Asset Transition */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, delay: 0.6, ease: [0.25, 1, 0.5, 1] }}
        className="mt-40 w-full mx-auto"
      >
        <RotatingFeaturedAsset />
      </motion.div>
    </div>
  );
}

"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { TradeNetworkMap } from "./TradeNetworkMap";
import { RotatingFeaturedAsset } from "./RotatingFeaturedAsset";

export function HeroSection() {
  const scrollToRegistry = () => {
    document.getElementById("registry-grid")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="mb-24 pt-10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-start">
        {/* Left: The Hook Typography */}
        <div className="lg:col-span-6 xl:col-span-7 pr-0 lg:pr-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.25, 1, 0.5, 1] }}
            className="flex items-center gap-3 mb-6"
          >
            <div className="w-6 h-[1px] bg-gradient-to-r from-transparent via-[#D4CAA3]/50 to-transparent" />
            <span 
              className="inline-block uppercase text-[9px] sm:text-[10px] font-semibold text-[#D4CAA3] antialiased tracking-[0.3em] md:tracking-[0.65em] drop-shadow-[0_2px_10px_rgba(0,0,0,0.95)]"
              style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif' }}
            >
              01 // THE ENTRY POINT
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.1, ease: [0.25, 1, 0.5, 1] }}
            className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl tracking-tight text-white leading-tight drop-shadow-[0_4px_24px_rgba(0,0,0,0.95)] [text-wrap:balance] mb-8"
          >
            Welcome to India's Verified<br />
            <span className="text-white/80 italic font-light">Trade Infrastructure.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.2, ease: [0.25, 1, 0.5, 1] }}
            className="font-sans text-xs md:text-sm tracking-[0.1em] md:tracking-[0.2em] text-zinc-200 max-w-4xl mx-auto leading-[2.2] uppercase font-light drop-shadow-[0_2px_14px_rgba(0,0,0,1)] [text-wrap:balance] mb-12"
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
              className="w-full sm:w-auto px-8 py-3.5 bg-white text-black font-sans text-[10px] tracking-[0.25em] font-bold uppercase hover:bg-[#D4CAA3] transition-all duration-300 rounded-none min-h-[44px] flex items-center justify-center gap-3"
            >
              Explore India's Manufacturing Network <ArrowRight className="w-4 h-4" />
            </button>
          </motion.div>
        </div>

        {/* Right: Network Map ONLY */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.2, delay: 0.4, ease: [0.25, 1, 0.5, 1] }}
          className="lg:col-span-6 xl:col-span-5"
        >
          <TradeNetworkMap />
        </motion.div>
      </div>

      {/* Extracted Asset Transition */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, delay: 0.6, ease: [0.25, 1, 0.5, 1] }}
        className="mt-56 w-full mx-auto"
      >
        <RotatingFeaturedAsset />
      </motion.div>
    </div>
  );
}

"use client";

import React from "react";
import { motion } from "framer-motion";

export const Slide06 = React.memo(() => {
  return (
    <section className="min-h-[100svh] w-full snap-start snap-always flex flex-col relative overflow-hidden bg-[#0A0A0A] px-4 sm:px-6 md:px-12 py-8 sm:py-10 md:py-6">
      {/* Main Content Container */}
      <div className="flex flex-col justify-center items-center flex-1 max-w-7xl mx-auto z-10 w-full pt-8 sm:pt-12 md:pt-20">
        
        {/* Header Section */}
        <div className="text-center mb-6 sm:mb-8 md:mb-12">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8 }}
            className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-[family-name:var(--font-cormorant)] font-light text-[#F9F6EE] mb-3 sm:mb-4 leading-[1.15] tracking-[0.01em] sm:tracking-[0.02em] uppercase [text-wrap:balance]"
            style={{ textShadow: "0 0 30px rgba(249, 246, 238, 0.2)" }}
          >
            THE ONBOARDING EXPERIENCE
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xs sm:text-sm md:text-base text-[#E5E5E5] font-sans font-extralight max-w-2xl mx-auto leading-relaxed [text-wrap:balance]"
          >
            White-glove integration. We do the heavy lifting, you keep running your factory.
          </motion.p>
        </div>

        {/* 4-Step Process Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 sm:gap-5 md:gap-4 items-stretch relative w-full mb-6 sm:mb-8 md:mb-12">
          {/* Subtle connecting arrows — desktop only */}
          <div className="hidden md:block absolute top-1/2 left-[calc(25%-12px)] -translate-y-1/2 text-[#D4CAA3]/40 text-xl z-20">→</div>
          <div className="hidden md:block absolute top-1/2 left-[calc(50%-12px)] -translate-y-1/2 text-[#D4CAA3]/40 text-xl z-20">→</div>
          <div className="hidden md:block absolute top-1/2 left-[calc(75%-12px)] -translate-y-1/2 text-[#D4CAA3]/40 text-xl z-20">→</div>

          {/* Step 01 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="border-[0.5px] border-white/[0.08] bg-black/80 md:bg-gradient-to-br md:from-white/[0.04] md:to-transparent md:backdrop-blur-sm p-5 sm:p-6 md:p-8 h-full min-h-[180px] sm:min-h-[200px] md:min-h-[220px] flex flex-col justify-start relative group md:hover:-translate-y-1 md:hover:border-[#D4CAA3]/40 transition-all duration-500"
          >
            <div className="text-[#D4CAA3] text-[0.6rem] sm:text-xs font-sans tracking-[0.15em] sm:tracking-[0.2em] mb-3 sm:mb-4 uppercase">
              01 | EXCLUSIVE SCOUTING
            </div>
            <p className="text-xs sm:text-sm text-[#E5E5E5]/80 font-sans font-extralight leading-relaxed">
              We don't accept everyone. Our team manually researches and attends global expos (like ISGE) to handpick and analyze Tier-1, capable manufacturers.
            </p>
          </motion.div>

          {/* Step 02 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="border-[0.5px] border-white/[0.08] bg-black/80 md:bg-gradient-to-br md:from-white/[0.04] md:to-transparent md:backdrop-blur-sm p-5 sm:p-6 md:p-8 h-full min-h-[180px] sm:min-h-[200px] md:min-h-[220px] flex flex-col justify-start relative group md:hover:-translate-y-1 md:hover:border-[#D4CAA3]/40 transition-all duration-500"
          >
            <div className="text-[#D4CAA3] text-[0.6rem] sm:text-xs font-sans tracking-[0.15em] sm:tracking-[0.2em] mb-3 sm:mb-4 uppercase">
              02 | ON-SITE CONCIERGE
            </div>
            <p className="text-xs sm:text-sm text-[#E5E5E5]/80 font-sans font-extralight leading-relaxed">
              We come to you. We collect your IEC, GST, product catalogs, and shipment history. You do nothing except open the door. Zero operational friction.
            </p>
          </motion.div>

          {/* Step 03 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="border-[0.5px] border-white/[0.08] bg-black/80 md:bg-gradient-to-br md:from-white/[0.04] md:to-transparent md:backdrop-blur-sm p-5 sm:p-6 md:p-8 h-full min-h-[180px] sm:min-h-[200px] md:min-h-[220px] flex flex-col justify-start relative group md:hover:-translate-y-1 md:hover:border-[#D4CAA3]/40 transition-all duration-500"
          >
            <div className="text-[#D4CAA3] text-[0.6rem] sm:text-xs font-sans tracking-[0.15em] sm:tracking-[0.2em] mb-3 sm:mb-4 uppercase">
              03 | VERIFY & GO LIVE
            </div>
            <p className="text-xs sm:text-sm text-[#E5E5E5]/80 font-sans font-extralight leading-relaxed">
              Agent Ekayan strictly classifies every product. Your Verified Trade Card goes live. Global buyers can now find, trust, and contact you instantly.
            </p>
          </motion.div>

          {/* Step 04 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="border-[0.5px] border-white/[0.08] bg-black/80 md:bg-gradient-to-br md:from-white/[0.04] md:to-transparent md:backdrop-blur-sm p-5 sm:p-6 md:p-8 h-full min-h-[180px] sm:min-h-[200px] md:min-h-[220px] flex flex-col justify-start relative group md:hover:-translate-y-1 md:hover:border-[#D4CAA3]/40 transition-all duration-500"
          >
            <div className="text-[#D4CAA3] text-[0.6rem] sm:text-xs font-sans tracking-[0.15em] sm:tracking-[0.2em] mb-3 sm:mb-4 uppercase">
              04 | DEAL EXECUTION
            </div>
            <p className="text-xs sm:text-sm text-[#E5E5E5]/80 font-sans font-extralight leading-relaxed">
              High-value leads arrive. Export documentation auto-generates in clicks. You focus entirely on closing deals and manufacturing, not paperwork.
            </p>
          </motion.div>
        </div>

        {/* The HindTrade Promise Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="w-full border-[0.5px] border-[#D4CAA3]/20 bg-gradient-to-r from-[#D4CAA3]/10 to-transparent p-5 sm:p-6 md:p-8 lg:p-10 relative overflow-hidden group hover:border-[#D4CAA3]/40 transition-colors duration-500"
        >
          {/* Subtle light flair */}
          <div className="absolute top-0 left-0 w-1/3 h-full bg-gradient-to-r from-white/[0.02] to-transparent skew-x-12 -translate-x-full group-hover:translate-x-[300%] transition-transform duration-1000 ease-in-out" aria-hidden="true" />
          
          <h3 className="text-base sm:text-lg md:text-xl font-[family-name:var(--font-cormorant)] text-[#D4CAA3] uppercase tracking-[0.08em] sm:tracking-[0.1em] mb-3 sm:mb-4">
            ✦ THE HINDTRADE PROMISE
          </h3>
          
          <p className="text-xs sm:text-sm md:text-base text-[#E5E5E5]/90 font-sans font-light leading-relaxed max-w-4xl mb-4 sm:mb-6 [text-wrap:balance]">
            We do not chase blind internet traffic. We build an exclusive network of verified exporters and treat them as partners. Your factory's operational problems dictate our tech roadmap—your issues become our next features.
          </p>

          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3 md:gap-4 border-t-[0.5px] border-white/10 pt-4 sm:pt-6">
            <span className="text-[0.6rem] sm:text-xs font-sans tracking-[0.1em] sm:tracking-[0.15em] text-[#D4CAA3] uppercase whitespace-nowrap">
              Complimentary for Members:
            </span>
            <span className="text-[0.6rem] sm:text-xs md:text-sm text-[#E5E5E5]/60 font-sans font-extralight italic">
              We schedule dedicated webinars and on-site meetups for your staff, training your workforce on how to leverage AI in global trade and scale efficiently.
            </span>
          </div>
        </motion.div>

      </div>
    </section>
  );
});

Slide06.displayName = "Slide06";

export default Slide06;

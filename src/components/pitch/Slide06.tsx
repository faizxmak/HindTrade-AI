"use client";

import React from "react";
import { motion } from "framer-motion";

export const Slide06 = React.memo(() => {
  return (
    <section className="h-screen w-full snap-start snap-always flex flex-col relative overflow-hidden bg-[#0A0A0A]">
      {/* Main Content Container */}
      <div className="flex flex-col justify-center items-center h-full max-w-7xl mx-auto px-6 md:px-12 z-10 w-full pt-20">
        
        {/* Header Section */}
        <div className="text-center mb-12">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="text-3xl md:text-5xl font-[family-name:var(--font-cormorant)] font-light text-[#F9F6EE] mb-4 leading-[1.15] tracking-[0.02em] uppercase"
            style={{ textShadow: "0 0 30px rgba(249, 246, 238, 0.2)" }}
          >
            THE ONBOARDING EXPERIENCE
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: false, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-sm md:text-base text-[#E5E5E5] font-sans font-extralight max-w-2xl mx-auto leading-relaxed"
          >
            White-glove integration. We do the heavy lifting, you keep running your factory.
          </motion.p>
        </div>

        {/* 4-Step Process Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 md:gap-4 items-center relative w-full mb-12">
          {/* Subtle connecting lines/arrows */}
          <div className="hidden md:block absolute top-1/2 left-[calc(25%-12px)] -translate-y-1/2 text-[#D4CAA3]/40 text-xl z-20">→</div>
          <div className="hidden md:block absolute top-1/2 left-[calc(50%-12px)] -translate-y-1/2 text-[#D4CAA3]/40 text-xl z-20">→</div>
          <div className="hidden md:block absolute top-1/2 left-[calc(75%-12px)] -translate-y-1/2 text-[#D4CAA3]/40 text-xl z-20">→</div>

          {/* Step 01 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, margin: "-50px" }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="border-[0.5px] border-white/[0.08] bg-gradient-to-br from-white/[0.04] to-transparent backdrop-blur-sm p-6 md:p-8 h-full min-h-[220px] flex flex-col justify-start relative group hover:-translate-y-1 hover:border-[#D4CAA3]/40 transition-all duration-500"
          >
            <div className="text-[#D4CAA3] text-xs font-sans tracking-[0.2em] mb-4 uppercase">
              01 | EXCLUSIVE SCOUTING
            </div>
            <p className="text-sm text-[#E5E5E5]/80 font-sans font-extralight leading-relaxed">
              We don't accept everyone. Our team manually researches and attends global expos (like ISGE) to handpick and analyze Tier-1, capable manufacturers.
            </p>
          </motion.div>

          {/* Step 02 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, margin: "-50px" }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="border-[0.5px] border-white/[0.08] bg-gradient-to-br from-white/[0.04] to-transparent backdrop-blur-sm p-6 md:p-8 h-full min-h-[220px] flex flex-col justify-start relative group hover:-translate-y-1 hover:border-[#D4CAA3]/40 transition-all duration-500"
          >
            <div className="text-[#D4CAA3] text-xs font-sans tracking-[0.2em] mb-4 uppercase">
              02 | ON-SITE CONCIERGE
            </div>
            <p className="text-sm text-[#E5E5E5]/80 font-sans font-extralight leading-relaxed">
              We come to you. We collect your IEC, GST, product catalogs, and shipment history. You do nothing except open the door. Zero operational friction.
            </p>
          </motion.div>

          {/* Step 03 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, margin: "-50px" }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="border-[0.5px] border-white/[0.08] bg-gradient-to-br from-white/[0.04] to-transparent backdrop-blur-sm p-6 md:p-8 h-full min-h-[220px] flex flex-col justify-start relative group hover:-translate-y-1 hover:border-[#D4CAA3]/40 transition-all duration-500"
          >
            <div className="text-[#D4CAA3] text-xs font-sans tracking-[0.2em] mb-4 uppercase">
              03 | VERIFY & GO LIVE
            </div>
            <p className="text-sm text-[#E5E5E5]/80 font-sans font-extralight leading-relaxed">
              Agent Ekayan strictly classifies every product. Your Verified Trade Card goes live. Global buyers can now find, trust, and contact you instantly.
            </p>
          </motion.div>

          {/* Step 04 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, margin: "-50px" }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="border-[0.5px] border-white/[0.08] bg-gradient-to-br from-white/[0.04] to-transparent backdrop-blur-sm p-6 md:p-8 h-full min-h-[220px] flex flex-col justify-start relative group hover:-translate-y-1 hover:border-[#D4CAA3]/40 transition-all duration-500"
          >
            <div className="text-[#D4CAA3] text-xs font-sans tracking-[0.2em] mb-4 uppercase">
              04 | DEAL EXECUTION
            </div>
            <p className="text-sm text-[#E5E5E5]/80 font-sans font-extralight leading-relaxed">
              High-value leads arrive. Export documentation auto-generates in clicks. You focus entirely on closing deals and manufacturing, not paperwork.
            </p>
          </motion.div>
        </div>

        {/* The HindTrade Promise Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, margin: "-50px" }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="w-full border-[0.5px] border-[#D4CAA3]/20 bg-gradient-to-r from-[#D4CAA3]/10 to-transparent p-8 md:p-10 relative overflow-hidden group hover:border-[#D4CAA3]/40 transition-all duration-500"
        >
          {/* Subtle light flair */}
          <div className="absolute top-0 left-0 w-1/3 h-full bg-gradient-to-r from-white/[0.02] to-transparent skew-x-12 -translate-x-full group-hover:translate-x-[300%] transition-transform duration-1000 ease-in-out" />
          
          <h3 className="text-lg md:text-xl font-[family-name:var(--font-cormorant)] text-[#D4CAA3] uppercase tracking-[0.1em] mb-4">
            ✦ THE HINDTRADE PROMISE
          </h3>
          
          <p className="text-sm md:text-base text-[#E5E5E5]/90 font-sans font-light leading-relaxed max-w-4xl mb-6">
            We do not chase blind internet traffic. We build an exclusive network of verified exporters and treat them as partners. Your factory's operational problems dictate our tech roadmap—your issues become our next features.
          </p>

          <div className="flex flex-col md:flex-row md:items-center gap-3 md:gap-4 border-t-[0.5px] border-white/10 pt-6">
            <span className="text-xs font-sans tracking-[0.15em] text-[#D4CAA3] uppercase whitespace-nowrap">
              Complimentary for Members:
            </span>
            <span className="text-xs md:text-sm text-[#E5E5E5]/60 font-sans font-extralight italic">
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

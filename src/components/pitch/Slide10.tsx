"use client";

import React from "react";
import { motion } from "framer-motion";
import { X, Check, MapPin, Search, Cpu, AlertTriangle } from "lucide-react";

export const Slide10 = React.memo(() => {
  return (
    <section id="founding-member-offer" className="w-full flex flex-col justify-center items-center relative bg-[#0A0A0A] px-4 sm:px-6 md:px-8 py-12 sm:py-16 md:py-24 overflow-hidden">
      
      {/* Optimized Background (No heavy blur, just radial gradient) */}
      <div 
        className="absolute inset-0 pointer-events-none z-0"
        style={{
          background: 'radial-gradient(circle at 50% 50%, rgba(212, 202, 163, 0.04) 0%, transparent 60%)'
        }}
        aria-hidden="true"
      />

      {/* Main Content Container */}
      <div className="flex flex-col h-full max-w-7xl mx-auto z-10 w-full relative justify-center">
        
        {/* Header Section */}
        <div className="text-center mb-3 sm:mb-4 w-full shrink-0">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5 }}
          >
            <span className="text-[8px] sm:text-[9px] md:text-[10px] tracking-[0.15em] sm:tracking-[0.2em] font-sans font-medium text-[#D4CAA3] mb-1 uppercase block">
              ✦ THE SOVEREIGN ADVANTAGE
            </span>
            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-[family-name:var(--font-cormorant)] font-light text-[#F9F6EE] leading-[1.1] tracking-[0.01em] sm:tracking-[0.02em] mb-1 [text-wrap:balance]">
              Founding Member Program.
            </h2>
            <p className="text-[9px] sm:text-[10px] md:text-xs text-[#E5E5E5]/70 font-sans font-extralight max-w-2xl mx-auto [text-wrap:balance]">
              Lock your advantage. Forever. Exclusive allocation for Jalandhar & Meerut manufacturing clusters.
            </p>
          </motion.div>
        </div>

        {/* 2-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-5 md:gap-6 w-full max-w-6xl mx-auto relative z-10 flex-1 content-center">
          
          {/* Left Column: The Elite Offer & Process */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex flex-col bg-[#D4CAA3]/[0.03] border border-[#D4CAA3]/30 p-4 sm:p-5 rounded-xl relative shadow-[0_0_30px_rgba(212,202,163,0.05)] h-full justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-[8px] sm:text-[9px] font-sans tracking-[0.1em] sm:tracking-[0.15em] text-[#D4CAA3] uppercase font-bold">
                  🥇 TIER 1 — THE ANCHOR COHORT (TOP 5)
                </span>
              </div>
              <h3 className="text-xl sm:text-2xl md:text-3xl font-[family-name:var(--font-cormorant)] text-[#F9F6EE] mb-3 sm:mb-4 tracking-wide">
                FREE. LIFETIME.
              </h3>

              {/* The Concierge Onboarding Process */}
              <div className="flex flex-col space-y-2.5 sm:space-y-3 relative mb-3 sm:mb-4">
                {/* Vertical timeline line */}
                <div className="absolute left-[13px] top-2 bottom-2 w-px bg-gradient-to-b from-[#D4CAA3]/50 to-transparent z-0" />
                
                {/* Step 1 */}
                <div className="flex items-start space-x-2.5 sm:space-x-3 relative z-10">
                  <div className="w-6 h-6 rounded-full bg-[#0A0A0A] border border-[#D4CAA3]/50 flex flex-shrink-0 items-center justify-center mt-0.5">
                    <MapPin className="w-3 h-3 text-[#D4CAA3]" />
                  </div>
                  <div>
                    <h4 className="text-[11px] sm:text-xs font-sans font-medium text-[#F9F6EE] mb-0.5">On-Site Factory Visit</h4>
                    <p className="text-[9px] sm:text-[10px] text-[#E5E5E5]/70 font-sans font-light leading-relaxed">
                      Our core team personally visits your unit in Jalandhar or Meerut to understand your ground operations.
                    </p>
                  </div>
                </div>

                {/* Step 2 */}
                <div className="flex items-start space-x-2.5 sm:space-x-3 relative z-10">
                  <div className="w-6 h-6 rounded-full bg-[#0A0A0A] border border-[#D4CAA3]/50 flex flex-shrink-0 items-center justify-center mt-0.5">
                    <Search className="w-3 h-3 text-[#D4CAA3]" />
                  </div>
                  <div>
                    <h4 className="text-[11px] sm:text-xs font-sans font-medium text-[#F9F6EE] mb-0.5">Workforce Audit</h4>
                    <p className="text-[9px] sm:text-[10px] text-[#E5E5E5]/70 font-sans font-light leading-relaxed">
                      We sit with your sales & ops teams to identify exact manual bottlenecks and compliance gaps.
                    </p>
                  </div>
                </div>

                {/* Step 3 */}
                <div className="flex items-start space-x-2.5 sm:space-x-3 relative z-10">
                  <div className="w-6 h-6 rounded-full bg-[#0A0A0A] border border-[#D4CAA3]/50 flex flex-shrink-0 items-center justify-center mt-0.5">
                    <Cpu className="w-3 h-3 text-[#D4CAA3]" />
                  </div>
                  <div>
                    <h4 className="text-[11px] sm:text-xs font-sans font-medium text-[#F9F6EE] mb-0.5">Custom Tech Integration</h4>
                    <p className="text-[9px] sm:text-[10px] text-[#E5E5E5]/70 font-sans font-light leading-relaxed">
                      We configure Agent Ekayan for your products and hand over your fully automated digital infrastructure.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-auto">
              {/* Tier 2 Box */}
              <div className="bg-white/[0.02] border border-white/10 rounded-lg p-2.5 sm:p-3 mb-2 sm:mb-3">
                <span className="text-[8px] sm:text-[9px] font-sans tracking-[0.08em] sm:tracking-[0.1em] text-[#E5E5E5]/80 uppercase font-bold block mb-0.5">
                  🥈 TIER 2 — NEXT 10 MEMBERS | ₹3,999 /MONTH
                </span>
                <p className="text-[9px] sm:text-[10px] text-[#E5E5E5]/60 font-sans font-light">
                  Price locked forever. Priority support. Direct global buyer intros.
                </p>
              </div>

              {/* 0% Commission Badge */}
              <div className="bg-[#D4CAA3]/10 border border-[#D4CAA3]/40 rounded-md p-2 text-center min-h-[44px] flex items-center justify-center">
                <span className="text-[8px] sm:text-[9px] md:text-[10px] font-sans tracking-[0.1em] sm:tracking-[0.15em] text-[#F9F6EE] uppercase font-bold">
                  <span className="text-[#D4CAA3] mr-1.5 sm:mr-2">✦</span>
                  0% COMMISSION ON ALL DEALS
                  <span className="text-[#D4CAA3] ml-1.5 sm:ml-2">✦</span>
                </span>
              </div>
            </div>
          </motion.div>

          {/* Right Column: The Financial Logic */}
          <div className="flex flex-col h-full space-y-3 sm:space-y-4">
            
            {/* Top Card: The Bleed */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-red-950/10 border border-red-900/30 p-4 sm:p-5 md:p-6 rounded-xl relative flex flex-col justify-center flex-1"
            >
              <h4 className="text-[9px] sm:text-[10px] font-sans tracking-[0.15em] sm:tracking-[0.2em] text-red-400 uppercase font-bold mb-2 sm:mb-3 pb-2 border-b border-red-900/20">
                THE CURRENT BLEED
              </h4>
              
              <ul className="space-y-2.5 sm:space-y-3">
                <li className="flex items-start space-x-2">
                  <X className="w-3 h-3 text-red-500/60 mt-0.5 shrink-0" strokeWidth={3} />
                  <p className="text-[9px] sm:text-[10px] text-[#E5E5E5]/70 font-sans font-light leading-relaxed">
                    <strong className="text-white font-medium">₹1L - ₹3L/yr</strong> wasted on generic B2B portals with zero guaranteed ROI.
                  </p>
                </li>
                <li className="flex items-start space-x-2">
                  <X className="w-3 h-3 text-red-500/60 mt-0.5 shrink-0" strokeWidth={3} />
                  <p className="text-[9px] sm:text-[10px] text-[#E5E5E5]/70 font-sans font-light leading-relaxed">
                    <strong className="text-white font-medium">₹3L+/yr</strong> wasted on sales teams doing manual data entry instead of closing.
                  </p>
                </li>
              </ul>

              <div className="mt-3 sm:mt-4 pt-2 sm:pt-3 border-t border-red-900/20">
                <p className="text-[9px] sm:text-[10px] font-sans font-medium text-red-300/80 tracking-wide">
                  Total Risk: ₹5 Lakhs+ annually with massive operational friction.
                </p>
              </div>
            </motion.div>

            {/* Bottom Card: The Fix */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="bg-[#D4CAA3]/10 border border-[#D4CAA3]/30 p-4 sm:p-5 md:p-6 rounded-xl relative flex flex-col justify-center flex-1"
            >
              <h4 className="text-[9px] sm:text-[10px] font-sans tracking-[0.15em] sm:tracking-[0.2em] text-[#D4CAA3] uppercase font-bold mb-2 sm:mb-3 pb-2 border-b border-[#D4CAA3]/20">
                THE HINDTRADE EDGE
              </h4>
              
              <ul className="space-y-2.5 sm:space-y-3">
                <li className="flex items-start space-x-2">
                  <Check className="w-3 h-3 text-[#D4CAA3] mt-0.5 shrink-0" strokeWidth={3} />
                  <p className="text-[9px] sm:text-[10px] text-[#E5E5E5]/90 font-sans font-light leading-relaxed">
                    <strong className="text-white font-medium">₹48K/yr maximum cost</strong> (or strictly zero for Tier 1).
                  </p>
                </li>
                <li className="flex items-start space-x-2">
                  <Check className="w-3 h-3 text-[#D4CAA3] mt-0.5 shrink-0" strokeWidth={3} />
                  <p className="text-[9px] sm:text-[10px] text-[#E5E5E5]/90 font-sans font-light leading-relaxed">
                    <strong className="text-white font-medium">24/7 Autonomous AI</strong> handling negotiations and zero-touch proformas.
                  </p>
                </li>
              </ul>

              <div className="mt-3 sm:mt-4 pt-2 sm:pt-3 border-t border-[#D4CAA3]/20">
                <p className="text-[9px] sm:text-[10px] font-sans font-bold text-[#D4CAA3] tracking-wide flex items-center">
                  <span className="mr-1.5 sm:mr-2">🚀</span>
                  Net Result: 10X ROI. Your team focuses 100% on manufacturing.
                </p>
              </div>
            </motion.div>

          </div>

        </div>

        {/* BOTTOM SPANNING BANNER: The FOMO Warning */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="w-full max-w-6xl mx-auto mt-3 sm:mt-4 bg-gradient-to-r from-red-900/30 to-[#D4CAA3]/10 border border-red-500/30 rounded-lg p-2.5 sm:p-3 md:p-4 flex items-center justify-center space-x-2 shrink-0 min-h-[44px]"
        >
          <AlertTriangle className="w-3.5 sm:w-4 h-3.5 sm:h-4 text-red-400 shrink-0" />
          <p className="text-[8px] sm:text-[9px] md:text-[10px] font-sans tracking-[0.08em] sm:tracking-[0.1em] text-[#E5E5E5]/90 uppercase font-medium text-center [text-wrap:balance]">
            <span className="text-red-400 font-bold">STRICTLY 20 SPOTS ACROSS JALANDHAR & MEERUT.</span> Public launch price scales to ₹15,000/month in Q4 2026. Secure your infrastructure today.
          </p>
        </motion.div>

      </div>
    </section>
  );
});

Slide10.displayName = "Slide10";

export default Slide10;

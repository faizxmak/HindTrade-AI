"use client";

import React from "react";
import { motion } from "framer-motion";
import { Globe, Network } from "lucide-react";

export const Slide08 = React.memo(() => {
  return (
    <section className="w-full flex flex-col relative overflow-hidden bg-[#0A0A0A] px-4 sm:px-6 md:px-8 pt-10 sm:pt-12 md:pt-16 pb-6 sm:pb-8">
      
      {/* Content Container */}
      <div className="flex flex-col items-center h-full max-w-6xl mx-auto w-full mt-2 relative">
        
        {/* Header Section */}
        <div className="text-center mb-8 sm:mb-10 md:mb-12 w-full z-10">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-[0.6rem] sm:text-xs tracking-[0.15em] sm:tracking-[0.2em] font-sans font-medium text-[#D4CAA3] mb-2 sm:mb-3 uppercase block">
              ✦ THE HINDTRADE JOURNEY
            </span>
            <h2
              className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-[family-name:var(--font-cormorant)] font-light text-[#F9F6EE] leading-[1.15] tracking-[0.01em] sm:tracking-[0.02em] uppercase [text-wrap:balance]"
              style={{ textShadow: "0 0 30px rgba(249, 246, 238, 0.15)" }}
            >
              From Origin to Global Infrastructure.
            </h2>
          </motion.div>
        </div>

        {/* Timeline Container */}
        <div className="relative w-full max-w-4xl mx-auto pb-12 sm:pb-16 md:pb-20">
          
          {/* Central Vertical Line */}
          <div className="absolute left-[20px] md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-[#D4CAA3]/80 via-white/20 to-transparent -translate-x-1/2 z-0" />

          {/* Timeline Steps Container */}
          <div className="relative z-10 flex flex-col space-y-8 sm:space-y-10 md:space-y-0">
            
            {/* Milestone 1 (Left) */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="flex flex-col md:flex-row w-full items-start md:items-center justify-between"
            >
              {/* Desktop Left Content */}
              <div className="hidden md:flex flex-col w-[45%] text-right items-end pr-8 group">
                <img src="/nitj-logo.jpeg" alt="NIT Jalandhar" className="h-10 w-auto object-contain mb-3 rounded-sm transition-all duration-500 hover:scale-105" loading="lazy" />
                <h3 className="text-lg sm:text-xl font-[family-name:var(--font-cormorant)] text-[#F9F6EE] mb-2 tracking-wide">Born at NIT Jalandhar</h3>
                <p className="text-[10px] sm:text-xs text-[#E5E5E5]/70 font-sans font-extralight leading-relaxed">
                  The engineering foundation. Our core architecture and sovereign protocol were conceptualized within the technical ecosystem of Dr. B.R. Ambedkar National Institute of Technology.
                </p>
              </div>

              {/* Node Dot */}
              <div className="absolute left-[20px] md:left-1/2 w-3 h-3 bg-[#0A0A0A] border-2 border-[#D4CAA3] rounded-full -translate-x-1/2 mt-2 md:mt-0 shadow-[0_0_10px_rgba(212,202,163,0.5)] z-20" />

              {/* Mobile Content */}
              <div className="md:hidden flex flex-col w-full pl-10 sm:pl-12 group mt-[-4px]">
                <img src="/nitj-logo.jpeg" alt="NIT Jalandhar" className="h-8 sm:h-10 w-auto object-contain mb-3 rounded-sm transition-all duration-500 self-start hover:scale-105" loading="lazy" />
                <h3 className="text-lg sm:text-xl font-[family-name:var(--font-cormorant)] text-[#F9F6EE] mb-2 tracking-wide text-left">Born at NIT Jalandhar</h3>
                <p className="text-[10px] sm:text-xs text-[#E5E5E5]/70 font-sans font-extralight leading-relaxed text-left">
                  The engineering foundation. Our core architecture and sovereign protocol were conceptualized within the technical ecosystem of Dr. B.R. Ambedkar National Institute of Technology.
                </p>
              </div>
              
              <div className="hidden md:block w-[45%]" />
            </motion.div>

            {/* Milestone 2 (Right) */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex flex-col md:flex-row w-full items-start md:items-center justify-between md:pt-16"
            >
              <div className="hidden md:block w-[45%]" />
              
              {/* Node Dot */}
              <div className="absolute left-[20px] md:left-1/2 w-3 h-3 bg-[#0A0A0A] border-2 border-[#D4CAA3] rounded-full -translate-x-1/2 mt-2 md:mt-0 shadow-[0_0_10px_rgba(212,202,163,0.5)] z-20" />

              {/* Desktop & Mobile Right Content */}
              <div className="flex flex-col w-full md:w-[45%] pl-10 sm:pl-12 md:pl-8 text-left items-start group mt-[-4px] md:mt-0">
                <img src="/iit-ropar.png" alt="IIT Ropar TBIF" className="h-8 sm:h-10 w-auto object-contain mb-3 transition-all duration-500 hover:scale-105" loading="lazy" />
                <h3 className="text-lg sm:text-xl font-[family-name:var(--font-cormorant)] text-[#F9F6EE] mb-2 tracking-wide">Incubated at IIT Ropar TBIF</h3>
                <p className="text-[10px] sm:text-xs text-[#E5E5E5]/70 font-sans font-extralight leading-relaxed">
                  Evaluated and backed by an ecosystem managing a ₹1,600+ Cr startup portfolio. Supported by sovereign infra-labs and a vetted network of 180+ elite technical mentors.
                </p>
              </div>
            </motion.div>

            {/* Milestone 3 (Left) */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col md:flex-row w-full items-start md:items-center justify-between md:pt-16"
            >
              {/* Desktop Left Content */}
              <div className="hidden md:flex flex-col w-[45%] text-right items-end pr-8 group">
                <div className="mb-3 text-[#D4CAA3] opacity-70 group-hover:opacity-100 group-hover:scale-110 transition-all duration-500">
                  <Globe className="w-8 h-8" strokeWidth={1} />
                </div>
                <h3 className="text-lg sm:text-xl font-[family-name:var(--font-cormorant)] text-[#F9F6EE] mb-2 tracking-wide">Dubai & Hong Kong</h3>
                <p className="text-[10px] sm:text-xs text-[#E5E5E5]/70 font-sans font-extralight leading-relaxed">
                  Officially selected for the Expand North Star (GITEX) in Dubai, and invited to speak at WikiExpo Hong Kong, Asia's largest trade summit.
                </p>
              </div>

              {/* Node Dot */}
              <div className="absolute left-[20px] md:left-1/2 w-3 h-3 bg-[#0A0A0A] border-2 border-[#D4CAA3] rounded-full -translate-x-1/2 mt-2 md:mt-0 shadow-[0_0_10px_rgba(212,202,163,0.5)] z-20" />

              {/* Mobile Content */}
              <div className="md:hidden flex flex-col w-full pl-10 sm:pl-12 group mt-[-4px]">
                <div className="mb-3 text-[#D4CAA3] opacity-70 group-hover:opacity-100 group-hover:scale-110 transition-all duration-500 self-start">
                  <Globe className="w-7 sm:w-8 h-7 sm:h-8" strokeWidth={1} />
                </div>
                <h3 className="text-lg sm:text-xl font-[family-name:var(--font-cormorant)] text-[#F9F6EE] mb-2 tracking-wide text-left">Dubai & Hong Kong</h3>
                <p className="text-[10px] sm:text-xs text-[#E5E5E5]/70 font-sans font-extralight leading-relaxed text-left">
                  Officially selected for the Expand North Star (GITEX) in Dubai, and invited to speak at WikiExpo Hong Kong, Asia's largest trade summit.
                </p>
              </div>
              
              <div className="hidden md:block w-[45%]" />
            </motion.div>

            {/* Milestone 4 (Right) */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-col md:flex-row w-full items-start md:items-center justify-between md:pt-16"
            >
              <div className="hidden md:block w-[45%]" />
              
              {/* Node Dot */}
              <div className="absolute left-[20px] md:left-1/2 w-3 h-3 bg-[#0A0A0A] border-2 border-[#D4CAA3] rounded-full -translate-x-1/2 mt-2 md:mt-0 shadow-[0_0_10px_rgba(212,202,163,0.5)] z-20" />

              {/* Desktop & Mobile Right Content */}
              <div className="flex flex-col w-full md:w-[45%] pl-10 sm:pl-12 md:pl-8 text-left items-start group mt-[-4px] md:mt-0">
                <div className="mb-3 text-[#D4CAA3] opacity-70 group-hover:opacity-100 group-hover:scale-110 transition-all duration-500">
                  <Network className="w-7 sm:w-8 h-7 sm:h-8" strokeWidth={1} />
                </div>
                <h3 className="text-lg sm:text-xl font-[family-name:var(--font-cormorant)] text-[#F9F6EE] mb-2 tracking-wide">Claude Impact Lab & Agentic Summit</h3>
                <p className="text-[10px] sm:text-xs text-[#E5E5E5]/70 font-sans font-extralight leading-relaxed">
                  Selected for Anthropic Claude's first-ever India Impact Lab in Mumbai. Showcased at the highly exclusive Agentic Summit in Bangalore (Top 60 startups).
                </p>
              </div>
            </motion.div>

          </div>

          {/* Final Anchor Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="w-full max-w-2xl mx-auto mt-10 sm:mt-12 md:mt-16 bg-black/80 md:bg-white/[0.02] border border-white/10 md:backdrop-blur-md rounded-xl p-5 sm:p-6 md:p-8 text-center relative overflow-hidden group hover:border-[#D4CAA3]/40 transition-colors duration-500 z-10"
          >
            {/* Subtle glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[200%] h-full bg-gradient-to-r from-transparent via-[#D4CAA3]/5 to-transparent skew-x-12 -translate-x-full group-hover:translate-x-[200%] transition-transform duration-1000 ease-in-out pointer-events-none" aria-hidden="true" />
            
            <h3 className="text-lg sm:text-xl md:text-2xl font-[family-name:var(--font-cormorant)] text-[#D4CAA3] mb-2 sm:mb-3 tracking-wide [text-wrap:balance]">
              We Are Your Engineering Wing
            </h3>
            <p className="text-[10px] sm:text-xs md:text-sm text-[#E5E5E5]/80 font-sans font-light leading-relaxed [text-wrap:balance]">
              We are not just software vendors. We are your dedicated tech partners. Our core team is always on standby to ensure our Founding Members never lose a single deal.
            </p>
          </motion.div>

        </div>

      </div>
    </section>
  );
});

Slide08.displayName = "Slide08";

export default Slide08;

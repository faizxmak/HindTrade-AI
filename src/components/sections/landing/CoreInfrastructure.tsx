"use client";

import React from "react";
import { motion } from "framer-motion";
import { Headset, Network, ShieldCheck, Ship } from "lucide-react";

const steps = [
  {
    id: "01",
    icon: Headset,
    title: "Submit & Clarify Demand",
    body: (
      <>
        Upload your tech pack or specs. Agent Ekayan parses the data, and our <strong className="text-[#D4CAA3] font-medium tracking-wide">Technical Sourcing Team</strong> gets on a quick call to personally assist you, clarifying exact materials, MOQ, and target pricing.
      </>
    ),
  },
  {
    id: "02",
    icon: Network,
    title: "Get 3 Curated Factory Nodes",
    body: "Based on your clarified requirements, we present 3 verified Indian factories (Premium, Balanced, Fastest). You pick the node, we lock the exact landed price upfront.",
  },
  {
    id: "03",
    icon: ShieldCheck,
    title: "Escrow & Physical Audit",
    body: "Your funds are locked in a secure Milestone Escrow. We execute a strict 3rd-party Pre-Shipment Inspection (PSI) with photos & videos. The factory gets paid only when quality is proven.",
  },
  {
    id: "04",
    icon: Ship,
    title: "Flexible Global Logistics",
    body: "Zero HSN misclassifications. Choose Door-to-Door (DDP) for our fully managed global freight, or FOB to use your own forwarder. We handle origin customs and factory dispatch either way.",
  },
];

export function CoreInfrastructure() {
  return (
    <section id="process" className="min-h-[90svh] w-full flex flex-col justify-center items-center relative overflow-hidden bg-[#0A0A0A] py-16 md:py-32 border-t border-white/5">
      
      {/* Watermark */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(500px,80vw)] h-[min(500px,80vh)] md:w-[800px] md:h-[800px] opacity-[0.02] z-0 pointer-events-none flex items-center justify-center">
        <img
          src="/images/LOGO.png"
          alt="HindTrade Mark"
          className="w-full h-full object-contain invert brightness-[1.5] contrast-[1.2] sepia-[0.8] hue-rotate-[-10deg] saturate-[1.5]"
        />
      </div>

      <div className="flex flex-col items-center justify-center h-full max-w-[1400px] mx-auto px-4 sm:px-6 z-10 w-full">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center mb-12 md:mb-20 max-w-3xl mx-auto"
        >
          <span className="text-[10px] md:text-xs tracking-[0.25em] font-sans font-bold text-[#D4CAA3] uppercase mb-4 block">
            HOW IT WORKS
          </span>
          <h2
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif font-light text-[#F9F6EE] leading-[1.15] tracking-tight [text-wrap:balance] mb-6"
            style={{ textShadow: "0 0 30px rgba(249, 246, 238, 0.1)" }}
          >
            Factory floor to your global gate, in four steps.
          </h2>
          <p className="text-zinc-400 font-sans font-light text-sm md:text-base leading-relaxed [text-wrap:balance]">
            The world&apos;s first AI-orchestrated trading house. Our AI handles the heavy data lifting, while our dedicated sourcing experts personally guide your execution end-to-end.
          </p>
        </motion.div>

        {/* 4-Column Grid */}
        <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-5">
          {steps.map((item, index) => {
            const Icon = item.icon;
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
                className="group relative border border-white/[0.08] bg-[#111111] p-6 md:p-8 overflow-hidden transition-all duration-500 flex flex-col justify-start rounded-2xl hover:-translate-y-1 hover:border-[#D4CAA3]/40 hover:shadow-[0_8px_30px_rgb(212,202,163,0.08)]"
              >
                {/* Top gradient accent on hover */}
                <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#D4CAA3]/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10" />

                {/* Massive faded background number */}
                <span className="text-8xl md:text-9xl font-black text-white/[0.02] absolute -bottom-6 -right-4 pointer-events-none group-hover:text-white/[0.04] transition-colors duration-700 font-serif">
                  {item.id}
                </span>

                <div className="relative z-10 flex flex-col h-full">
                  <div className="w-12 h-12 rounded-xl bg-white/[0.03] border border-white/10 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:border-[#D4CAA3]/30 group-hover:bg-[#D4CAA3]/5 transition-all duration-500">
                    <Icon className="w-5 h-5 text-[#D4CAA3]" strokeWidth={1.5} />
                  </div>
                  
                  <h3 className="text-lg md:text-xl font-serif text-[#F9F6EE] mb-3 leading-snug">
                    {item.title}
                  </h3>
                  
                  <p className="text-xs sm:text-sm font-sans font-light text-zinc-400 leading-relaxed group-hover:text-zinc-300 transition-colors duration-500">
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

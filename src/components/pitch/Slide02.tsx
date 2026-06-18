"use client";

import React from "react";
import { motion } from "framer-motion";

const problems = [
  {
    id: "01",
    title: "THE MARKETPLACE TRAP",
    bullets: [
      <><span className="text-white font-medium">Mixed with thousands</span> of fake traders.</>,
      <>Zero <span className="text-white font-medium">global buyer trust</span>.</>,
      <><span className="text-[#D4CAA3]">High platform commissions</span> on every deal.</>,
    ],
  },
  {
    id: "02",
    title: "THE HSN LIABILITY",
    bullets: [
      <><span className="text-white font-medium">1 Wrong Code</span> = <span className="text-[#D4CAA3]">₹50,000+ Penalty</span>.</>,
      <>Shipments <span className="text-white font-medium">held indefinitely</span> at customs.</>,
      <>Buyer&apos;s <span className="text-white font-medium">Input Tax Credit (ITC)</span> blocked.</>,
    ],
  },
  {
    id: "03",
    title: "THE DISCOVERY GAP",
    bullets: [
      <>Buyers search by <span className="text-white font-medium">exact HSN and tech specs</span>.</>,
      <>Standard platforms return <span className="text-[#D4CAA3]">zero matches</span>.</>,
      <>Your real factory remains <span className="text-white font-medium">completely hidden</span>.</>,
    ],
  },
  {
    id: "04",
    title: "THE DEAD-CYCLE FRICTION",
    bullets: [
      <>Sales teams rely on <span className="text-white font-medium">dead PDFs</span> and <span className="text-white font-medium">WhatsApp</span>.</>,
      <>Manual data entry for <span className="text-[#D4CAA3]">Proforma, LCs, and Packing Lists</span>.</>,
      <>One human error <span className="text-white font-medium">ruins months</span> of work.</>,
    ],
  },
];

export const Slide02 = React.memo(() => {
  return (
    <section className="min-h-[100svh] w-full snap-start snap-always flex flex-col relative overflow-hidden bg-[#0A0A0A] px-4 sm:px-6 md:px-12 py-8 sm:py-10 md:py-6">

      {/* Main Content */}
      <div className="flex flex-col justify-center items-center flex-1 max-w-6xl mx-auto z-10 w-full">

        {/* Header Section */}
        <div className="text-center mb-6 sm:mb-8 md:mb-10">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5 }}
            className="text-[0.6rem] sm:text-xs tracking-[0.1em] sm:tracking-[0.15em] font-[family-name:var(--font-cormorant)] font-light text-[#D4CAA3] mb-3 sm:mb-4 uppercase block"
          >
            THE END OF UNVERIFIED LEADS
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-[family-name:var(--font-cormorant)] font-light text-[#F9F6EE] mb-2 sm:mb-3 leading-[1.15] tracking-[0.01em] sm:tracking-[0.02em] uppercase [text-wrap:balance]"
            style={{ textShadow: "0 0 30px rgba(249, 246, 238, 0.2)" }}
          >
            THE COST OF INVISIBILITY
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-xs sm:text-sm md:text-base text-[#E5E5E5] font-sans font-extralight max-w-xl mx-auto leading-relaxed [text-wrap:balance]"
          >
            Why Jalandhar&apos;s best manufacturers are losing global deals.
          </motion.p>
        </div>

        {/* 2x2 Problem Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4 md:gap-5 w-full mb-4 sm:mb-6 md:mb-8">
          {problems.map((problem, index) => (
            <motion.div
              key={problem.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{
                duration: 0.7,
                delay: 0.3 + index * 0.1,
                ease: "easeOut",
              }}
              className="relative border-[0.5px] border-white/[0.08] bg-black/80 md:bg-white/[0.02] md:backdrop-blur-sm p-4 sm:p-5 md:p-6 group hover:border-[#D4CAA3]/20 hover:bg-white/[0.04] transition-colors duration-500 overflow-hidden"
            >
              {/* Large background number */}
              <span className="absolute -right-2 -bottom-4 text-[60px] sm:text-[80px] md:text-[100px] font-[family-name:var(--font-cormorant)] font-light text-white/[0.03] leading-none select-none pointer-events-none" aria-hidden="true">
                {problem.id}
              </span>

              {/* Card Title */}
              <h3 className="text-sm sm:text-base md:text-lg font-[family-name:var(--font-cormorant)] font-light text-[#D4CAA3] tracking-[0.08em] sm:tracking-[0.1em] uppercase mb-3 sm:mb-4 relative z-[1]">
                {problem.title}
              </h3>

              {/* Bullet Points */}
              <ul className="space-y-2 sm:space-y-2.5 relative z-[1]">
                {problem.bullets.map((bullet, i) => (
                  <li key={i} className="flex items-start gap-2.5 sm:gap-3">
                    <span className="inline-block w-1 h-1 rounded-full bg-[#D4CAA3]/40 mt-[7px] shrink-0" />
                    <span className="text-[11px] sm:text-xs md:text-sm text-[#E5E5E5]/60 font-sans font-extralight leading-relaxed">
                      {bullet}
                    </span>
                  </li>
                ))}
              </ul>

              {/* Subtle corner accent */}
              <div className="absolute top-0 left-0 w-4 h-[0.5px] bg-[#D4CAA3]/20 group-hover:w-8 group-hover:bg-[#D4CAA3]/40 transition-all duration-500" />
              <div className="absolute top-0 left-0 h-4 w-[0.5px] bg-[#D4CAA3]/20 group-hover:h-8 group-hover:bg-[#D4CAA3]/40 transition-all duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
});

Slide02.displayName = "Slide02";

export default Slide02;

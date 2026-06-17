"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ArticleManifesto from "./ArticleManifesto";

export const Slide03 = React.memo(() => {
  const [isManifestoOpen, setIsManifestoOpen] = useState(false);

  return (
    <section className="h-screen w-full snap-start snap-always flex flex-col justify-center items-center relative overflow-hidden bg-[#0A0A0A]">
      {/* Top Navigation */}
      <div className="absolute top-8 left-20 right-20 flex justify-between items-center z-20 text-xs tracking-[0.15em] font-[family-name:var(--font-cormorant)] font-light uppercase">
        <div className="text-[#D4CAA3]">HINDTRADE AI</div>
        <div className="text-[#D4CAA3]">Slide 03 · The Wake Up Call</div>
      </div>

      {/* Watermark */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] md:w-[800px] md:h-[800px] opacity-[0.04] z-0 pointer-events-none flex items-center justify-center">
        <img
          src="/images/LOGO.png"
          alt="Konark Chakra"
          className="w-full h-full object-contain invert brightness-[1.5] contrast-[1.2] sepia-[0.8] hue-rotate-[-10deg] saturate-[1.5]"
        />
      </div>

      {/* Pulsating urgency glow */}
      <motion.div
        animate={{
          opacity: [0.03, 0.07, 0.03],
          scale: [1, 1.05, 1],
        }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] md:w-[700px] md:h-[700px] rounded-full pointer-events-none z-0"
        style={{
          background: "radial-gradient(circle, rgba(212, 202, 163, 0.15) 0%, rgba(120, 40, 40, 0.08) 40%, transparent 70%)",
        }}
      />

      {/* Center Content */}
      <div className="flex flex-col items-center justify-center h-full max-w-4xl mx-auto px-6 text-center z-10">

        {/* Kicker */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: false, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-xs font-sans tracking-[0.2em] uppercase mb-10"
          style={{
            color: "rgba(212, 202, 163, 0.7)",
            textShadow: "0 0 15px rgba(212, 202, 163, 0.2)",
          }}
        >
          ⚠ THE WAKE UP CALL
        </motion.p>

        {/* Main Warning Text */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, margin: "-100px" }}
          transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
          className="text-4xl md:text-5xl lg:text-6xl font-[family-name:var(--font-cormorant)] font-light text-[#F9F6EE]/80 leading-[1.25] tracking-[0.01em] mb-4 max-w-3xl"
          style={{ textShadow: "0 0 30px rgba(249, 246, 238, 0.1)" }}
        >
          China is already digital, classified, and automated.
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: false, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="text-lg md:text-xl font-sans font-extralight text-[#E5E5E5]/50 mb-3 max-w-2xl leading-relaxed"
        >
          Their exporters are found in seconds. Trusted instantly. Deals close faster.
        </motion.p>

        {/* Punchline */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 1.3 }}
          className="text-xl md:text-2xl font-sans font-light text-white mb-14 tracking-tight"
        >
          India is still faxing PDFs.
        </motion.p>

        {/* CTA Button */}
        <motion.button
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 1.6 }}
          onClick={() => setIsManifestoOpen(true)}
          className="group relative border-[0.5px] border-[#D4CAA3]/40 px-8 py-3.5 text-xs font-sans tracking-[0.2em] text-[#D4CAA3] uppercase bg-transparent hover:bg-[#D4CAA3]/[0.06] hover:border-[#D4CAA3]/60 transition-all duration-500 cursor-pointer"
          style={{
            boxShadow: "0 0 20px rgba(212, 202, 163, 0.08)",
          }}
        >
          <span className="relative z-10">
            Read the 2026 Export Reality Report &nbsp;→
          </span>
        </motion.button>
      </div>

      {/* ═══════════════ SLIDE-OVER MANIFESTO MODAL ═══════════════ */}
      <AnimatePresence>
        {isManifestoOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              onClick={() => setIsManifestoOpen(false)}
              className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md"
            />

            {/* Sliding Panel */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.5, ease: [0.32, 0.72, 0, 1] }}
              className="fixed top-0 right-0 bottom-0 z-50 w-full md:w-3/4 lg:w-1/2 h-full bg-[#0A0A0A] border-l border-white/[0.08] overflow-y-auto"
            >
              {/* Close Button */}
              <button
                onClick={() => setIsManifestoOpen(false)}
                className="sticky top-0 z-10 w-full flex justify-end p-5"
              >
                <span className="flex items-center justify-center w-9 h-9 border-[0.5px] border-white/10 bg-[#0A0A0A]/80 backdrop-blur-sm text-zinc-400 hover:text-white hover:border-white/20 transition-all duration-300 text-sm cursor-pointer">
                  ✕
                </span>
              </button>

              {/* Manifesto Content */}
              <ArticleManifesto />
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </section>
  );
});

Slide03.displayName = "Slide03";

export default Slide03;

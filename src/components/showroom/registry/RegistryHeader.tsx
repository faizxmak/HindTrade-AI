"use client";

import React from "react";
import { motion } from "framer-motion";
import { cinematicEnter } from "../animations/motionVariants";

export function RegistryHeader({ title, subtitle, contextLabel, onBack }: { title: string; subtitle: string; contextLabel: string; onBack?: () => void }) {
  return (
    <motion.div
      variants={cinematicEnter}
      initial="initial"
      animate="animate"
      exit="exit"
      className="mb-16"
    >
      {onBack && (
        <button onClick={onBack} className="flex items-center gap-2 font-mono text-[9px] tracking-[0.2em] text-zinc-500 hover:text-white uppercase mb-8 transition-colors">
          ← Back
        </button>
      )}
      
      <div className="flex items-center gap-3 mb-4">
        <div className="w-4 h-[1px] bg-white" />
        <span className="font-mono text-[10px] tracking-[0.25em] font-bold text-white uppercase">
          {contextLabel}
        </span>
      </div>
      <h1 className="font-serif text-5xl md:text-7xl text-white font-light leading-tight tracking-tight">
        {title}<br />
        <span className="text-white/40 italic">{subtitle}</span>
      </h1>
    </motion.div>
  );
}

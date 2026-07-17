"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { BentoCard } from "./BentoCard";

export function InventoryAgentPanel({ className = "", bgImage }: { className?: string, bgImage?: string }) {
  const [activeBlocks, setActiveBlocks] = useState(4);
  useEffect(() => {
    const timer = setInterval(() => setActiveBlocks(p => (p >= 9 ? 3 : p + 1)), 1500);
    return () => clearInterval(timer);
  }, []);

  return (
    <BentoCard className={className} bgImage={bgImage}>
      <div className="flex flex-col h-full justify-between p-6">
        <div className="font-mono text-[10px] tracking-widest text-zinc-400 uppercase">
          Inventory Agent
        </div>
        <div className="w-full mt-auto">
          <div className="flex flex-col gap-3">
            <span className="font-mono text-sm font-medium text-white uppercase tracking-widest">Running</span>
            <div className="w-[80%] h-[2px] bg-zinc-800 relative overflow-hidden">
              <motion.div
                className="absolute top-0 left-0 bottom-0 bg-[#D4CAA3]"
                animate={{ width: `${(activeBlocks / 9) * 100}%` }}
                transition={{ ease: "linear", duration: 0.5 }}
              />
            </div>
          </div>
        </div>
      </div>
    </BentoCard>
  );
}

export function AIClassificationPanel({ className = "", bgImage }: { className?: string, bgImage?: string }) {
  const [score, setScore] = useState(92);
  useEffect(() => {
    const timer = setInterval(() => setScore(p => (p >= 99 ? 96.8 : p + (Math.random() > 0.5 ? 1 : 0))), 1500);
    return () => clearInterval(timer);
  }, []);

  return (
    <BentoCard className={className} bgImage={bgImage}>
      <div className="flex flex-col h-full justify-between p-6">
        <div className="font-mono text-[10px] tracking-widest text-zinc-500 uppercase">
          AI Classification
        </div>
        <div className="w-full mt-auto">
          <div className="flex flex-col gap-3">
            <span className="font-mono text-3xl font-light text-white tracking-tight">{score.toFixed(1)}%</span>
            <div className="w-full h-0.5 bg-white/10 relative overflow-hidden">
              <motion.div
                className="absolute top-0 left-0 bottom-0 bg-[#D4CAA3]"
                animate={{ width: `${score}%` }}
                transition={{ ease: "linear", duration: 0.5 }}
              />
            </div>
          </div>
        </div>
      </div>
    </BentoCard>
  );
}

export function TradeIntelligencePanel({ className = "", bgImage }: { className?: string, bgImage?: string }) {
  return (
    <BentoCard className={className} bgImage={bgImage}>
      <div className="flex flex-col h-full justify-between p-6">
        <div className="font-mono text-[10px] tracking-widest text-zinc-500 uppercase">
          Trade Intelligence
        </div>
        <div className="w-full mt-auto">
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono text-zinc-400 uppercase tracking-widest">
              &gt; STATUS: COMPLETED
            </span>
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.8)]" />
          </div>
        </div>
      </div>
    </BentoCard>
  );
}

export function CompliancePanel({ className = "", bgImage }: { className?: string, bgImage?: string }) {
  return (
    <BentoCard className={className} bgImage={bgImage}>
      <div className="flex flex-col h-full justify-between p-6">
        <div className="font-mono text-[10px] tracking-widest text-zinc-400 uppercase">
          Compliance
        </div>
        <div className="w-full mt-auto">
          <div className="flex items-center gap-3">
            <div className="w-1.5 h-1.5 rounded-full bg-[#D4CAA3] animate-pulse" />
            <span className="font-mono text-sm uppercase tracking-widest font-medium text-white">
              Verified
            </span>
          </div>
        </div>
      </div>
    </BentoCard>
  );
}

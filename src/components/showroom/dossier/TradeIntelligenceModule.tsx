"use client";
import React from "react";
import { motion } from "framer-motion";
import { ModuleHeader } from "./IndustrialIdentityModule";
import type { TradeAsset } from "@/types/trade-asset";

interface Props { asset: TradeAsset; }

const containerVariants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 15 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as any } },
};

export function TradeIntelligenceModule({ asset }: Props) {
  const { tradeIntelligence: ti } = asset;

  return (
    <section id="module-03" className="py-16 border-b border-white/[0.05] relative" style={{ contentVisibility: 'auto', containIntrinsicSize: '800px' }}>
      <ModuleHeader number="03" label="Sovereign Trade Intelligence" />

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-100px" }}
        className="mt-10 grid grid-cols-1 md:grid-cols-4 gap-6 relative z-10"
      >
        {/* Row 1: Primary Intelligence & Risk Radar */}
        
        {/* Compliance Anchor (Span 2 cols) */}
        <motion.div variants={cardVariants} className="md:col-span-2 border border-white/[0.08] shadow-[0_0_15px_rgba(255,255,255,0.03)] backdrop-blur-md bg-zinc-950/50 rounded-xl p-6 flex flex-col justify-between will-change-transform">
          <div>
            <div className="font-sans text-[10px] uppercase tracking-widest text-zinc-500 mb-4">
              Compliance Anchor // ITC-HS Classification
            </div>
            <div className="flex items-end justify-between border-b border-white/[0.05] pb-4 mb-4">
              <div>
                <div className="font-mono text-3xl text-zinc-100 tracking-tight">{ti.hsnCode}</div>
                <div className="font-sans text-xs text-zinc-400 mt-1">{ti.chapter}</div>
              </div>
              <div className="text-right">
                <div className="font-sans text-[10px] uppercase tracking-widest text-zinc-500 mb-1">
                  Agent Ekayan Confidence
                </div>
                <div className="font-mono text-2xl text-emerald-400">99.9%</div>
              </div>
            </div>
          </div>
          
          <div className="relative">
            <div className="flex justify-between items-center mb-2">
              <span className="font-sans text-[9px] uppercase tracking-widest text-zinc-600">Verification Progress</span>
              <span className="font-mono text-[9px] text-emerald-500/80 uppercase">Active Telemetry</span>
            </div>
            <div className="h-1.5 bg-zinc-900 rounded-full overflow-hidden border border-white/5">
              <motion.div
                initial={{ width: "0%" }}
                whileInView={{ width: "99.9%" }}
                transition={{ duration: 1.5, ease: "easeOut" as any, delay: 0.2 }}
                className="h-full bg-gradient-to-r from-emerald-900/50 via-emerald-500 to-emerald-400 shadow-[0_0_10px_rgba(16,185,129,0.5)]"
              />
            </div>
          </div>
        </motion.div>

        {/* Trade Risk Profile (Span 2 cols) */}
        <motion.div variants={cardVariants} className="md:col-span-2 border border-white/[0.08] shadow-[0_0_15px_rgba(255,255,255,0.03)] backdrop-blur-md bg-zinc-950/50 rounded-xl p-6 flex flex-col justify-between overflow-hidden relative will-change-transform">
          <div className="font-sans text-[10px] uppercase tracking-widest text-zinc-500 mb-2 relative z-10">
            Trade Risk Profile
          </div>
          
          <div className="flex items-center justify-between mt-2">
            <div className="space-y-4">
              <div className="flex flex-col gap-1">
                <span className="font-sans text-[10px] uppercase tracking-widest text-emerald-400/80">Compliance Risk</span>
                <span className="font-mono text-sm text-zinc-100">Minimal / Tier 1</span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-sans text-[10px] uppercase tracking-widest text-emerald-400/80">Logistics Risk</span>
                <span className="font-mono text-sm text-zinc-100">Low / Stable Routes</span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-sans text-[10px] uppercase tracking-widest text-zinc-400/80">Geopolitics Risk</span>
                <span className="font-mono text-sm text-zinc-300">Moderate Watch</span>
              </div>
            </div>

            {/* Animated SVG Risk Radar */}
            <div className="relative w-32 h-32 flex items-center justify-center">
              <motion.svg 
                viewBox="0 0 100 100" 
                className="w-full h-full opacity-80"
                animate={{ rotate: 360 }}
                transition={{ duration: 40, repeat: Infinity, ease: "linear" as any }}
              >
                {/* Radar Web */}
                <polygon points="50,5 95,27 95,73 50,95 5,73 5,27" fill="none" stroke="#3f3f46" strokeWidth="0.5" />
                <polygon points="50,20 80,37 80,63 50,80 20,63 20,37" fill="none" stroke="#3f3f46" strokeWidth="0.5" />
                <polygon points="50,35 65,44 65,56 50,65 35,56 35,44" fill="none" stroke="#3f3f46" strokeWidth="0.5" />
                <line x1="50" y1="50" x2="50" y2="5" stroke="#3f3f46" strokeWidth="0.5" />
                <line x1="50" y1="50" x2="95" y2="27" stroke="#3f3f46" strokeWidth="0.5" />
                <line x1="50" y1="50" x2="95" y2="73" stroke="#3f3f46" strokeWidth="0.5" />
                <line x1="50" y1="50" x2="50" y2="95" stroke="#3f3f46" strokeWidth="0.5" />
                <line x1="50" y1="50" x2="5" y2="73" stroke="#3f3f46" strokeWidth="0.5" />
                <line x1="50" y1="50" x2="5" y2="27" stroke="#3f3f46" strokeWidth="0.5" />
                
                {/* Data Polygon */}
                <motion.polygon 
                  points="50,20 70,30 80,63 50,85 20,60 30,35" 
                  fill="rgba(16,185,129,0.15)" 
                  stroke="#10b981" 
                  strokeWidth="1.5"
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 1, delay: 0.5 }}
                />
              </motion.svg>
              {/* Center Dot */}
              <div className="absolute w-1 h-1 bg-emerald-400 rounded-full shadow-[0_0_8px_#10b981]" />
            </div>
          </div>
        </motion.div>

        {/* Row 2: Live Intelligence Features */}

        {/* Export Value Pulse */}
        <motion.div variants={cardVariants} className="md:col-span-1 border border-white/[0.08] shadow-[0_0_15px_rgba(255,255,255,0.03)] backdrop-blur-md bg-zinc-950/50 rounded-xl p-6 flex flex-col justify-between will-change-transform">
          <div className="font-sans text-[10px] uppercase tracking-widest text-zinc-500 mb-4">
            Live Export Pulse
          </div>
          <div className="flex flex-col gap-1">
            <div className="font-mono text-2xl text-zinc-100 tracking-tight">
              ${(ti.exportValueUsd / 1000).toFixed(0)}K <span className="text-zinc-500 text-lg">USD</span>
            </div>
            <div className="font-mono text-xs text-emerald-400 flex items-center gap-1.5 mt-1">
              <motion.span
                animate={{ y: [0, -3, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" as any }}
              >
                ↑
              </motion.span>
              +12% YoY Demand
            </div>
          </div>
        </motion.div>

        {/* Global Market Heatmap */}
        <motion.div variants={cardVariants} className="md:col-span-1 border border-white/[0.08] shadow-[0_0_15px_rgba(255,255,255,0.03)] backdrop-blur-md bg-zinc-950/50 rounded-xl p-6 flex flex-col justify-between will-change-transform overflow-hidden relative">
          <div className="font-sans text-[10px] uppercase tracking-widest text-zinc-500 mb-4 z-10 relative">
            Market Heatmap
          </div>
          
          <div className="space-y-3 z-10 relative">
            <div className="flex items-center gap-3">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 shadow-[0_0_5px_#10b981] animate-pulse" />
              <span className="font-mono text-[11px] text-zinc-200">EU (Germany)</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 shadow-[0_0_5px_#10b981] animate-pulse" style={{ animationDelay: "300ms" }} />
              <span className="font-mono text-[11px] text-zinc-200">North America (USA)</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 shadow-[0_0_5px_#10b981] animate-pulse" style={{ animationDelay: "600ms" }} />
              <span className="font-mono text-[11px] text-zinc-200">Middle East (UAE)</span>
            </div>
          </div>
          
          {/* Subtle Glow Map Background */}
          <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-emerald-500/10 blur-[40px] pointer-events-none rounded-full" />
        </motion.div>

        {/* GRI Rules Applied (Scrolling Badges) */}
        <motion.div variants={cardVariants} className="md:col-span-2 border border-white/[0.08] shadow-[0_0_15px_rgba(255,255,255,0.03)] backdrop-blur-md bg-zinc-950/50 rounded-xl p-6 flex flex-col justify-between overflow-hidden relative will-change-transform">
          <div className="font-sans text-[10px] uppercase tracking-widest text-zinc-500 mb-4">
            Compliance & GRI Rules
          </div>
          
          <div className="flex items-center gap-3 overflow-hidden relative w-full h-10 mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)">
            <motion.div 
              className="flex items-center gap-4 whitespace-nowrap min-w-max"
              animate={{ x: ["0%", "-50%"] }}
              transition={{ duration: 15, repeat: Infinity, ease: "linear" as any }}
            >
              {/* Double the list to create a seamless loop */}
              {[ "REACH", "RoHS", "BSCI", "SMETA", "ISO 9001", "GRI Rule 1", "REACH", "RoHS", "BSCI", "SMETA", "ISO 9001", "GRI Rule 1" ].map((badge, idx) => (
                <div key={idx} className="font-mono text-[11px] px-3 py-1.5 border border-white/10 rounded text-zinc-300 bg-white/[0.02]">
                  [ {badge} ]
                </div>
              ))}
            </motion.div>
          </div>
        </motion.div>

      </motion.div>

      {/* Data Immutable Timestamp */}
      <div className="mt-8 flex items-center gap-3 font-mono text-[9px] tracking-widest text-zinc-500 uppercase">
        <motion.div 
          animate={{ opacity: [1, 0.4, 1] }} 
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" as any }}
          className="w-1.5 h-1.5 bg-emerald-500 rounded-full shadow-[0_0_5px_#10b981]" 
        />
        LIVE TELEMETRY // DATA TIMESTAMP: 2026-06-30
      </div>
    </section>
  );
}

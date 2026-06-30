"use client";
import React from "react";
import { motion } from "framer-motion";
import { ModuleHeader } from "./IndustrialIdentityModule";
import type { TradeAsset } from "@/types/trade-asset";

interface Props { asset: TradeAsset; }

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 15 },
  show: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as any } 
  },
};

export function EngineeringSpecsModule({ asset }: Props) {
  return (
    <section id="module-02" className="py-16 border-b border-white/[0.05]" style={{ contentVisibility: 'auto', containIntrinsicSize: '800px' }}>
      <ModuleHeader number="02" label="Engineering Specifications" />

      <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* Left: CAD Blueprint & Material Anchor */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          {/* CAD Blueprint Widget */}
          <div className="relative h-[300px] bg-black border border-white/5 rounded-xl flex items-center justify-center overflow-hidden">
            {/* Background Grid */}
            <div
              className="absolute inset-0 opacity-10"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(0deg, transparent, transparent 19px, rgba(255,255,255,0.1) 19px, rgba(255,255,255,0.1) 20px), repeating-linear-gradient(90deg, transparent, transparent 19px, rgba(255,255,255,0.1) 19px, rgba(255,255,255,0.1) 20px)",
              }}
            />
            
            {/* Animated Sphere SVG */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 60, ease: "linear" as any }}
              className="relative z-10 w-48 h-48 flex items-center justify-center will-change-transform"
            >
              <svg 
                viewBox="0 0 200 200" 
                className="w-full h-full will-change-[filter]"
                style={{ filter: "drop-shadow(0 0 8px rgba(16, 185, 129, 0.4))" }}
              >
                <motion.circle
                  cx="100" cy="100" r="90"
                  fill="none" stroke="#10b981" strokeWidth="1" strokeDasharray="600"
                  initial={{ strokeDashoffset: 600, opacity: 0.5 }}
                  whileInView={{ strokeDashoffset: 0 }}
                  animate={{ opacity: [0.5, 0.9, 0.5] }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ 
                    strokeDashoffset: { duration: 3, ease: "easeInOut" as any },
                    opacity: { repeat: Infinity, duration: 2, ease: "easeInOut" as any }
                  }}
                />
                <motion.ellipse
                  cx="100" cy="100" rx="90" ry="30"
                  fill="none" stroke="#10b981" strokeWidth="0.5" strokeDasharray="400"
                  initial={{ strokeDashoffset: 400, opacity: 0.5 }}
                  whileInView={{ strokeDashoffset: 0 }}
                  animate={{ opacity: [0.5, 0.9, 0.5] }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ 
                    strokeDashoffset: { duration: 3, ease: "easeInOut" as any, delay: 0.2 },
                    opacity: { repeat: Infinity, duration: 2.2, ease: "easeInOut" as any }
                  }}
                />
                <motion.ellipse
                  cx="100" cy="100" rx="30" ry="90"
                  fill="none" stroke="#10b981" strokeWidth="0.5" strokeDasharray="400"
                  initial={{ strokeDashoffset: 400, opacity: 0.5 }}
                  whileInView={{ strokeDashoffset: 0 }}
                  animate={{ opacity: [0.5, 0.9, 0.5] }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ 
                    strokeDashoffset: { duration: 3, ease: "easeInOut" as any, delay: 0.4 },
                    opacity: { repeat: Infinity, duration: 2.4, ease: "easeInOut" as any }
                  }}
                />
                <motion.path
                  d="M30 50 Q100 120 170 50"
                  fill="none" stroke="#10b981" strokeWidth="0.5" strokeDasharray="300"
                  initial={{ strokeDashoffset: 300, opacity: 0.5 }}
                  whileInView={{ strokeDashoffset: 0 }}
                  animate={{ opacity: [0.5, 0.9, 0.5] }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ 
                    strokeDashoffset: { duration: 3, ease: "easeInOut" as any, delay: 0.6 },
                    opacity: { repeat: Infinity, duration: 2.6, ease: "easeInOut" as any }
                  }}
                />
                <motion.path
                  d="M30 150 Q100 80 170 150"
                  fill="none" stroke="#10b981" strokeWidth="0.5" strokeDasharray="300"
                  initial={{ strokeDashoffset: 300, opacity: 0.5 }}
                  whileInView={{ strokeDashoffset: 0 }}
                  animate={{ opacity: [0.5, 0.9, 0.5] }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ 
                    strokeDashoffset: { duration: 3, ease: "easeInOut" as any, delay: 0.8 },
                    opacity: { repeat: Infinity, duration: 2.8, ease: "easeInOut" as any }
                  }}
                />
              </svg>
            </motion.div>

            {/* Scanning Laser Line */}
            <motion.div
              animate={{ top: ["0%", "100%", "0%"] }}
              transition={{ repeat: Infinity, duration: 4, ease: "linear" as any }}
              className="absolute left-0 w-full h-[2px] bg-emerald-500/20 shadow-[0_0_15px_rgba(16,185,129,0.3)] z-20 pointer-events-none"
            />

            {/* Data Labels */}
            <div className="absolute top-4 left-4 font-mono text-[9px] tracking-widest text-emerald-400/80 uppercase">
              CAD_MODEL_01
            </div>
            <div className="absolute top-[20%] right-[10%] flex items-center gap-2">
              <div className="w-8 h-[1px] bg-emerald-500/50" />
              <span className="font-mono text-[9px] tracking-widest text-zinc-400">Ø 22cm</span>
            </div>
            <div className="absolute bottom-[30%] left-[5%] flex items-center gap-2">
              <span className="font-mono text-[9px] tracking-widest text-zinc-400">32 Panels</span>
              <div className="w-8 h-[1px] bg-emerald-500/50" />
            </div>
            <div className="absolute bottom-4 right-4 font-mono text-[9px] tracking-widest text-zinc-500 uppercase">
              Circumference: 68.5-69.5 cm
            </div>
          </div>

          {/* Material Swatch Card */}
          <div className="p-5 rounded-xl border border-white/[0.08] shadow-[0_0_15px_rgba(255,255,255,0.03)] backdrop-blur-md bg-zinc-950/50 flex flex-col gap-2">
            <span className="font-mono text-[10px] tracking-widest text-zinc-400 uppercase">
              Primary Material Anchor
            </span>
            <span className="font-sans text-sm font-medium text-white tracking-wide">
              Nanya Pearl White 1.00 mm Dimple Emboss PU
            </span>
          </div>
        </div>

        {/* Right: The Precision Data Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {/* Card 1: Physical Tolerances */}
          <motion.div variants={cardVariants} className="border border-white/[0.08] shadow-[0_0_15px_rgba(255,255,255,0.03)] backdrop-blur-md bg-zinc-950/50 rounded-xl p-6 flex flex-col gap-2 will-change-transform">
            <h3 className="font-serif text-lg text-zinc-200 tracking-wide mb-3">
              Physical Tolerances
            </h3>
            <div className="flex justify-between items-start gap-4 py-2 border-b border-white/[0.02] last:border-0">
              <span className="font-sans text-[10px] uppercase tracking-widest text-zinc-500 shrink-0 mt-0.5">Weight</span>
              <span className="font-sans text-sm font-medium text-zinc-100 text-right break-words max-w-[60%]">420g - 445g</span>
            </div>
            <div className="flex justify-between items-start gap-4 py-2 border-b border-white/[0.02] last:border-0">
              <span className="font-sans text-[10px] uppercase tracking-widest text-zinc-500 shrink-0 mt-0.5">Circumference</span>
              <span className="font-sans text-sm font-medium text-zinc-100 text-right break-words max-w-[60%]">68.5 - 69.5 cm</span>
            </div>
            <div className="flex justify-between items-start gap-4 py-2 border-b border-white/[0.02] last:border-0">
              <span className="font-sans text-[10px] uppercase tracking-widest text-zinc-500 shrink-0 mt-0.5">Panel Const.</span>
              <span className="font-sans text-sm font-medium text-zinc-100 text-right break-words max-w-[60%]">32 Panel Thermo Bonded</span>
            </div>
            <div className="flex justify-between items-start gap-4 py-2 border-b border-white/[0.02] last:border-0">
              <span className="font-sans text-[10px] uppercase tracking-widest text-zinc-500 shrink-0 mt-0.5">Standard</span>
              <span className="font-sans text-sm font-medium text-zinc-100 text-right break-words max-w-[60%]">FIFA Quality PRO Level</span>
            </div>
          </motion.div>

          {/* Card 2: Internal Architecture */}
          <motion.div variants={cardVariants} className="border border-white/[0.08] shadow-[0_0_15px_rgba(255,255,255,0.03)] backdrop-blur-md bg-zinc-950/50 rounded-xl p-6 flex flex-col gap-2 will-change-transform">
            <h3 className="font-serif text-lg text-zinc-200 tracking-wide mb-3">
              Internal Architecture
            </h3>
            <div className="flex justify-between items-start gap-4 py-2 border-b border-white/[0.02] last:border-0">
              <span className="font-sans text-[10px] uppercase tracking-widest text-zinc-500 shrink-0 mt-0.5">Cover Material</span>
              <span className="font-sans text-sm font-medium text-zinc-100 text-right break-words max-w-[60%]">Nanya Pearl White 1.00 mm Dimple Emboss PU</span>
            </div>
            <div className="flex justify-between items-start gap-4 py-2 border-b border-white/[0.02] last:border-0">
              <span className="font-sans text-[10px] uppercase tracking-widest text-zinc-500 shrink-0 mt-0.5">Backing</span>
              <span className="font-sans text-sm font-medium text-zinc-100 text-right break-words max-w-[60%]">High rebound FOAM 4.00 mm</span>
            </div>
            <div className="flex justify-between items-start gap-4 py-2 border-b border-white/[0.02] last:border-0">
              <span className="font-sans text-[10px] uppercase tracking-widest text-zinc-500 shrink-0 mt-0.5">Bladder</span>
              <span className="font-sans text-sm font-medium text-zinc-100 text-right break-words max-w-[60%]">Thread Wounded Rubber</span>
            </div>
            <div className="flex justify-between items-start gap-4 py-2 border-b border-white/[0.02] last:border-0">
              <span className="font-sans text-[10px] uppercase tracking-widest text-zinc-500 shrink-0 mt-0.5">Bonding Tech</span>
              <span className="font-sans text-sm font-medium text-zinc-100 text-right break-words max-w-[60%]">Seamless Thermo Bonded</span>
            </div>
          </motion.div>

          {/* Card 3: Export Packaging Telemetry */}
          <motion.div variants={cardVariants} className="md:col-span-2 border border-white/[0.08] shadow-[0_0_15px_rgba(255,255,255,0.03)] backdrop-blur-md bg-zinc-950/50 rounded-xl p-6 flex flex-col gap-2 will-change-transform">
            <h3 className="font-serif text-lg text-zinc-200 tracking-wide mb-3">
              Export Packaging Telemetry
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-0">
              <div className="flex justify-between items-start gap-4 py-2 border-b border-white/[0.02] last:border-0 md:border-b-0">
                <span className="font-sans text-[10px] uppercase tracking-widest text-zinc-500 shrink-0 mt-0.5">Packaging</span>
                <span className="font-sans text-sm font-medium text-zinc-100 text-right break-words max-w-[60%]">Deflated in Polybag</span>
              </div>
              <div className="flex justify-between items-start gap-4 py-2 border-b border-white/[0.02] last:border-0">
                <span className="font-sans text-[10px] uppercase tracking-widest text-zinc-500 shrink-0 mt-0.5">Carton Size</span>
                <span className="font-sans text-sm font-medium text-zinc-100 text-right break-words max-w-[60%]">60 x 40 x 40 cm (Est.)</span>
              </div>
              <div className="flex justify-between items-start gap-4 py-2 border-b border-white/[0.02] last:border-0 md:border-b-0">
                <span className="font-sans text-[10px] uppercase tracking-widest text-zinc-500 shrink-0 mt-0.5">Master Carton</span>
                <span className="font-sans text-sm font-medium text-zinc-100 text-right break-words max-w-[60%]">50 Units</span>
              </div>
              <div className="flex justify-between items-start gap-4 py-2 border-b border-white/[0.02] last:border-0">
                <span className="font-sans text-[10px] uppercase tracking-widest text-zinc-500 shrink-0 mt-0.5">Gross Wgt.</span>
                <span className="font-sans text-sm font-medium text-zinc-100 text-right break-words max-w-[60%]">~23 kg</span>
              </div>
            </div>
          </motion.div>
          
        </motion.div>
      </div>
    </section>
  );
}

export function VerifiedBadge() {
  return (
    <div className="mt-8 flex items-center gap-2 font-sans text-[10px] tracking-[0.1em] text-zinc-500 uppercase">
      <div className="w-3 h-3 border border-white/20 flex items-center justify-center">
        <div className="w-1.5 h-1.5 bg-white/40" />
      </div>
      Verified by HindTrade AI · Data immutable
    </div>
  );
}

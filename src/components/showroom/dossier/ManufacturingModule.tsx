"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Palette, 
  Ruler, 
  Hexagon, 
  Package, 
  Zap,
  CheckCircle2,
  Activity,
  Shield
} from "lucide-react";
import { ModuleHeader } from "./IndustrialIdentityModule";
import { VerifiedBadge } from "./EngineeringSpecsModule";
import type { TradeAsset } from "@/types/trade-asset";

interface Props { asset: TradeAsset; }

const BUYER_MODES = {
  OEM: {
    title: "Original Equipment Manufacturer",
    desc: "Manufacture to your exact specifications & drawings. Complete IP protection.",
  },
  ODM: {
    title: "Original Design Manufacturer",
    desc: "Design adaptation with Himrock R&D co-development. Faster time-to-market.",
  },
  PrivateLabel: {
    title: "White-Label Production",
    desc: "Full re-branding, labelling, and packaging customization of our proven base models.",
  }
};

const CUSTOMIZATION_ICONS = {
  Color: { icon: Palette, tooltip: "Pantone Matched" },
  Size: { icon: Ruler, tooltip: "Global Size Standards" },
  Logo: { icon: Hexagon, tooltip: "Vector Heat Transfer" },
  Packaging: { icon: Package, tooltip: "Custom Retail Box" },
};

export function ManufacturingModule({ asset }: Props) {
  const { manufacturing: mfg } = asset;
  const [activeMode, setActiveMode] = useState<string>(mfg.capabilities[0]);

  return (
    <section id="module-04" className="py-16 border-b border-white/[0.05]" style={{ contentVisibility: 'auto', containIntrinsicSize: '800px' }}>
      <ModuleHeader number="04" label="Industrial Production Dashboard" />

      <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* Left: Production Metrics (The Pulse) */}
        <div className="lg:col-span-6 flex flex-col gap-6">
          
          {/* Capacity Pulse */}
          <div className="border border-white/[0.08] shadow-[0_0_15px_rgba(255,255,255,0.03)] bg-zinc-950/50 p-6 rounded-xl flex flex-col gap-6 shadow-[0_0_15px_rgba(255,255,255,0.02)]">
            <div className="font-sans text-[10px] tracking-[0.1em] text-zinc-500 uppercase flex items-center gap-2">
              <Activity className="w-4 h-4 text-emerald-400" />
              Live Capacity Pulse
            </div>
            
            <div className="grid grid-cols-1 gap-6">
              {/* Monthly */}
              <div>
                <div className="flex justify-between items-end mb-2">
                  <span className="font-sans text-[10px] text-zinc-400 uppercase tracking-widest">Monthly Output</span>
                  <div className="font-mono text-xl text-zinc-100">
                    {(mfg.monthlyCapacityUnits / 1000).toFixed(0)}K <span className="text-zinc-500 text-xs">UNITS</span>
                  </div>
                </div>
                <div className="h-1.5 bg-zinc-900 rounded-full overflow-hidden border border-white/5">
                  <motion.div
                    initial={{ width: "0%" }}
                    whileInView={{ width: "85%" }}
                    transition={{ duration: 1.5, ease: "easeOut" as any }}
                    className="h-full bg-emerald-500 shadow-[0_0_10px_#10b981]"
                  />
                </div>
              </div>

              {/* Annual */}
              <div>
                <div className="flex justify-between items-end mb-2">
                  <span className="font-sans text-[10px] text-zinc-400 uppercase tracking-widest">Annual Scale</span>
                  <div className="font-mono text-xl text-zinc-100">
                    {(mfg.annualCapacityUnits / 1000).toFixed(0)}K <span className="text-zinc-500 text-xs">UNITS</span>
                  </div>
                </div>
                <div className="h-1.5 bg-zinc-900 rounded-full overflow-hidden border border-white/5">
                  <motion.div
                    initial={{ width: "0%" }}
                    whileInView={{ width: "92%" }}
                    transition={{ duration: 1.5, ease: "easeOut" as any, delay: 0.2 }}
                    className="h-full bg-emerald-400 shadow-[0_0_10px_#34d399]"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Dynamic SLA & Telemetry */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Live Lead Time Predictor */}
            <div className="border border-white/[0.08] shadow-[0_0_15px_rgba(255,255,255,0.03)] bg-zinc-950/50 p-6 rounded-xl flex flex-col gap-2 relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/[0.02] to-transparent" />
              <div className="font-sans text-[10px] tracking-[0.1em] text-zinc-500 uppercase mb-2">
                Live Lead Time Predictor
              </div>
              <div className="font-mono text-4xl text-white font-light tracking-tight">
                {mfg.leadTimeDays.standard + 2} <span className="text-sm text-zinc-500 uppercase">Days</span>
              </div>
              <div className="flex items-center gap-1.5 mt-2">
                <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
                <span className="font-mono text-[9px] text-emerald-400 uppercase tracking-widest">
                  Current Queue SLA
                </span>
              </div>
            </div>

            {/* Factory Node Telemetry */}
            <div className="border border-white/[0.08] shadow-[0_0_15px_rgba(255,255,255,0.03)] bg-zinc-950/50 p-6 rounded-xl flex flex-col justify-between h-full relative overflow-hidden group transition-colors ">
              
              {/* Subtle Map / Grid Anchor */}
              <div
                className="absolute inset-0 opacity-[0.03] pointer-events-none"
                style={{
                  backgroundImage: "radial-gradient(circle at 100% 100%, rgba(255,255,255,1) 0%, transparent 60%), linear-gradient(90deg, transparent 24px, rgba(255,255,255,1) 25px, transparent 26px)",
                  backgroundSize: "100% 100%, 50px 50px"
                }}
              />

              <div className="relative z-10 flex flex-col gap-3">
                <div className="flex justify-between items-start">
                  <div className="font-sans text-[10px] tracking-[0.1em] text-zinc-500 uppercase">
                    Factory Node
                  </div>
                  {/* Status Pill */}
                  <div className="flex items-center gap-1.5 px-2 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20">
                    <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full shadow-[0_0_5px_#10b981] animate-pulse" />
                    <span className="font-mono text-[9px] text-emerald-400 uppercase tracking-widest font-bold">
                      Operational
                    </span>
                  </div>
                </div>

                <div className="font-serif text-lg text-zinc-100 leading-tight">
                  {mfg?.factoryNode?.toUpperCase() || 'PRIMARY PRODUCTION NODE'}
                </div>
              </div>

              {/* Industrial Telemetry Metrics */}
              <div className="relative z-10 grid grid-cols-3 gap-2 mt-6 pt-4 border-t border-white/[0.05]">
                
                <div className="flex flex-col gap-1">
                  <span className="font-sans text-[8px] text-zinc-500 uppercase tracking-widest flex items-center gap-1 whitespace-nowrap">
                    <Activity className="w-2.5 h-2.5 text-zinc-400 shrink-0" /> Efficiency
                  </span>
                  <span className="font-sans text-[11px] font-semibold text-zinc-200 whitespace-nowrap">{asset.manufacturerCapability?.qualityYield || '98.2%'}</span>
                </div>

                <div className="flex flex-col gap-1">
                  <span className="font-sans text-[8px] text-zinc-500 uppercase tracking-widest flex items-center gap-1 whitespace-nowrap">
                    <Zap className="w-2.5 h-2.5 text-zinc-400 shrink-0" /> Shift
                  </span>
                  <span className="font-sans text-[11px] font-semibold text-zinc-200 whitespace-nowrap">24/7 Active</span>
                </div>

                <div className="flex flex-col gap-1">
                  <span className="font-sans text-[8px] text-zinc-500 uppercase tracking-widest flex items-center gap-1 whitespace-nowrap">
                    <Shield className="w-2.5 h-2.5 text-zinc-400 shrink-0" /> Safety
                  </span>
                  <span className="font-sans text-[11px] font-semibold text-zinc-200 uppercase whitespace-nowrap">ISO-Cert</span>
                </div>

              </div>
            </div>
          </div>
          
        </div>

        {/* Right: Manufacturing Modes & Customization */}
        <div className="lg:col-span-6 flex flex-col gap-6">
          
          {/* Interactive Mode Selector */}
          <div className="border border-white/[0.08] shadow-[0_0_15px_rgba(255,255,255,0.03)] bg-zinc-950/50 p-6 rounded-xl flex flex-col gap-6 min-h-[220px]">
            <div className="font-sans text-[10px] tracking-[0.1em] text-zinc-500 uppercase">
              Buyer Modes Supported
            </div>
            
            <div className="flex gap-3 flex-wrap">
              {mfg.capabilities.map((cap, i) => (
                <motion.button
                  key={cap}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  viewport={{ once: true }}
                  onClick={() => setActiveMode(cap)}
                  className={`px-5 py-2.5 border font-mono text-xs font-medium uppercase tracking-widest rounded-lg transition-all ${
                    activeMode === cap
                      ? "bg-white/[0.05] border-emerald-500/50 text-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.1)]"
                      : "border-white/10 text-zinc-400 hover:border-white/30 hover:text-zinc-200"
                  }`}
                >
                  {cap === "PrivateLabel" ? "Private Label" : cap}
                </motion.button>
              ))}
            </div>

            <div className="relative mt-2 flex-grow">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeMode}
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  transition={{ duration: 0.3 }}
                  className="flex flex-col gap-2 border-l-2 border-emerald-500/50 pl-4"
                >
                  <span className="font-serif text-lg text-zinc-200">
                    {BUYER_MODES[activeMode as keyof typeof BUYER_MODES]?.title}
                  </span>
                  <span className="font-sans text-sm text-zinc-400 leading-relaxed">
                    {BUYER_MODES[activeMode as keyof typeof BUYER_MODES]?.desc}
                  </span>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Customization Checklist UX */}
          <div className="border border-white/[0.08] shadow-[0_0_15px_rgba(255,255,255,0.03)] bg-zinc-950/50 p-6 rounded-xl">
            <div className="font-sans text-[10px] tracking-[0.1em] text-zinc-500 uppercase mb-5">
              Manufacturing Checklist
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              {mfg.customizationOptions.map((opt, i) => {
                const iconData = CUSTOMIZATION_ICONS[opt as keyof typeof CUSTOMIZATION_ICONS];
                const Icon = iconData?.icon || CheckCircle2;
                
                return (
                  <motion.div
                    key={opt}
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * 0.1 }}
                    viewport={{ once: true }}
                    className="group relative flex items-center gap-3 p-4 border border-white/[0.03] bg-white/[0.01] rounded-xl hover:border-white/10 hover:bg-white/[0.03] transition-all cursor-default"
                  >
                    <div className="w-8 h-8 rounded bg-zinc-900 border border-white/5 flex items-center justify-center shrink-0 group-hover:border-emerald-500/30 group-hover:text-emerald-400 transition-colors">
                      <Icon className="w-4 h-4 text-zinc-500 group-hover:text-emerald-400" />
                    </div>
                    <div className="flex flex-col">
                      <span className="font-sans text-sm text-zinc-300 font-medium group-hover:text-white transition-colors">
                        {opt}
                      </span>
                      <span className="font-mono text-[9px] text-zinc-600 uppercase tracking-widest group-hover:text-emerald-500/70 transition-colors">
                        {iconData?.tooltip || "Available"}
                      </span>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

        </div>
      </div>

      <VerifiedBadge />
    </section>
  );
}

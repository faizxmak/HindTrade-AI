"use client";
import React from "react";
import { motion } from "framer-motion";
import { Shield, Factory, CheckCircle2, History, Award } from "lucide-react";
import { ModuleHeader } from "./IndustrialIdentityModule";
import { VerifiedBadge } from "./EngineeringSpecsModule";
import type { TradeAsset } from "@/types/trade-asset";

interface Props { asset: TradeAsset; }

export function ManufacturerCapabilityModule({ asset }: Props) {
  const { manufacturerCapability: mc } = asset;

  return (
    <section id="module-09" className="py-16 border-b border-white/[0.05] relative" style={{ contentVisibility: 'auto', containIntrinsicSize: '800px' }}>
      <ModuleHeader number="09" label="Manufacturer Capability Profile" />

      <div className="mt-10 flex flex-col">
        
        {/* Top: Aggregated Cluster Metrics */}
        <div>
          <div className="font-mono text-[10px] uppercase tracking-widest text-zinc-500 mb-4">
            Aggregated Cluster Metrics
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: "Operation", value: mc.yearsInOperation, suffix: "Yrs" },
              { label: "Machines", value: mc.machineCount, suffix: "+" },
              { label: "Workforce", value: mc.workerCount, suffix: "+" },
              { label: "Facility", value: (mc.factoryAreaSqft / 1000).toFixed(0) + "K", suffix: "sq.ft" },
            ].map(({ label, value, suffix }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                viewport={{ once: true }}
                className="border border-white/[0.08] shadow-[0_0_15px_rgba(255,255,255,0.03)] bg-zinc-950/80 backdrop-blur-sm p-5 rounded-md"
              >
                <div className="font-sans text-[10px] text-zinc-500 uppercase tracking-widest mb-3">{label}</div>
                <div className="font-serif text-3xl text-zinc-100 font-light leading-none tracking-tight">
                  {value}
                  <span className="font-sans text-xs text-zinc-600 ml-1 font-normal tracking-normal">{suffix}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom: The 3-Node Execution Matrix */}
        <div className="mt-12">
          <div className="font-mono text-[10px] uppercase tracking-widest text-zinc-500 mb-4">
            Active Execution Nodes
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* Card 1: NODE-ALPHA */}
            <div className="bg-white/[0.02] border border-white/10 rounded-xl p-6 hover:border-white/20 transition-all relative overflow-hidden group cursor-default">
              <div className="absolute inset-0 bg-white/[0.02] opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{ backgroundImage: 'radial-gradient(circle at center, rgba(255,255,255,0.05) 0%, transparent 70%)' }} />
              <div className="relative z-10">
                <div className="flex items-center gap-2 mb-6">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="font-mono text-[10px] tracking-widest text-zinc-400 uppercase">NODE-ALPHA</span>
                </div>
                <h3 className="font-serif text-xl text-white mb-2">Premium Craft Node</h3>
                <p className="font-sans text-sm text-zinc-400">Optimized for Highest Tolerances & Boutique Finish.</p>
                
                <div className="bg-black/40 border border-white/5 rounded-lg p-4 mt-6 flex flex-col gap-3">
                  <div className="flex justify-between items-center border-b border-white/[0.02] pb-2">
                    <span className="font-sans text-[10px] uppercase tracking-widest text-zinc-500">Lead Time</span>
                    <span className="font-sans text-sm font-medium text-white">6-8 Weeks</span>
                  </div>
                  <div className="flex justify-between items-center border-b border-white/[0.02] pb-2">
                    <span className="font-sans text-[10px] uppercase tracking-widest text-zinc-500">MOQ</span>
                    <span className="font-sans text-sm font-medium text-white">50 Units</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="font-sans text-[10px] uppercase tracking-widest text-zinc-500">Price Matrix</span>
                    <span className="font-sans text-sm font-medium text-emerald-400">Premium FOB</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Card 2: NODE-BETA */}
            <div className="bg-white/[0.02] border border-white/10 rounded-xl p-6 hover:border-white/20 transition-all relative overflow-hidden group cursor-default">
              <div className="absolute inset-0 bg-white/[0.02] opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{ backgroundImage: 'radial-gradient(circle at center, rgba(255,255,255,0.05) 0%, transparent 70%)' }} />
              <div className="relative z-10">
                <div className="flex items-center gap-2 mb-6">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="font-mono text-[10px] tracking-widest text-zinc-400 uppercase">NODE-BETA</span>
                </div>
                <h3 className="font-serif text-xl text-white mb-2">Rapid Deployment Node</h3>
                <p className="font-sans text-sm text-zinc-400">Optimized for Fastest Lead Times & Automated Assembly.</p>
                
                <div className="bg-black/40 border border-white/5 rounded-lg p-4 mt-6 flex flex-col gap-3">
                  <div className="flex justify-between items-center border-b border-white/[0.02] pb-2">
                    <span className="font-sans text-[10px] uppercase tracking-widest text-zinc-500">Lead Time</span>
                    <span className="font-sans text-sm font-medium text-white">2-3 Weeks</span>
                  </div>
                  <div className="flex justify-between items-center border-b border-white/[0.02] pb-2">
                    <span className="font-sans text-[10px] uppercase tracking-widest text-zinc-500">MOQ</span>
                    <span className="font-sans text-sm font-medium text-white">250 Units</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="font-sans text-[10px] uppercase tracking-widest text-zinc-500">Price Matrix</span>
                    <span className="font-sans text-sm font-medium text-[#D4CAA3]">Standard FOB</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Card 3: NODE-GAMMA */}
            <div className="bg-white/[0.02] border border-white/10 rounded-xl p-6 hover:border-white/20 transition-all relative overflow-hidden group cursor-default">
              <div className="absolute inset-0 bg-white/[0.02] opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{ backgroundImage: 'radial-gradient(circle at center, rgba(255,255,255,0.05) 0%, transparent 70%)' }} />
              <div className="relative z-10">
                <div className="flex items-center gap-2 mb-6">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="font-mono text-[10px] tracking-widest text-zinc-400 uppercase">NODE-GAMMA</span>
                </div>
                <h3 className="font-serif text-xl text-white mb-2">High-Volume Scale Node</h3>
                <p className="font-sans text-sm text-zinc-400">Optimized for Maximum Cost-Efficiency & Massive Scale.</p>
                
                <div className="bg-black/40 border border-white/5 rounded-lg p-4 mt-6 flex flex-col gap-3">
                  <div className="flex justify-between items-center border-b border-white/[0.02] pb-2">
                    <span className="font-sans text-[10px] uppercase tracking-widest text-zinc-500">Lead Time</span>
                    <span className="font-sans text-sm font-medium text-white">5-6 Weeks</span>
                  </div>
                  <div className="flex justify-between items-center border-b border-white/[0.02] pb-2">
                    <span className="font-sans text-[10px] uppercase tracking-widest text-zinc-500">MOQ</span>
                    <span className="font-sans text-sm font-medium text-white">1,000+ Units</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="font-sans text-[10px] uppercase tracking-widest text-zinc-500">Price Matrix</span>
                    <span className="font-sans text-sm font-medium text-white">Lowest FOB</span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>

      <VerifiedBadge />
    </section>
  );
}

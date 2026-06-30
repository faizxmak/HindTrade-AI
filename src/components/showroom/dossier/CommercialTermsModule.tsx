"use client";
import React from "react";
import { motion } from "framer-motion";
import { ShieldCheck, Info } from "lucide-react";
import { ModuleHeader } from "./IndustrialIdentityModule";
import { VerifiedBadge } from "./EngineeringSpecsModule";
import { ActionButton } from "../ActionButton";
import type { TradeAsset } from "@/types/trade-asset";

interface Props { asset: TradeAsset; }

const timelineVariants = {
  hidden: { width: "0%" },
  show: { width: "100%", transition: { duration: 1.5, ease: "easeOut" as any } },
};

const nodeVariants = {
  hidden: { opacity: 0, scale: 0.5 },
  show: { opacity: 1, scale: 1, transition: { duration: 0.4, ease: "backOut" as any } },
};

export function CommercialTermsModule({ asset }: Props) {
  const { commercial: com } = asset;

  // Ensure format is always two decimal places for prices if they are numbers
  const formatPrice = (val: number | string) => {
    if (typeof val === "number") return val.toFixed(2);
    return val;
  };

  return (
    <section id="module-06" className="py-16 border-b border-white/[0.05] relative" style={{ contentVisibility: 'auto', containIntrinsicSize: '800px' }}>
      <ModuleHeader number="06" label="Commercial & Sovereign Escrow" />

      <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left column: Milestones & Escrow */}
        <div className="lg:col-span-7 flex flex-col gap-6 h-full">
          
          {/* Milestone Payment Dashboard */}
          <div className="flex-1 bg-zinc-950/50 border border-white/[0.08] shadow-[0_0_15px_rgba(255,255,255,0.03)] rounded-xl p-6 sm:p-8 overflow-hidden  transition-colors group">
            <div className="font-sans text-[10px] tracking-[0.1em] text-zinc-500 uppercase mb-12">
              Milestone Payment Schedule
            </div>

            <div className="relative">
              {/* The Timeline Track (Zinc 800) */}
              <div className="absolute top-2.5 left-2 right-2 h-px bg-zinc-800" />
              
              {/* The Animated Timeline Progress (Emerald Flow) */}
              <motion.div 
                variants={timelineVariants}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: "-100px" }}
                className="absolute top-2.5 left-2 h-px"
                style={{ background: "linear-gradient(to right, #10b981, #fff)" }}
              />

              <div className="relative flex justify-between">
                
                {/* Step 1: Deposit (Active) */}
                <motion.div 
                  initial="hidden" whileInView="show" viewport={{ once: true }}
                  transition={{ delay: 0.2 }} variants={nodeVariants}
                  className="flex flex-col items-start gap-4 w-1/3 pr-4 will-change-transform"
                >
                  <div className="w-5 h-5 rounded-full bg-zinc-950 border border-emerald-500 flex items-center justify-center z-10 shadow-[0_0_15px_rgba(16,185,129,0.3)] relative">
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                    {/* Breathing Ring */}
                    <div className="absolute inset-0 rounded-full border border-emerald-500 animate-[ping_2s_cubic-bezier(0,0,0.2,1)_infinite]" />
                  </div>
                  <div>
                    <div className="font-sans text-sm font-semibold text-zinc-100 mb-1">30% Deposit</div>
                    <div className="font-sans text-xs text-zinc-400">Commitment & Material Sourcing</div>
                  </div>
                </motion.div>

                {/* Step 2: Quality Gate */}
                <motion.div 
                  initial="hidden" whileInView="show" viewport={{ once: true }}
                  transition={{ delay: 0.8 }} variants={nodeVariants}
                  className="flex flex-col items-center gap-4 w-1/3 px-2 text-center will-change-transform"
                >
                  <div className="w-5 h-5 rounded-full bg-zinc-950 border border-zinc-200 flex items-center justify-center z-10">
                    <div className="w-1.5 h-1.5 rounded-full bg-zinc-200" />
                  </div>
                  <div>
                    <div className="font-sans text-sm font-semibold text-zinc-100 mb-1">40% Quality Gate</div>
                    <div className="font-sans text-xs text-zinc-400">Pre-Shipment Inspection (PSI) Release</div>
                  </div>
                </motion.div>

                {/* Step 3: Final Release */}
                <motion.div 
                  initial="hidden" whileInView="show" viewport={{ once: true }}
                  transition={{ delay: 1.4 }} variants={nodeVariants}
                  className="flex flex-col items-end gap-4 w-1/3 pl-4 text-right will-change-transform"
                >
                  <div className="w-5 h-5 rounded-full bg-zinc-950 border border-zinc-200 flex items-center justify-center z-10">
                    <div className="w-1.5 h-1.5 rounded-full bg-zinc-200" />
                  </div>
                  <div>
                    <div className="font-sans text-sm font-semibold text-zinc-100 mb-1">30% Final Release</div>
                    <div className="font-sans text-xs text-zinc-400">Against Bill of Lading (B/L)</div>
                  </div>
                </motion.div>

              </div>
            </div>
          </div>

          {/* Escrow Trust Component */}
          <div className="bg-zinc-950/50 border border-white/[0.08] shadow-[0_0_15px_rgba(255,255,255,0.03)] rounded-xl p-6 flex gap-4 items-start shrink-0  transition-colors">
            <div className="w-10 h-10 rounded bg-white/[0.02] border border-white/[0.05] flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5 text-zinc-400" />
            </div>
            <div>
              <div className="font-sans text-[10px] tracking-[0.1em] text-zinc-500 uppercase mb-1">
                Commercial Security Model
              </div>
              <div className="font-sans text-sm font-semibold text-zinc-100 mb-1">
                HindTrade Escrow Protection
              </div>
              <div className="font-sans text-xs text-zinc-400 leading-relaxed">
                All payments held in neutral Escrow. Funds are released only upon predefined milestones (Inspection/Shipping).
              </div>
            </div>
          </div>

        </div>

        {/* Right column: Data Precision & Terms */}
        <div className="lg:col-span-5 flex flex-col gap-6 h-full">
          
          {/* Price & MOQ */}
          <div className="grid grid-cols-2 gap-4 shrink-0">
            <div className="bg-zinc-950/50 border border-white/[0.08] shadow-[0_0_15px_rgba(255,255,255,0.03)] rounded-xl p-6 flex flex-col justify-between min-h-[120px]  transition-colors">
              <div className="font-sans text-[10px] tracking-[0.1em] text-zinc-500 uppercase mb-4">Minimum Order</div>
              <div>
                <div className="flex items-end gap-1.5 mb-1">
                  <span className="font-mono text-3xl text-zinc-100 leading-none tracking-tight">{com.moq.toLocaleString()}</span>
                  <span className="font-sans text-[10px] text-zinc-500 uppercase tracking-widest pb-0.5">{com.moqUnit}</span>
                </div>
              </div>
            </div>

            <div className="bg-zinc-950/50 border border-white/[0.08] shadow-[0_0_15px_rgba(255,255,255,0.03)] rounded-xl p-6 flex flex-col justify-between min-h-[120px]  transition-colors">
              <div className="font-sans text-[10px] tracking-[0.1em] text-zinc-500 uppercase mb-4">Price Indication</div>
              <div className="flex flex-col gap-0.5">
                <span className="font-mono text-lg text-zinc-100 whitespace-nowrap tracking-tight">
                  {com.priceIndication.currency} ${formatPrice(com.priceIndication.range[0])} - ${formatPrice(com.priceIndication.range[1])}
                </span>
                <span className="font-sans text-[9px] text-zinc-500 uppercase tracking-widest">
                  Per {com.priceIndication.unit}
                </span>
              </div>
            </div>
          </div>

          {/* Sample Policy */}
          <div className="bg-zinc-950/50 border border-white/[0.08] shadow-[0_0_15px_rgba(255,255,255,0.03)] rounded-xl p-6 flex items-center justify-between shrink-0  transition-colors">
            <div>
              <div className="font-sans text-[10px] tracking-[0.1em] text-zinc-500 uppercase mb-1">
                Sample Policy
              </div>
              <div className="font-mono text-xl text-zinc-100 tracking-tight">
                USD ${formatPrice(com.samplePolicy.cost || 50)} <span className="text-sm text-zinc-500 font-sans tracking-normal">/ Unit</span>
              </div>
            </div>
            <ActionButton 
              label="Order Sample"
              actionMessage="I would like to order a sample of this product. How do we proceed?"
              className="px-5 py-2.5 bg-white text-black font-sans text-xs font-bold uppercase tracking-widest rounded hover:bg-zinc-200 transition-colors shadow-sm"
            />
          </div>

          {/* Orchestrated Incoterms Selector */}
          <div className="flex-1 bg-zinc-950/50 border border-white/[0.08] shadow-[0_0_15px_rgba(255,255,255,0.03)] rounded-xl p-6  transition-colors group relative cursor-help">
            <div className="font-sans text-[10px] tracking-[0.1em] text-zinc-500 uppercase mb-4">
              Supported Incoterms
            </div>
            
            <div className="flex flex-col gap-2 relative z-10">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 font-mono text-xs px-3 py-1.5 border border-emerald-500/20 bg-emerald-500/5 text-emerald-400 uppercase tracking-widest rounded transition-colors group-hover:border-emerald-500/50 group-hover:bg-emerald-500/10">
                  FOB <span className="font-sans text-[10px] text-emerald-500/80">(HindTrade Orchestrated)</span>
                </div>
                <Info className="w-4 h-4 text-zinc-500 group-hover:text-emerald-400 transition-colors" />
              </div>
            </div>

            {/* Orchestrated Tooltip */}
            <div className="absolute top-[80%] left-6 right-6 opacity-0 group-hover:opacity-100 group-hover:translate-y-2 pointer-events-none transition-all z-20 will-change-transform">
              <div className="bg-zinc-900 border border-emerald-500/30 shadow-[0_10px_30px_rgba(16,185,129,0.15)] rounded-lg p-4">
                <div className="font-sans text-[10px] text-emerald-400 uppercase tracking-widest mb-1 font-bold">
                  AI Fulfillment Logic
                </div>
                <div className="font-sans text-xs text-zinc-300 leading-relaxed">
                  HindTrade AI optimizes your FOB terms by sourcing pre-verified freight partners and insurance providers upon order confirmation.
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

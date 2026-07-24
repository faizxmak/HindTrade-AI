"use client";
import React from "react";
import { motion } from "framer-motion";
import { Info } from "lucide-react";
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
  const family = asset.productFamily?.toLowerCase() || "";
  const name = asset.name?.toLowerCase() || "";
  const slug = asset.slug?.toLowerCase() || "";
  
  const eng = (asset as any).material_specs?.engineering || asset.engineering || {};
  


  return (
    <section id="module-02" className="py-16 border-b border-white/[0.05]" style={{ contentVisibility: 'auto', containIntrinsicSize: '800px' }}>
      <ModuleHeader number="02" label="Engineering Specifications" />

      <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* Left: Material Anchor */}
        <div className="lg:col-span-3 flex flex-col gap-6">
          {/* Material Swatch Card */}
          <div className="p-5 rounded-xl border border-white/[0.08] shadow-[0_0_15px_rgba(255,255,255,0.03)] backdrop-blur-md bg-zinc-950/50 flex flex-col gap-2">
            <span className="font-mono text-[10px] tracking-widest text-zinc-400 uppercase">
              Primary Material Anchor
            </span>
            <span className="font-sans text-sm font-medium text-white tracking-wide">
              {eng?.primaryMaterial || 'N/A'}
            </span>
          </div>
        </div>

        {/* Right: The Precision Data Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="lg:col-span-9 grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {/* Card 1: Physical Tolerances */}
          <motion.div variants={cardVariants} className="border border-white/[0.08] shadow-[0_0_15px_rgba(255,255,255,0.03)] backdrop-blur-md bg-zinc-950/50 rounded-xl p-6 flex flex-col gap-2 will-change-transform">
            <h3 className="font-serif text-lg text-zinc-200 tracking-wide mb-3">
              Physical Tolerances
            </h3>
            <div className="flex justify-between items-start gap-4 py-2 border-b border-white/[0.02] last:border-0">
              <span className="font-sans text-[10px] uppercase tracking-widest text-zinc-500 shrink-0 mt-0.5">Weight</span>
              <span className="font-sans text-sm font-medium text-zinc-100 text-right break-words max-w-[60%]">{eng?.weight ? `${eng.weight.value} ${eng.weight.unit}` : 'N/A'}</span>
            </div>
            <div className="flex justify-between items-start gap-4 py-2 border-b border-white/[0.02] last:border-0">
              <span className="font-sans text-[10px] uppercase tracking-widest text-zinc-500 shrink-0 mt-0.5">Dimensions</span>
              <span className="font-sans text-sm font-medium text-zinc-100 text-right break-words max-w-[60%]">{eng?.dimensions ? `${eng.dimensions.l}x${eng.dimensions.w}x${eng.dimensions.h} ${eng.dimensions.unit}` : 'N/A'}</span>
            </div>
            <div className="flex justify-between items-start gap-4 py-2 border-b border-white/[0.02] last:border-0">
              <span className="font-sans text-[10px] uppercase tracking-widest text-zinc-500 shrink-0 mt-0.5">Process</span>
              <span className="font-sans text-sm font-medium text-zinc-100 text-right break-words max-w-[60%]">{eng?.manufacturingProcess?.join(', ') || 'N/A'}</span>
            </div>
            <div className="flex justify-between items-start gap-4 py-2 border-b border-white/[0.02] last:border-0">
              <span className="font-sans text-[10px] uppercase tracking-widest text-zinc-500 shrink-0 mt-0.5">Standard</span>
              <span className="font-sans text-sm font-medium text-zinc-100 text-right break-words max-w-[60%]">{eng?.tolerance || 'N/A'}</span>
            </div>
          </motion.div>

          {/* Card 2: Internal Architecture */}
          <motion.div variants={cardVariants} className="border border-white/[0.08] shadow-[0_0_15px_rgba(255,255,255,0.03)] backdrop-blur-md bg-zinc-950/50 rounded-xl p-6 flex flex-col gap-2 will-change-transform">
            <h3 className="font-serif text-lg text-zinc-200 tracking-wide mb-3">
              Internal Architecture
            </h3>
            {eng?.secondaryMaterials && eng.secondaryMaterials.length > 0 ? (
              eng.secondaryMaterials.map((mat: string, idx: number) => (
                <div key={idx} className="flex justify-between items-start gap-4 py-2 border-b border-white/[0.02] last:border-0">
                  <span className="font-sans text-[10px] uppercase tracking-widest text-zinc-500 shrink-0 mt-0.5">Component {idx + 1}</span>
                  <span className="font-sans text-sm font-medium text-zinc-100 text-right break-words max-w-[60%]">{mat}</span>
                </div>
              ))
            ) : (
              <div className="text-sm text-zinc-500 py-2">No additional architecture data</div>
            )}
          </motion.div>

          {/* Card 3: Export Packaging Telemetry */}
          <motion.div variants={cardVariants} className="md:col-span-2 border border-white/[0.08] shadow-[0_0_15px_rgba(255,255,255,0.03)] backdrop-blur-md bg-zinc-950/50 rounded-xl p-6 flex flex-col gap-2 will-change-transform">
            <h3 className="font-serif text-lg text-zinc-200 tracking-wide mb-3">
              Export Packaging Telemetry
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-0">
              <div className="flex justify-between items-start gap-4 py-2 border-b border-white/[0.02] last:border-0 md:border-b-0">
                <span className="font-sans text-[10px] uppercase tracking-widest text-zinc-500 shrink-0 mt-0.5">Packaging</span>
                <span className="font-sans text-sm font-medium text-zinc-100 text-right break-words max-w-[60%]">{eng?.packagingType || 'N/A'}</span>
              </div>
              <div className="flex justify-between items-start gap-4 py-2 border-b border-white/[0.02] last:border-0">
                <span className="font-sans text-[10px] uppercase tracking-widest text-zinc-500 shrink-0 mt-0.5">Carton Size</span>
                <span className="font-sans text-sm font-medium text-zinc-100 text-right break-words max-w-[60%]">Standard Est.</span>
              </div>
              <div className="flex justify-between items-start gap-4 py-2 border-b border-white/[0.02] last:border-0 md:border-b-0">
                <span className="font-sans text-[10px] uppercase tracking-widest text-zinc-500 shrink-0 mt-0.5">Master Carton</span>
                <span className="font-sans text-sm font-medium text-zinc-100 text-right break-words max-w-[60%]">{eng?.unitsPerCarton || 0} Units</span>
              </div>
              <div className="flex justify-between items-start gap-4 py-2 border-b border-white/[0.02] last:border-0">
                <span className="font-sans text-[10px] uppercase tracking-widest text-zinc-500 shrink-0 mt-0.5">Gross Wgt.</span>
                <span className="font-sans text-sm font-medium text-zinc-100 text-right break-words max-w-[60%]">~{eng?.cartonWeight || 0} kg</span>
              </div>
            </div>
          </motion.div>
          
          {/* Customization Disclaimer */}
          <div className="md:col-span-2 mt-8 p-4 bg-white/[0.02] border border-white/5 rounded-lg flex items-start gap-3">
            <Info className="text-zinc-500 w-4 h-4 mt-0.5 shrink-0" />
            <p className="text-xs text-zinc-500 leading-relaxed">
              Note: Engineering specifications, tolerances, and materials displayed represent the benchmark institutional grade. Final specifications, including raw materials and packaging, can be customized based on your selected execution node (Premium, Velocity, or Scale).
            </p>
          </div>
          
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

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

const BallCAD = () => (
  <svg viewBox="0 0 200 200" className="w-full h-full will-change-[filter]" style={{ filter: "drop-shadow(0 0 8px rgba(16, 185, 129, 0.4))" }}>
    <motion.circle cx="100" cy="100" r="90" fill="none" stroke="#10b981" strokeWidth="1" strokeDasharray="600" initial={{ strokeDashoffset: 600, opacity: 0.5 }} whileInView={{ strokeDashoffset: 0 }} animate={{ opacity: [0.5, 0.9, 0.5] }} viewport={{ once: true, margin: "-100px" }} transition={{ strokeDashoffset: { duration: 3, ease: "easeInOut" as any }, opacity: { repeat: Infinity, duration: 2, ease: "easeInOut" as any } }} />
    <motion.ellipse cx="100" cy="100" rx="90" ry="30" fill="none" stroke="#10b981" strokeWidth="0.5" strokeDasharray="400" initial={{ strokeDashoffset: 400, opacity: 0.5 }} whileInView={{ strokeDashoffset: 0 }} animate={{ opacity: [0.5, 0.9, 0.5] }} viewport={{ once: true, margin: "-100px" }} transition={{ strokeDashoffset: { duration: 3, ease: "easeInOut" as any, delay: 0.2 }, opacity: { repeat: Infinity, duration: 2.2, ease: "easeInOut" as any } }} />
    <motion.ellipse cx="100" cy="100" rx="30" ry="90" fill="none" stroke="#10b981" strokeWidth="0.5" strokeDasharray="400" initial={{ strokeDashoffset: 400, opacity: 0.5 }} whileInView={{ strokeDashoffset: 0 }} animate={{ opacity: [0.5, 0.9, 0.5] }} viewport={{ once: true, margin: "-100px" }} transition={{ strokeDashoffset: { duration: 3, ease: "easeInOut" as any, delay: 0.4 }, opacity: { repeat: Infinity, duration: 2.4, ease: "easeInOut" as any } }} />
    <motion.path d="M30 50 Q100 120 170 50" fill="none" stroke="#10b981" strokeWidth="0.5" strokeDasharray="300" initial={{ strokeDashoffset: 300, opacity: 0.5 }} whileInView={{ strokeDashoffset: 0 }} animate={{ opacity: [0.5, 0.9, 0.5] }} viewport={{ once: true, margin: "-100px" }} transition={{ strokeDashoffset: { duration: 3, ease: "easeInOut" as any, delay: 0.6 }, opacity: { repeat: Infinity, duration: 2.6, ease: "easeInOut" as any } }} />
    <motion.path d="M30 150 Q100 80 170 150" fill="none" stroke="#10b981" strokeWidth="0.5" strokeDasharray="300" initial={{ strokeDashoffset: 300, opacity: 0.5 }} whileInView={{ strokeDashoffset: 0 }} animate={{ opacity: [0.5, 0.9, 0.5] }} viewport={{ once: true, margin: "-100px" }} transition={{ strokeDashoffset: { duration: 3, ease: "easeInOut" as any, delay: 0.8 }, opacity: { repeat: Infinity, duration: 2.8, ease: "easeInOut" as any } }} />
  </svg>
);

const BatCAD = () => (
  <svg viewBox="0 0 200 200" className="w-full h-full will-change-[filter]" style={{ filter: "drop-shadow(0 0 8px rgba(16, 185, 129, 0.4))" }}>
    <motion.rect x="92" y="10" width="16" height="50" rx="3" fill="none" stroke="#10b981" strokeWidth="1" strokeDasharray="200" initial={{ strokeDashoffset: 200, opacity: 0.5 }} whileInView={{ strokeDashoffset: 0 }} animate={{ opacity: [0.5, 0.9, 0.5] }} viewport={{ once: true, margin: "-100px" }} transition={{ strokeDashoffset: { duration: 2 }, opacity: { repeat: Infinity, duration: 2 } }} />
    <motion.line x1="92" y1="25" x2="108" y2="25" fill="none" stroke="#10b981" strokeWidth="0.5" strokeDasharray="20" initial={{ strokeDashoffset: 20, opacity: 0.5 }} whileInView={{ strokeDashoffset: 0 }} animate={{ opacity: [0.5, 0.9, 0.5] }} viewport={{ once: true }} transition={{ strokeDashoffset: { duration: 1, delay: 0.2 }, opacity: { repeat: Infinity, duration: 2.1 } }} />
    <motion.line x1="92" y1="40" x2="108" y2="40" fill="none" stroke="#10b981" strokeWidth="0.5" strokeDasharray="20" initial={{ strokeDashoffset: 20, opacity: 0.5 }} whileInView={{ strokeDashoffset: 0 }} animate={{ opacity: [0.5, 0.9, 0.5] }} viewport={{ once: true }} transition={{ strokeDashoffset: { duration: 1, delay: 0.3 }, opacity: { repeat: Infinity, duration: 2.2 } }} />
    <motion.path d="M92 60 L80 80 L75 160 Q100 185 125 160 L120 80 L108 60 Z" fill="none" stroke="#10b981" strokeWidth="1" strokeDasharray="600" initial={{ strokeDashoffset: 600, opacity: 0.5 }} whileInView={{ strokeDashoffset: 0 }} animate={{ opacity: [0.5, 0.9, 0.5] }} viewport={{ once: true }} transition={{ strokeDashoffset: { duration: 3, delay: 0.5 }, opacity: { repeat: Infinity, duration: 2.5 } }} />
    <motion.path d="M85 70 L100 100 L115 70" fill="none" stroke="#10b981" strokeWidth="0.5" strokeDasharray="100" initial={{ strokeDashoffset: 100, opacity: 0.5 }} whileInView={{ strokeDashoffset: 0 }} animate={{ opacity: [0.5, 0.9, 0.5] }} viewport={{ once: true }} transition={{ strokeDashoffset: { duration: 2, delay: 0.8 }, opacity: { repeat: Infinity, duration: 2.8 } }} />
    <motion.line x1="85" y1="100" x2="85" y2="165" fill="none" stroke="#10b981" strokeWidth="0.3" strokeDasharray="100" initial={{ strokeDashoffset: 100, opacity: 0.5 }} whileInView={{ strokeDashoffset: 0 }} animate={{ opacity: [0.5, 0.9, 0.5] }} viewport={{ once: true }} transition={{ strokeDashoffset: { duration: 2, delay: 1 }, opacity: { repeat: Infinity, duration: 2.3 } }} />
    <motion.line x1="115" y1="100" x2="115" y2="165" fill="none" stroke="#10b981" strokeWidth="0.3" strokeDasharray="100" initial={{ strokeDashoffset: 100, opacity: 0.5 }} whileInView={{ strokeDashoffset: 0 }} animate={{ opacity: [0.5, 0.9, 0.5] }} viewport={{ once: true }} transition={{ strokeDashoffset: { duration: 2, delay: 1.2 }, opacity: { repeat: Infinity, duration: 2.4 } }} />
  </svg>
);

const GloveCAD = () => (
  <svg viewBox="0 0 200 200" className="w-full h-full will-change-[filter]" style={{ filter: "drop-shadow(0 0 8px rgba(16, 185, 129, 0.4))" }}>
    <motion.path d="M70 160 L130 160 L135 110 L145 110 C 155 110, 155 80, 145 80 L135 80 L135 75 C 135 55, 115 55, 115 75 L115 80 L110 65 C 110 45, 90 45, 90 65 L90 80 L85 55 C 85 35, 65 35, 65 55 L65 95 C 45 95, 45 125, 65 125 Z" fill="none" stroke="#10b981" strokeWidth="1" strokeDasharray="800" initial={{ strokeDashoffset: 800, opacity: 0.5 }} whileInView={{ strokeDashoffset: 0 }} animate={{ opacity: [0.5, 0.9, 0.5] }} viewport={{ once: true, margin: "-100px" }} transition={{ strokeDashoffset: { duration: 3, ease: "easeInOut" as any }, opacity: { repeat: Infinity, duration: 2, ease: "easeInOut" as any } }} />
    <motion.path d="M115 75 L115 120" fill="none" stroke="#10b981" strokeWidth="0.5" strokeDasharray="100" initial={{ strokeDashoffset: 100, opacity: 0.5 }} whileInView={{ strokeDashoffset: 0 }} animate={{ opacity: [0.5, 0.9, 0.5] }} viewport={{ once: true }} transition={{ strokeDashoffset: { duration: 2, delay: 0.2 }, opacity: { repeat: Infinity, duration: 2.2 } }} />
    <motion.path d="M90 65 L90 120" fill="none" stroke="#10b981" strokeWidth="0.5" strokeDasharray="100" initial={{ strokeDashoffset: 100, opacity: 0.5 }} whileInView={{ strokeDashoffset: 0 }} animate={{ opacity: [0.5, 0.9, 0.5] }} viewport={{ once: true }} transition={{ strokeDashoffset: { duration: 2, delay: 0.4 }, opacity: { repeat: Infinity, duration: 2.4 } }} />
    <motion.line x1="70" y1="130" x2="130" y2="130" fill="none" stroke="#10b981" strokeWidth="0.5" strokeDasharray="100" initial={{ strokeDashoffset: 100, opacity: 0.5 }} whileInView={{ strokeDashoffset: 0 }} animate={{ opacity: [0.5, 0.9, 0.5] }} viewport={{ once: true }} transition={{ strokeDashoffset: { duration: 2, delay: 0.6 }, opacity: { repeat: Infinity, duration: 2.6 } }} />
    <motion.line x1="70" y1="145" x2="130" y2="145" fill="none" stroke="#10b981" strokeWidth="0.5" strokeDasharray="100" initial={{ strokeDashoffset: 100, opacity: 0.5 }} whileInView={{ strokeDashoffset: 0 }} animate={{ opacity: [0.5, 0.9, 0.5] }} viewport={{ once: true }} transition={{ strokeDashoffset: { duration: 2, delay: 0.8 }, opacity: { repeat: Infinity, duration: 2.8 } }} />
  </svg>
);

const CubeCAD = () => (
  <svg viewBox="0 0 200 200" className="w-full h-full will-change-[filter]" style={{ filter: "drop-shadow(0 0 8px rgba(16, 185, 129, 0.4))" }}>
    <motion.rect x="50" y="70" width="100" height="60" fill="none" stroke="#10b981" strokeWidth="1" strokeDasharray="320" initial={{ strokeDashoffset: 320, opacity: 0.5 }} whileInView={{ strokeDashoffset: 0 }} animate={{ opacity: [0.5, 0.9, 0.5] }} viewport={{ once: true }} transition={{ strokeDashoffset: { duration: 2 }, opacity: { repeat: Infinity, duration: 2 } }} />
    <motion.path d="M50 70 L80 40 L180 40 L150 70 Z" fill="none" stroke="#10b981" strokeWidth="1" strokeDasharray="300" initial={{ strokeDashoffset: 300, opacity: 0.5 }} whileInView={{ strokeDashoffset: 0 }} animate={{ opacity: [0.5, 0.9, 0.5] }} viewport={{ once: true }} transition={{ strokeDashoffset: { duration: 2, delay: 0.5 }, opacity: { repeat: Infinity, duration: 2.5 } }} />
    <motion.path d="M150 70 L180 40 L180 100 L150 130 Z" fill="none" stroke="#10b981" strokeWidth="1" strokeDasharray="300" initial={{ strokeDashoffset: 300, opacity: 0.5 }} whileInView={{ strokeDashoffset: 0 }} animate={{ opacity: [0.5, 0.9, 0.5] }} viewport={{ once: true }} transition={{ strokeDashoffset: { duration: 2, delay: 1 }, opacity: { repeat: Infinity, duration: 2.5 } }} />
  </svg>
);

const TextileCAD = () => (
  <svg viewBox="0 0 200 200" className="w-full h-full will-change-[filter]" style={{ filter: "drop-shadow(0 0 8px rgba(16, 185, 129, 0.4))" }}>
    <motion.path d="M40 100 Q 70 50, 100 100 T 160 100" fill="none" stroke="#10b981" strokeWidth="1" strokeDasharray="200" initial={{ strokeDashoffset: 200, opacity: 0.5 }} whileInView={{ strokeDashoffset: 0 }} animate={{ opacity: [0.5, 0.9, 0.5] }} viewport={{ once: true }} transition={{ strokeDashoffset: { duration: 2 }, opacity: { repeat: Infinity, duration: 2 } }} />
    <motion.path d="M40 120 Q 70 70, 100 120 T 160 120" fill="none" stroke="#10b981" strokeWidth="1" strokeDasharray="200" initial={{ strokeDashoffset: 200, opacity: 0.5 }} whileInView={{ strokeDashoffset: 0 }} animate={{ opacity: [0.5, 0.9, 0.5] }} viewport={{ once: true }} transition={{ strokeDashoffset: { duration: 2, delay: 0.2 }, opacity: { repeat: Infinity, duration: 2.2 } }} />
    <motion.path d="M40 140 Q 70 90, 100 140 T 160 140" fill="none" stroke="#10b981" strokeWidth="1" strokeDasharray="200" initial={{ strokeDashoffset: 200, opacity: 0.5 }} whileInView={{ strokeDashoffset: 0 }} animate={{ opacity: [0.5, 0.9, 0.5] }} viewport={{ once: true }} transition={{ strokeDashoffset: { duration: 2, delay: 0.4 }, opacity: { repeat: Infinity, duration: 2.4 } }} />
    <motion.line x1="40" y1="100" x2="40" y2="140" fill="none" stroke="#10b981" strokeWidth="0.5" strokeDasharray="50" initial={{ strokeDashoffset: 50, opacity: 0.5 }} whileInView={{ strokeDashoffset: 0 }} animate={{ opacity: [0.5, 0.9, 0.5] }} viewport={{ once: true }} transition={{ strokeDashoffset: { duration: 1, delay: 0.6 }, opacity: { repeat: Infinity, duration: 2.6 } }} />
    <motion.line x1="160" y1="100" x2="160" y2="140" fill="none" stroke="#10b981" strokeWidth="0.5" strokeDasharray="50" initial={{ strokeDashoffset: 50, opacity: 0.5 }} whileInView={{ strokeDashoffset: 0 }} animate={{ opacity: [0.5, 0.9, 0.5] }} viewport={{ once: true }} transition={{ strokeDashoffset: { duration: 1, delay: 0.6 }, opacity: { repeat: Infinity, duration: 2.6 } }} />
  </svg>
);

export function EngineeringSpecsModule({ asset }: Props) {
  const family = asset.productFamily?.toLowerCase() || "";
  const name = asset.name?.toLowerCase() || "";
  const slug = asset.slug?.toLowerCase() || "";
  
  let CADComponent = BallCAD;
  if (asset.industryId === 'wood-handcraft') CADComponent = CubeCAD;
  else if (asset.industryId === 'textiles-apparel') CADComponent = TextileCAD;
  else if (family.includes("bat") || name.includes("bat") || slug.includes("bat")) CADComponent = BatCAD;
  else if (family.includes("glove") || name.includes("glove") || slug.includes("glove")) CADComponent = GloveCAD;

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
                <CADComponent />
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
              <span className="font-mono text-[9px] tracking-widest text-zinc-400">Ø {asset.engineering?.dimensions?.w || 'N/A'}{asset.engineering?.dimensions?.unit}</span>
            </div>
            <div className="absolute bottom-[30%] left-[5%] flex items-center gap-2">
              <span className="font-mono text-[9px] tracking-widest text-zinc-400">{asset.engineering?.manufacturingProcess?.[0] || 'Standard Form'}</span>
              <div className="w-8 h-[1px] bg-emerald-500/50" />
            </div>
            <div className="absolute bottom-4 right-4 font-mono text-[9px] tracking-widest text-zinc-500 uppercase">
              Dim: {asset.engineering?.dimensions ? `${asset.engineering.dimensions.l}x${asset.engineering.dimensions.w}x${asset.engineering.dimensions.h} ${asset.engineering.dimensions.unit}` : 'N/A'}
            </div>
          </div>

          {/* Material Swatch Card */}
          <div className="p-5 rounded-xl border border-white/[0.08] shadow-[0_0_15px_rgba(255,255,255,0.03)] backdrop-blur-md bg-zinc-950/50 flex flex-col gap-2">
            <span className="font-mono text-[10px] tracking-widest text-zinc-400 uppercase">
              Primary Material Anchor
            </span>
            <span className="font-sans text-sm font-medium text-white tracking-wide">
              {asset.engineering?.primaryMaterial || 'Standard Spec'}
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
              <span className="font-sans text-sm font-medium text-zinc-100 text-right break-words max-w-[60%]">{asset.engineering?.weight ? `${asset.engineering.weight.value} ${asset.engineering.weight.unit}` : 'N/A'}</span>
            </div>
            <div className="flex justify-between items-start gap-4 py-2 border-b border-white/[0.02] last:border-0">
              <span className="font-sans text-[10px] uppercase tracking-widest text-zinc-500 shrink-0 mt-0.5">Dimensions</span>
              <span className="font-sans text-sm font-medium text-zinc-100 text-right break-words max-w-[60%]">{asset.engineering?.dimensions ? `${asset.engineering.dimensions.l}x${asset.engineering.dimensions.w}x${asset.engineering.dimensions.h} ${asset.engineering.dimensions.unit}` : 'N/A'}</span>
            </div>
            <div className="flex justify-between items-start gap-4 py-2 border-b border-white/[0.02] last:border-0">
              <span className="font-sans text-[10px] uppercase tracking-widest text-zinc-500 shrink-0 mt-0.5">Process</span>
              <span className="font-sans text-sm font-medium text-zinc-100 text-right break-words max-w-[60%]">{asset.engineering?.manufacturingProcess?.join(', ') || 'Standard'}</span>
            </div>
            <div className="flex justify-between items-start gap-4 py-2 border-b border-white/[0.02] last:border-0">
              <span className="font-sans text-[10px] uppercase tracking-widest text-zinc-500 shrink-0 mt-0.5">Standard</span>
              <span className="font-sans text-sm font-medium text-zinc-100 text-right break-words max-w-[60%]">{asset.engineering?.tolerance || 'N/A'}</span>
            </div>
          </motion.div>

          {/* Card 2: Internal Architecture */}
          <motion.div variants={cardVariants} className="border border-white/[0.08] shadow-[0_0_15px_rgba(255,255,255,0.03)] backdrop-blur-md bg-zinc-950/50 rounded-xl p-6 flex flex-col gap-2 will-change-transform">
            <h3 className="font-serif text-lg text-zinc-200 tracking-wide mb-3">
              Internal Architecture
            </h3>
            {asset.engineering?.secondaryMaterials && asset.engineering.secondaryMaterials.length > 0 ? (
              asset.engineering.secondaryMaterials.map((mat: string, idx: number) => (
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
                <span className="font-sans text-sm font-medium text-zinc-100 text-right break-words max-w-[60%]">{asset.engineering?.packagingType || 'Standard'}</span>
              </div>
              <div className="flex justify-between items-start gap-4 py-2 border-b border-white/[0.02] last:border-0">
                <span className="font-sans text-[10px] uppercase tracking-widest text-zinc-500 shrink-0 mt-0.5">Carton Size</span>
                <span className="font-sans text-sm font-medium text-zinc-100 text-right break-words max-w-[60%]">Standard Est.</span>
              </div>
              <div className="flex justify-between items-start gap-4 py-2 border-b border-white/[0.02] last:border-0 md:border-b-0">
                <span className="font-sans text-[10px] uppercase tracking-widest text-zinc-500 shrink-0 mt-0.5">Master Carton</span>
                <span className="font-sans text-sm font-medium text-zinc-100 text-right break-words max-w-[60%]">{asset.engineering?.unitsPerCarton || 0} Units</span>
              </div>
              <div className="flex justify-between items-start gap-4 py-2 border-b border-white/[0.02] last:border-0">
                <span className="font-sans text-[10px] uppercase tracking-widest text-zinc-500 shrink-0 mt-0.5">Gross Wgt.</span>
                <span className="font-sans text-sm font-medium text-zinc-100 text-right break-words max-w-[60%]">~{asset.engineering?.cartonWeight || 0} kg</span>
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

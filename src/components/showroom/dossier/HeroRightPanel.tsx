"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Check, Bot, Info } from "lucide-react";
import { ActionButton } from "@/components/showroom/ActionButton";
import type { TradeAsset } from "@/types/trade-asset";

interface HeroRightPanelProps {
  asset: TradeAsset;
}

export function HeroRightPanel({ asset }: HeroRightPanelProps) {
  const tradeTerms = (asset as any).trade_terms || {};
  const commercial = tradeTerms.commercial || (asset as any).commercial || {};
  const priceRange = commercial.priceIndication?.range || [0, 0];
  const minPrice = priceRange[0] !== undefined ? Number(priceRange[0]).toFixed(2) : "0.00";
  const maxPrice = priceRange[1] !== undefined ? Number(priceRange[1]).toFixed(2) : "0.00";
  const currency = commercial.priceIndication?.currency || 'USD';
  const moq = commercial.moq || 'N/A';
  const moqUnit = commercial.moqUnit || 'Units';
  
  const mfg = (asset as any).material_specs?.manufacturing || (asset as any).manufacturing || {};
  const leadTime = mfg.leadTimeDays?.standard || 'N/A';
  
  const intel = tradeTerms.trade_intelligence || (asset as any).tradeIntelligence || {};
  const hsnCode = intel.hsnCode || 'N/A';

  // Stagger config for Framer Motion
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as any } },
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="flex flex-col gap-6 xl:pt-4"
    >
      {/* Category tag */}
      <motion.div variants={itemVariants} className="font-mono text-[10px] tracking-[0.18em] text-zinc-500 uppercase flex items-center gap-3">
        <div className="w-6 h-px bg-white/20" />
        {asset.productFamily}
      </motion.div>

      {/* Headline & Subtitle */}
      <motion.div variants={itemVariants} className="flex flex-col gap-3">
        <h1 className="font-serif text-4xl md:text-5xl xl:text-6xl text-white font-light leading-[1.08] tracking-tight">
          {asset.name}
        </h1>
        <p className="font-sans text-sm text-zinc-400 uppercase tracking-wide leading-relaxed">
          {asset.subtitle}
        </p>
      </motion.div>

      {/* Agent Ekayan Summary */}
      <motion.div
        variants={itemVariants}
        className="p-4 border border-white/10 bg-white/[0.02] backdrop-blur-sm rounded-md relative overflow-hidden group"
      >
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-emerald-500/0 via-emerald-500/50 to-emerald-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        <div className="flex items-center gap-2 mb-2">
          <Bot className="w-3.5 h-3.5 text-emerald-400" />
          <span className="font-mono text-[10px] tracking-[0.15em] text-emerald-400 uppercase font-medium">
            Agent Ekayan // Procurement Summary
          </span>
        </div>
        <p className="font-sans text-sm text-zinc-400 leading-relaxed">
          Premium {asset.productFamily?.toLowerCase() || 'product'} featuring {asset.engineering?.primaryMaterial || 'high-quality materials'} construction. Factory-direct with full OEM/ODM support and private branding. Export-ready for global markets with verified Trade Passport.
        </p>
      </motion.div>

      {/* Divider */}
      <motion.div variants={itemVariants} className="w-full h-px bg-white/[0.06]" />

      {/* Procurement Snapshot Grid */}
      <motion.div variants={itemVariants} className="grid grid-cols-2 md:grid-cols-3 gap-6">
        <div>
          <p className="font-mono text-[10px] tracking-widest text-zinc-500 uppercase mb-1.5">MOQ</p>
          <p className="font-sans text-sm font-medium text-zinc-100">{moq} {moqUnit}</p>
        </div>
        <div>
          <p className="font-mono text-[10px] tracking-widest text-zinc-500 uppercase mb-1.5">FOB Price</p>
          <p className="font-sans text-sm font-medium text-zinc-100">{currency} ${minPrice} - ${maxPrice}</p>
        </div>
        <div>
          <p className="font-mono text-[10px] tracking-widest text-zinc-500 uppercase mb-1.5">Lead Time</p>
          <p className="font-sans text-sm font-medium text-zinc-100">{leadTime} Days</p>
        </div>
        <div className="col-span-2 md:col-span-1">
          <p className="font-mono text-[10px] tracking-widest text-zinc-500 uppercase mb-1.5">Capabilities</p>
          <div className="inline-flex items-center px-2 py-1 bg-white/[0.03] border border-white/10 rounded-sm mt-0.5">
            <span className="font-mono text-[9px] uppercase tracking-widest text-emerald-400">
              [OEM/Customization Available]
            </span>
          </div>
        </div>
        <div className="col-span-2 md:col-span-1">
          <p className="font-mono text-[10px] tracking-widest text-zinc-500 uppercase mb-1.5">HSN Code</p>
          <p className="font-mono text-sm font-medium text-zinc-100">{hsnCode}</p>
        </div>
      </motion.div>

      {/* Divider */}
      <motion.div variants={itemVariants} className="w-full h-px bg-white/[0.06]" />

      {/* Trust & Customization Badges */}
      <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-2">
        {["Factory Verified", "Trade Passport", "Custom Logo/Packaging", "Sample Available"].map((badge) => (
          <div key={badge} className="flex items-center gap-1.5 border border-zinc-800 rounded-full px-2.5 py-1">
            <Check className="w-3 h-3 text-emerald-500" />
            <span className="font-mono text-[11px] text-zinc-300 uppercase tracking-wide">{badge}</span>
          </div>
        ))}
      </motion.div>

      {/* CTA Section */}
      <motion.div variants={itemVariants} className="flex flex-col gap-3 mt-2">
        <ActionButton 
          label="Add to Procurement Workspace"
          actionMessage="I want to add this asset to my procurement workspace to track its data. Can you assist?"
          className="w-full flex items-center justify-center gap-2 bg-white text-black px-6 py-4 font-sans text-[13px] font-bold tracking-[0.15em] uppercase rounded-sm hover:bg-zinc-200 hover:shadow-[0_0_30px_rgba(255,255,255,0.2)] transition-all duration-300"
          showIcon={false}
        />
        <div className="grid grid-cols-2 gap-3">
          <ActionButton 
            label="Request OEM Quote"
            actionMessage="I am interested in OEM customization for this product. What is the process and pricing structure?"
            className="w-full flex items-center justify-center border border-white/10 text-white px-4 py-3 font-sans text-xs uppercase tracking-widest hover:bg-white/5 hover:border-white/30 transition-all rounded-sm"
            showIcon={false}
          />
          <ActionButton 
            label="Request Sample"
            actionMessage="I would like to request a physical sample of this product for quality verification. Please guide me."
            className="w-full flex items-center justify-center border border-white/10 text-white px-4 py-3 font-sans text-xs uppercase tracking-widest hover:bg-white/5 hover:border-white/30 transition-all rounded-sm"
            showIcon={false}
          />
        </div>
      </motion.div>
    </motion.div>
  );
}

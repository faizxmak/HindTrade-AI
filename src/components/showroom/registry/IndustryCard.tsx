"use client";

import React from "react";
import { motion } from "framer-motion";
import { Maximize2 } from "lucide-react";
import { staggerItem } from "../animations/stagger";

interface IndustryCardProps {
  id: string;
  label: string;
  icon: string;
  tagline: string;
  exportValueBnUsd: number;
  sectorCount: number;
  hasAssets: boolean;
  node: string;
  principal: string;
  colSpan: string;
  rowSpan: string;
  onSelect: (id: string) => void;
}

export function IndustryCard({
  id, label, icon, tagline, exportValueBnUsd, sectorCount, hasAssets, node, principal, colSpan, rowSpan, onSelect
}: IndustryCardProps) {
  return (
    <motion.button
      variants={staggerItem}
      onClick={() => hasAssets && onSelect(id)}
      disabled={!hasAssets}
      whileHover={hasAssets ? {
        y: -8,
        scale: 1.01,
        boxShadow: "0 30px 60px rgba(0,0,0,0.4), 0 0 40px rgba(255,255,255,0.05) inset",
        backgroundColor: "rgba(255,255,255,0.04)"
      } : {}}
      className={`group text-left p-8 transition-all duration-700 relative overflow-hidden flex flex-col justify-between ${colSpan} ${rowSpan} ${hasAssets
          ? "bg-white/[0.02] backdrop-blur-md border border-white/[0.05] cursor-pointer"
          : "bg-white/[0.01] border border-white/[0.02] cursor-not-allowed opacity-40"
        }`}
    >
      <div className="absolute top-0 left-0 w-4 h-4 border-t border-l border-white/40 group-hover:border-white/80 transition-colors duration-500" />
      <div className="absolute bottom-0 right-0 w-4 h-4 border-b border-r border-white/40 group-hover:border-white/80 transition-colors duration-500" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.03),transparent_70%)] opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />

      <div className="flex items-start justify-between mb-8 relative z-10 w-full">
        <div>
          <span className="font-mono text-[9px] font-bold tracking-[0.25em] text-white uppercase mb-2 block group-hover:text-zinc-300 transition-colors">
            NODE: {node}
          </span>
          <span className="font-mono text-[8px] font-bold tracking-[0.25em] text-[#22D3EE] uppercase">
            DIR: {principal}
          </span>
        </div>
        <div className="text-right">
          <div className="font-mono text-[8px] tracking-[0.25em] font-bold text-zinc-500 uppercase mb-1">Export Vol</div>
          <div className="font-mono text-xs text-white group-hover:text-zinc-300 transition-colors">
            ${exportValueBnUsd}B USD
          </div>
        </div>
      </div>

      <div className="relative z-10 w-full flex-1 flex flex-col justify-center my-4">
        <div className="flex items-center gap-4 mb-2">
          <span className="text-white/40 text-2xl group-hover:text-white transition-colors duration-500">{icon}</span>
          <h2 className="font-serif text-3xl md:text-4xl text-white font-light group-hover:text-zinc-300 transition-colors duration-500">
            {label}
          </h2>
        </div>
        <p className="font-sans text-sm text-zinc-400 font-light leading-relaxed max-w-md group-hover:text-zinc-300 transition-colors">
          {tagline}
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-6 border-t border-zinc-800/50 relative z-10 w-full">
        <div>
          <div className="font-mono text-[8px] font-bold text-zinc-500 uppercase tracking-[0.25em] mb-1">Sectors</div>
          <div className="font-mono text-[10px] text-white">{sectorCount} Verified</div>
        </div>
        <div>
          <div className="font-mono text-[8px] font-bold text-zinc-500 uppercase tracking-[0.25em] mb-1">Status</div>
          <div className={`font-mono text-[10px] font-bold ${hasAssets ? "text-white" : "text-zinc-500"} flex items-center gap-1.5`}>
            {hasAssets && <div className="w-1 h-1 rounded-full bg-white animate-pulse" />}
            {hasAssets ? "Live Sync" : "Pending"}
          </div>
        </div>
        <div className="hidden md:block">
          <div className="font-mono text-[8px] font-bold text-zinc-500 uppercase tracking-[0.25em] mb-1">Coverage</div>
          <div className="font-mono text-[10px] text-white">Agent Ekayan</div>
        </div>
        <div className="flex items-end justify-end">
          <Maximize2 className="w-4 h-4 text-zinc-600 group-hover:text-white transition-colors" />
        </div>
      </div>
    </motion.button>
  );
}

"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { staggerItem } from "../animations/stagger";

interface SectorCardProps {
  id: string;
  label: string;
  description: string;
  assetCount: number;
  hsnChapters: string[];
  index: number;
  hasAssets: boolean;
  onSelect: (id: string) => void;
}

export function SectorCard({ id, label, description, assetCount, hsnChapters, index, hasAssets, onSelect }: SectorCardProps) {
  return (
    <motion.button
      variants={staggerItem}
      onClick={() => hasAssets && onSelect(id)}
      disabled={!hasAssets}
      whileHover={hasAssets ? { x: 10, backgroundColor: "rgba(255,255,255,0.03)" } : {}}
      className={`group w-full text-left flex flex-col md:flex-row md:items-center justify-between p-8 backdrop-blur-sm transition-all duration-500 ${
        hasAssets ? "border border-white/[0.05] hover:border-white/30 bg-white/[0.01] cursor-pointer" : "border border-white/[0.02] bg-transparent cursor-not-allowed opacity-35"
      }`}
    >
      <div className="flex items-start md:items-center gap-6 md:gap-8">
        <span className="font-mono text-[10px] text-white/40 w-6 group-hover:text-white transition-colors">{String(index + 1).padStart(2, "0")}</span>
        <div>
          <div className="flex items-center gap-4 mb-2">
            <h3 className="font-serif text-2xl md:text-3xl text-white font-light group-hover:text-zinc-300 transition-colors">{label}</h3>
            {hasAssets && (
              <span className="flex items-center gap-1.5 font-mono text-[8px] text-zinc-200 uppercase tracking-widest border border-white/20 px-2 py-1 bg-white/[0.05]">
                <span className="w-1 h-1 rounded-full bg-white animate-pulse" />
                {assetCount} Assets
              </span>
            )}
          </div>
          <p className="font-sans text-sm text-zinc-400 font-light max-w-xl group-hover:text-zinc-300 transition-colors">{description}</p>
        </div>
      </div>
      <div className="flex items-center gap-8 shrink-0 mt-6 md:mt-0">
        <div className="text-left md:text-right">
          <div className="font-mono text-[8px] text-zinc-600 uppercase tracking-widest mb-1">HS Chapters</div>
          <div className="font-mono text-[10px] text-zinc-400">{hsnChapters.join(", ")}</div>
        </div>
        {hasAssets ? (
          <ArrowRight className="w-5 h-5 text-zinc-600 group-hover:text-white group-hover:translate-x-2 transition-all duration-500 hidden md:block" />
        ) : (
          <span className="font-mono text-[8px] text-zinc-600 uppercase tracking-widest hidden md:block">Offline</span>
        )}
      </div>
    </motion.button>
  );
}

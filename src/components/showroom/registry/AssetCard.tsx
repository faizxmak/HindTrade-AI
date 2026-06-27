"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { staggerItem } from "../animations/stagger";
import { useRouter } from "next/navigation";
import Image from "next/image";

interface AssetCardProps {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  heroImage: string;
  exportSku: string;
  productFamily: string;
  exportReadyScore: number;
  hsnCode: string;
}

export function AssetCard({
  slug, name, subtitle, heroImage, exportSku, productFamily, exportReadyScore, hsnCode
}: AssetCardProps) {
  const router = useRouter();

  return (
    <motion.div
      variants={staggerItem}
      onClick={() => router.push(`/showroom/${slug}`)}
      whileHover={{ y: -8, scale: 1.02 }}
      className="group cursor-pointer border border-white/[0.05] hover:border-white/40 bg-black/40 backdrop-blur-md transition-all duration-500 relative overflow-hidden flex flex-col h-full"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(255,255,255,0.08),transparent_50%)] opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
      
      <div className="h-56 bg-black/60 border-b border-white/[0.05] flex items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 24px, rgba(255,255,255,0.1) 24px, rgba(255,255,255,0.1) 25px), repeating-linear-gradient(90deg, transparent, transparent 24px, rgba(255,255,255,0.1) 24px, rgba(255,255,255,0.1) 25px)" }} />
        <div className="relative w-full max-w-[160px] h-full flex items-center justify-center">
          <Image 
            src={heroImage} 
            alt={name} 
            fill 
            loading="lazy"
            className="object-contain opacity-50 mix-blend-screen grayscale contrast-150 group-hover:opacity-90 group-hover:scale-110 transition-all duration-700" 
          />
        </div>
        <div className="absolute top-4 left-4 font-mono text-[8px] tracking-[0.3em] text-white/60 uppercase">{exportSku}</div>
      </div>
      
      <div className="p-8 flex-1 flex flex-col justify-between relative z-10">
        <div className="mb-6">
          <div className="font-mono text-[8px] tracking-[0.3em] text-zinc-500 uppercase mb-2">{productFamily}</div>
          <h3 className="font-serif text-2xl text-white font-light group-hover:text-zinc-300 transition-colors leading-tight mb-2">{name}</h3>
          <p className="font-mono text-[9px] text-zinc-400 tracking-[0.15em] uppercase">{subtitle}</p>
        </div>
        
        <div className="mb-6">
          <div className="flex justify-between items-center mb-2">
            <span className="font-mono text-[8px] text-zinc-600 uppercase tracking-widest">Export Ready Score</span>
            <span className="font-mono text-[10px] text-white font-bold">{exportReadyScore}%</span>
          </div>
          <div className="h-[2px] bg-white/10">
            <div className="h-full bg-gradient-to-r from-transparent via-white to-white" style={{ width: `${exportReadyScore}%` }} />
          </div>
        </div>
        
        <div className="flex items-center justify-between pt-5 border-t border-white/[0.05]">
          <span className="font-mono text-[8px] text-zinc-600 uppercase tracking-widest">HSN {hsnCode}</span>
          <div className="flex items-center gap-2 font-mono text-[9px] text-white uppercase tracking-widest group-hover:gap-3 transition-all duration-500">
            Access Dossier <ArrowRight className="w-3.5 h-3.5" />
          </div>
        </div>
      </div>
    </motion.div>
  );
}

"use client";

import React from "react";
import { motion } from "framer-motion";
import { TRADE_ASSETS } from "@/lib/showroom-products";
import { Shield, ArrowRight } from "lucide-react";
import Link from "next/link";
import { Lock } from "lucide-react";
import { useRouter } from "next/navigation";
import Image from "next/image";

export function RotatingFeaturedAsset() {
  const router = useRouter();
  // We duplicate the array 4 times to ensure it's wide enough for any ultrawide monitor.
  // By animating x from 0% to -25%, we perfectly shift the container by exactly ONE full set of items,
  // creating a mathematically flawless infinite loop.
  const marqueeItems = [...TRADE_ASSETS, ...TRADE_ASSETS, ...TRADE_ASSETS, ...TRADE_ASSETS];

  return (
    <div 
      className="relative w-full overflow-hidden py-12"
      style={{
        maskImage: "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
        WebkitMaskImage: "linear-gradient(to right, transparent, black 10%, black 90%, transparent)"
      }}
    >
      {/* Minimalistic Static Heading */}
      <div className="w-full mb-12 px-6 flex items-center justify-center">
        <div className="flex items-center gap-6 opacity-80 hover:opacity-100 transition-opacity">
          <div className="w-12 h-[1px] bg-gradient-to-r from-transparent to-[#D4CAA3]/50" />
          <h2 className="font-sans text-[10px] md:text-xs font-semibold text-[#D4CAA3] tracking-[0.4em] uppercase">
            Request for Production
          </h2>
          <div className="w-12 h-[1px] bg-gradient-to-l from-transparent to-[#D4CAA3]/50" />
        </div>
      </div>

      {/* Marquee Track */}
      <motion.div
        animate={{ x: ["0%", "-25%"] }}
        transition={{ repeat: Infinity, duration: 40, ease: "linear" }}
        className="flex gap-12 w-max px-6"
      >
        {marqueeItems.map((asset, index) => {
          const isUnlocked = asset.slug === "football-sovereign-match";
          return (
            <div 
              key={`${asset.id}-${index}`} 
              onClick={() => isUnlocked && router.push(`/showroom/${asset.slug}`)}
              className={`w-[300px] flex-shrink-0 group relative flex flex-col ${isUnlocked ? "cursor-pointer" : "cursor-not-allowed"}`}
            >

            {/* Invisible Grid Card - Image Container Only */}
            <div className="w-full aspect-[4/5] mb-6 relative overflow-hidden border border-white/[0.02] bg-white/[0.01]">
              <Image
                src={asset.heroImage}
                alt={asset.name}
                fill
                loading="lazy"
                className={`object-cover transition-all duration-700 ${asset.slug !== "football-sovereign-match" ? "opacity-30 grayscale blur-[2px]" : "opacity-80 group-hover:opacity-100 group-hover:scale-105"}`}
              />
              {/* Hover overlay for premium depth */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              {/* Lock Overlay for non-demo items */}
              {asset.slug !== "football-sovereign-match" && (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/40">
                  <Lock className="w-6 h-6 text-zinc-500 mb-2" />
                  <span className="font-sans text-[10px] tracking-[0.2em] text-zinc-400 uppercase font-bold text-center">
                    Coming Soon
                  </span>
                </div>
              )}

              {/* Top-right export badge appears on hover */}
              {asset.slug === "football-sovereign-match" && (
                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center gap-1.5 px-2 py-1 border border-white/20 bg-black/40 backdrop-blur-md">
                  <Shield className="w-3 h-3 text-white" />
                  <span className="font-mono text-[8px] text-white uppercase tracking-widest font-bold">Verified</span>
                </div>
              )}
            </div>

            {/* Typography & Data (No background, floating) */}
            <div className="flex-1 flex flex-col">
              <div className="flex items-center justify-between mb-3">
                <div className="font-mono text-[9px] text-zinc-500 uppercase tracking-widest">{asset.exportSku}</div>
              </div>
              <h3 className={`font-serif text-xl font-light leading-snug mb-4 transition-colors ${asset.slug === "football-sovereign-match" ? "text-white group-hover:text-zinc-300" : "text-zinc-500"}`}>
                {asset.name}
              </h3>

              <div className="mt-auto pt-4 border-t border-white/[0.05] flex items-center justify-between">
                <div>
                  <div className="font-mono text-[8px] tracking-[0.2em] text-zinc-600 uppercase mb-0.5">MOQ</div>
                  <div className="font-mono text-[10px] text-zinc-400">{asset.commercial.moq.toLocaleString()} Units</div>
                </div>

                {asset.slug === "football-sovereign-match" ? (
                  <Link href={`/showroom/${asset.slug}`} className="flex items-center gap-2 group/link cursor-pointer">
                    <span className="font-mono text-[9px] tracking-[0.2em] text-zinc-400 uppercase group-hover/link:text-white transition-colors">
                      Dossier
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 text-zinc-400 group-hover/link:translate-x-1 group-hover/link:text-white transition-all" />
                  </Link>
                ) : (
                  <div className="flex items-center gap-2 cursor-not-allowed">
                    <span className="font-mono text-[9px] tracking-[0.2em] text-zinc-600 uppercase">
                      Locked
                    </span>
                    <Lock className="w-3 h-3 text-zinc-600" />
                  </div>
                )}
              </div>
            </div>

            </div>
          );
        })}
      </motion.div>
    </div>
  );
}

"use client";

import React from "react";
import { ArrowRight } from "lucide-react";
import { LiveActivityFeed } from "./LiveActivityFeed";

export function ClusterHighlights() {
  const clusters = [
    { label: "Jalandhar", focus: "Sports Equipment" },
    { label: "Kartarpur", focus: "Luxury Woodcraft" },
    { label: "Ludhiana", focus: "Technical Textiles" },
    { label: "Agra", focus: "Leather Goods" }
  ];

  return (
    <div className="py-24 border-b border-zinc-800/50 grid grid-cols-1 lg:grid-cols-12 gap-12">
      <div className="lg:col-span-8">
        <h2 className="font-serif text-3xl md:text-4xl text-white font-light mb-8">Featured Industrial Clusters</h2>
        <div className="grid grid-cols-2 gap-4">
          {clusters.map((c, i) => (
            <div key={i} className="border border-white/[0.05] bg-white/[0.02] hover:bg-white/[0.04] transition-colors p-6 cursor-pointer group flex flex-col justify-between h-40">
              <div className="flex items-center justify-between">
                <div className="font-mono text-[8px] font-bold tracking-[0.25em] text-white uppercase">NODE {String(i + 1).padStart(2, '0')}</div>
                <ArrowRight className="w-3.5 h-3.5 text-zinc-600 group-hover:text-white transition-colors" />
              </div>
              <div>
                <h3 className="font-serif text-2xl text-white font-light mb-2">{c.label}</h3>
                <p className="font-mono text-[9px] font-bold text-zinc-500 uppercase tracking-[0.25em]">{c.focus}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="lg:col-span-4 h-full">
        <LiveActivityFeed />
      </div>
    </div>
  );
}

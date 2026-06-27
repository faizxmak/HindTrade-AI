"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { AnimatedCounter } from "./AnimatedCounter";
import { 
  InventoryAgentPanel, 
  HSNClassificationPanel, 
  TradeIntelligencePanel, 
  CompliancePanel 
} from "./AIPanels";
import { BentoCard } from "./BentoCard";
import { TRADE_ASSETS } from "@/lib/showroom-products";

export function HeroStats() {
  const router = useRouter();
  const golfBag = TRADE_ASSETS.find(a => a.id === "golf-bag-sovereign") || TRADE_ASSETS[0];

  return (
    <div className="max-w-7xl mx-auto w-full mt-24 mb-32 grid grid-cols-1 md:grid-cols-12 gap-6 px-6">
      
      {/* Row 1 */}
      <BentoCard className="col-span-12 md:col-span-8 h-48 md:h-64" bgImage="/showroom/assets/verified_partners.png">
        <AnimatedCounter value={485} label="Verified Partners" delay={0.1} asymmetric={true} />
      </BentoCard>
      
      <BentoCard className="col-span-12 md:col-span-4 h-48 md:h-64" bgImage="/showroom/assets/export_assets.png">
        <AnimatedCounter value={18420} label="Export Ready Assets" delay={0.2} asymmetric={true} />
      </BentoCard>

      {/* Row 2 */}
      <BentoCard 
        className="col-span-12 md:col-span-6 h-64 md:h-80 cursor-pointer hover:border-white/30" 
        bgImage={golfBag.heroImage}
        onClick={() => router.push(`/showroom/${golfBag.slug}`)}
      >
        <div className="flex flex-col h-full justify-between p-6">
          <div className="flex justify-between items-start">
            <div className="font-mono text-[10px] tracking-widest text-zinc-400 uppercase">
              Featured Asset
            </div>
            <div className="px-3 py-1 bg-white/10 backdrop-blur-md rounded-full border border-white/10 font-mono text-[9px] text-white tracking-widest uppercase">
              {golfBag.exportStatus}
            </div>
          </div>
          <div>
            <h3 className="font-serif text-3xl md:text-4xl text-white font-light tracking-wide mb-2">{golfBag.name}</h3>
            <p className="font-mono text-xs text-zinc-400 tracking-widest">{golfBag.subtitle}</p>
          </div>
        </div>
      </BentoCard>

      <BentoCard className="col-span-12 md:col-span-3 h-64 md:h-80" bgImage="/showroom/assets/ai_classification.png">
        <AnimatedCounter value={96} suffix=".8%" label="AI Classification" delay={0.6} showLiveIndicator={true} />
      </BentoCard>

      <TradeIntelligencePanel className="col-span-12 md:col-span-3 h-64 md:h-80" bgImage="/showroom/assets/trade_intelligence.png" />

      {/* Row 3 */}
      <CompliancePanel className="col-span-12 md:col-span-4 h-48" />
      <InventoryAgentPanel className="col-span-12 md:col-span-4 h-48" />
      
      <BentoCard className="col-span-12 md:col-span-4 h-48">
        <AnimatedCounter value={42} label="Countries Served" delay={0.4} />
      </BentoCard>
      
    </div>
  );
}

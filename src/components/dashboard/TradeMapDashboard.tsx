"use client";

import React, { useEffect, useState } from "react";
import { Settings2 } from "lucide-react";
import { useProductStore } from "@/lib/store";
import TradeNetworkModal from "./TradeNetworkModal";
import dynamic from 'next/dynamic';
import { MapSkeleton } from '@/components/dashboard/shared/skeletons/MapSkeleton';

const GlobalTradeMap = dynamic(() => import('./map/GlobalTradeMap').then(mod => mod.GlobalTradeMap), { ssr: false, loading: () => <MapSkeleton className="lg:col-span-2 bg-[#0A0A0A] border border-white/[0.06] p-8 relative overflow-hidden" aspectRatio="900/450" /> });
const DomesticTradeMap = dynamic(() => import('./map/DomesticTradeMap').then(mod => mod.DomesticTradeMap), { ssr: false, loading: () => <MapSkeleton className="bg-[#0A0A0A] border border-white/[0.06] p-8 relative overflow-hidden" aspectRatio="400/450" /> });

const STATE_COORDINATES: Record<string, {x: number, y: number}> = {
  "Punjab": { x: 152, y: 81 },
  "New Delhi": { x: 195, y: 120 },
  "Srinagar": { x: 140, y: 45 },
  "Shimla": { x: 175, y: 85 },
  "Dehradun": { x: 195, y: 95 },
  "Chandigarh": { x: 180, y: 85 },
  "Jaipur": { x: 150, y: 155 },
  "Lucknow": { x: 235, y: 165 },
  "Ahmedabad": { x: 155, y: 210 },
  "Mumbai": { x: 112, y: 261 },
  "Panaji": { x: 150, y: 335 },
  "Bhopal": { x: 210, y: 230 },
  "Patna": { x: 295, y: 175 },
  "Ranchi": { x: 300, y: 220 },
  "Kolkata": { x: 328, y: 225 },
  "Bhubaneswar": { x: 315, y: 275 },
  "Raipur": { x: 265, y: 245 },
  "Guwahati": { x: 375, y: 185 },
  "Hyderabad": { x: 220, y: 305 },
  "Amaravati": { x: 240, y: 330 },
  "Bengaluru": { x: 215, y: 355 },
  "Chennai": { x: 248, y: 369 },
  "Thiruvananthapuram": { x: 200, y: 415 },
};

type NetworkStatus = 'active' | 'growing' | 'target';

const normalizeStatus = (status: string | undefined): NetworkStatus => {
  const value = (status || 'target').toLowerCase();
  if (value === 'active' || value === 'growing' || value === 'target') return value;
  return 'target';
};

const getGlobalEntries = (value: any) => {
  if (!value) return [];
  if (Array.isArray(value)) {
    return value.map((item) => ({
      code: item.code || item.countryCode || item.id,
      ...item,
      status: normalizeStatus(item.status),
    }));
  }
  return Object.entries(value).map(([code, item]: any) => ({
    code,
    ...item,
    status: normalizeStatus(item?.status),
  }));
};

const getDomesticPresence = (value: any) => ({
  pan_india: Boolean(value?.pan_india ?? value?.isPanIndia ?? false),
  states: Array.isArray(value?.states) ? value.states : [],
});

export function TradeMapDashboard() {
  const { firmDetails, isEditMode } = useProductStore();
  const [hoveredMarket, setHoveredMarket] = useState<string | null>(null);
  const [hoveredHub, setHoveredHub] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [panIndiaMounted, setPanIndiaMounted] = useState(false);

  const globalMarkets = getGlobalEntries(firmDetails.global_presence);
  const domesticPresence = getDomesticPresence(firmDetails.domestic_presence);
  const panIndiaActive = domesticPresence.pan_india;

  useEffect(() => {
    setPanIndiaMounted(false);
    if (panIndiaActive) {
      const raf = requestAnimationFrame(() => setPanIndiaMounted(true));
      return () => cancelAnimationFrame(raf);
    }
    return undefined;
  }, [panIndiaActive]);
  
  const activeCount = globalMarkets.filter(m => m.status === 'active').length;
  const growingCount = globalMarkets.filter(m => m.status === 'growing').length;
  const targetCount = globalMarkets.filter(m => m.status === 'target').length;

  const JALANDHAR = STATE_COORDINATES["Punjab"];

  // Resolve domestic hubs based on pan-india toggle or specific selection
  const activeHubs = panIndiaActive 
    ? Object.entries(STATE_COORDINATES).map(([name, coords]: [string, { x: number; y: number }]) => ({ id: name, name, ...coords }))
    : (domesticPresence.states || []).map((name: string) => ({ id: name, name, ...(STATE_COORDINATES[name] || {x: 0, y: 0}) }));

  return (
    <section className="py-16 px-8 md:px-12 bg-[#050505] relative overflow-hidden break-inside-avoid">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-3 relative z-10">
        <div>
          <span className="text-[9px] font-mono tracking-[0.3em] text-[#22D3EE] uppercase font-bold mb-2 block">
            Trade Network Visualization
          </span>
          <h2 className="text-3xl md:text-4xl font-serif text-[#F9F6EE] tracking-tight">
            Global Reach
          </h2>
        </div>
        <div className="flex items-center gap-6">
          <div className="flex flex-col items-end">
            <span className="text-[9px] font-mono tracking-widest text-zinc-700 uppercase">
              {activeCount} ACTIVE • {growingCount} GROWING • {targetCount} TARGET MARKETS
            </span>
            <span className="text-[7px] font-mono tracking-widest text-zinc-800 uppercase mt-1">Live Institutional Routing</span>
          </div>
          {isEditMode && (
            <button 
              onClick={() => setIsModalOpen(true)}
              className="flex items-center gap-2 px-4 py-2 bg-[#D4CAA3]/10 border border-[#D4CAA3]/30 hover:bg-[#D4CAA3]/20 transition-all text-[10px] font-mono text-[#D4CAA3] uppercase tracking-widest"
            >
              <Settings2 className="w-3.5 h-3.5" /> Manage Network
            </button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 relative z-10">
        <GlobalTradeMap
          globalMarkets={globalMarkets}
          hoveredMarket={hoveredMarket}
          onHoverMarket={setHoveredMarket}
        />

        <DomesticTradeMap
          activeHubs={activeHubs}
          panIndiaActive={panIndiaActive}
          panIndiaMounted={panIndiaMounted}
          jalandhar={JALANDHAR}
          hoveredHub={hoveredHub}
          onHoverHub={setHoveredHub}
        />
      </div>

      <TradeNetworkModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        slug={firmDetails.slug || ""}
      />
    </section>
  );
}

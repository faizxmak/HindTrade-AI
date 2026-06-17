'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin } from 'lucide-react';

interface DomesticHub {
  id: string;
  name: string;
  x: number;
  y: number;
}

interface DomesticTradeMapProps {
  activeHubs: DomesticHub[];
  panIndiaActive: boolean;
  panIndiaMounted: boolean;
  jalandhar: { x: number; y: number };
  hoveredHub: string | null;
  onHoverHub: (key: string | null) => void;
}

export function DomesticTradeMap({ activeHubs, panIndiaActive, panIndiaMounted, jalandhar, hoveredHub, onHoverHub }: DomesticTradeMapProps) {
  const hoveredHubData = activeHubs.find((h) => h.id === hoveredHub);

  return (
    <div className="bg-[#0A0A0A] border border-white/[0.06] p-8 relative overflow-hidden">
      <div className="flex items-center gap-4 mb-6 border-l-2 border-[#D4CAA3]/30 pl-4">
        <div className="relative">
          <MapPin className="w-4 h-4 text-[#22D3EE] drop-shadow-[0_0_8px_rgba(34,211,238,0.5)]" />
        </div>
        <div className="flex items-baseline gap-3">
          <span className="text-lg font-serif font-semibold uppercase tracking-[0.15em] text-[#D4CAA3]">
            Domestic Capability
          </span>
          <span className="text-zinc-500/40 text-sm font-light">|</span>
          <span className="text-[10px] font-mono font-light uppercase tracking-[0.3em] text-white/40">
            {panIndiaActive ? 'PAN-INDIA ACTIVATED' : `${activeHubs.length} STATE HUBS`}
          </span>
        </div>
      </div>
      <div className="relative w-full" style={{ aspectRatio: "400/450" }}>
        <div className="absolute inset-0 z-0 overflow-hidden">
          <img 
            src="/india_map_screenshot.png" 
            alt="Domestic Supply Map"
            className="w-full h-full object-cover opacity-50 contrast-125 brightness-75"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-[#0A0A0A]/40" />
        </div>

        <svg viewBox="0 0 400 450" className="w-full h-full relative z-10" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <filter id="glow-cyan-dom" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="1.5" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
            <filter id="glow-gold-dom" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="2.5" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>

          {/* intensified HQ Pulse for Jalandhar */}
          <motion.circle cx={jalandhar.x} cy={jalandhar.y} r="6" fill="#D4CAA3" filter="url(#glow-gold-dom)" />
          <motion.circle cx={jalandhar.x} cy={jalandhar.y} r="6" fill="none" stroke="#D4CAA3" strokeWidth="1.5"
            animate={{ r: [6, 26], opacity: [0.9, 0] }} transition={{ repeat: Infinity, duration: 2, ease: "easeOut" }} />
          <motion.circle cx={jalandhar.x} cy={jalandhar.y} r="6" fill="none" stroke="#D4CAA3" strokeWidth="0.5"
            animate={{ r: [6, 40], opacity: [0.4, 0] }} transition={{ repeat: Infinity, duration: 3, ease: "easeOut" }} />
          <text x={jalandhar.x} y={jalandhar.y - 18} textAnchor="middle" className="text-[10px] font-mono uppercase tracking-[0.2em] font-bold" fill="#D4CAA3">JALANDHAR (HQ)</text>

          {activeHubs.map((hub, idx) => {
            const dx = hub.x - jalandhar.x;
            const dy = hub.y - jalandhar.y;
            const cp1x = jalandhar.x + dx * 0.25 - dy * 0.1;
            const cp1y = jalandhar.y + dy * 0.25 + dx * 0.1;
            const cp2x = jalandhar.x + dx * 0.75 + dy * 0.1;
            const cp2y = jalandhar.y + dy * 0.75 - dx * 0.1;
            const shouldAnimateOnMount = panIndiaActive && panIndiaMounted;

            return (
              <g key={hub.id} onMouseEnter={() => onHoverHub(hub.id)} onMouseLeave={() => onHoverHub(null)} className="cursor-pointer">
                <motion.path 
                  d={`M ${jalandhar.x} ${jalandhar.y} C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${hub.x} ${hub.y}`}
                  fill="none" 
                  stroke={hoveredHub === hub.id ? "#22D3EE" : "rgba(34,211,238,0.1)"}
                  strokeWidth={hoveredHub === hub.id ? "1" : "0.5"} 
                  strokeDasharray="2 2"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={shouldAnimateOnMount ? { pathLength: 1, opacity: 1 } : undefined}
                  whileInView={!shouldAnimateOnMount ? { pathLength: 1, opacity: 1 } : undefined}
                  viewport={{ once: true }}
                  transition={{ duration: 1.2, delay: idx * 0.04 }} />
                
                <motion.circle 
                  cx={hub.x} cy={hub.y} 
                  r={hoveredHub === hub.id ? 3.5 : 2} 
                  fill="#22D3EE" 
                  filter={hoveredHub === hub.id ? "url(#glow-cyan-dom)" : ""}
                  initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: idx * 0.04 + 0.5 }} />
                
                {hoveredHub === hub.id && (
                  <text x={hub.x} y={hub.y + 14} textAnchor="middle" className="text-[6px] font-mono uppercase tracking-wider font-bold" fill="#22D3EE">{hub.name}</text>
                )}
              </g>
            );
          })}
        </svg>
        <AnimatePresence>
          {hoveredHubData && (
            <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 8 }} className="absolute z-50 pointer-events-none" style={{ left: `${(hoveredHubData.x / 400) * 100}%`, top: `${(hoveredHubData.y / 450) * 100 - 2}%`, transform: "translate(-50%, -100%)" }}>
              <div className="bg-[#0A0A0A]/95 border border-[#22D3EE]/20 backdrop-blur-xl p-3 min-w-[120px] shadow-[0_0_20px_rgba(34,211,238,0.1)]">
                <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#22D3EE]/50 to-transparent" />
                <div className="text-xs font-serif text-[#F9F6EE] font-semibold mb-1">{hoveredHubData.name}</div>
                <div className="text-[7px] font-mono text-[#22D3EE] uppercase tracking-widest">Active State Hub</div>
                <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-[#0A0A0A] border-r border-b border-[#22D3EE]/20 rotate-45" />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      <div className="mt-4 pt-4 border-t border-white/[0.04] text-center">
        <span className="text-[8px] font-mono text-zinc-600 uppercase tracking-[0.2em]">
          {panIndiaActive ? 'Active Supply Chain across 28 States & 8 UTs' : `Active Network in ${activeHubs.length} Selected Regions`}
        </span>
      </div>
    </div>
  );
}

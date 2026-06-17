'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Globe } from 'lucide-react';

interface GlobalMarket {
  code?: string;
  id?: string;
  name?: string;
  flag?: string;
  exports?: string;
  cx: number;
  cy: number;
  status: 'active' | 'growing' | 'target';
  [key: string]: any;
}

interface GlobalTradeMapProps {
  globalMarkets: GlobalMarket[];
  hoveredMarket: string | null;
  onHoverMarket: (key: string | null) => void;
}

export function GlobalTradeMap({ globalMarkets, hoveredMarket, onHoverMarket }: GlobalTradeMapProps) {
  const hoveredData = globalMarkets.find((m) => (m.code || m.id) === hoveredMarket);

  return (
    <div className="lg:col-span-2 bg-[#0A0A0A] border border-white/[0.06] p-8 relative overflow-hidden">
      <div className="flex items-center gap-4 mb-6 border-l-2 border-[#D4CAA3]/30 pl-4">
        <div className="relative">
          <Globe className="w-4 h-4 text-[#22D3EE] drop-shadow-[0_0_8px_rgba(34,211,238,0.5)]" />
        </div>
        <div className="flex items-baseline gap-3">
          <span className="text-lg font-serif font-semibold uppercase tracking-[0.15em] text-[#D4CAA3]">
            Export Destinations
          </span>
          <span className="text-zinc-500/40 text-sm font-light">|</span>
          <span className="text-[10px] font-mono font-light uppercase tracking-[0.3em] text-white/40">
            {globalMarkets.length} Global Nodes Active
          </span>
        </div>
      </div>

      <div className="relative w-full" style={{ aspectRatio: "900/450" }}>
        <div className="absolute inset-0 z-0 overflow-hidden">
          <img 
            src="/supply_map_screenshot.png" 
            alt="Global Trade Map"
            className="w-full h-full object-cover opacity-50 contrast-125 brightness-75"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-[#0A0A0A]/40" />
        </div>

        <svg viewBox="0 0 900 450" className="w-full h-full relative z-10 transform-gpu" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <filter id="glow-cyan" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="2.5" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
            <filter id="glow-gold" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="3.5" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>

          {/* Grid */}
          {Array.from({ length: 19 }, (_, i) => i * 50).map((x) => (
            <line key={`gv${x}`} x1={x} y1="0" x2={x} y2="450" stroke="rgba(255,255,255,0.02)" strokeWidth="0.5" />
          ))}
          {Array.from({ length: 10 }, (_, i) => i * 50).map((y) => (
            <line key={`gh${y}`} x1="0" y1={y} x2="900" y2={y} stroke="rgba(255,255,255,0.02)" strokeWidth="0.5" />
          ))}

          {/* Routes */}
          {globalMarkets.map((market) => {
            const color = market.status === 'growing' ? '#D4CAA3' : '#22D3EE';
            const isTarget = market.status === 'target';
            if (isTarget) return null;
            const marketKey = market.code || market.id;
            return (
              <motion.line
                key={`route-${marketKey}`}
                x1={640} y1={205} x2={market.cx} y2={market.cy}
                stroke={hoveredMarket === marketKey ? color : `${color}20`}
                strokeWidth={hoveredMarket === marketKey ? "1.5" : "0.75"}
                strokeDasharray={market.status === 'growing' ? "8 6" : "0"}
                initial={{ pathLength: 0, opacity: 0 }}
                whileInView={{ pathLength: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.5 }}
              />
            );
          })}

          {/* Market points */}
          {globalMarkets.map((market, idx) => {
            const isHQ = market.code === "in" || market.id === "in";
            const marketKey = market.code || market.id;
            const isHovered = hoveredMarket === marketKey;
            const baseColor = market.status === 'growing' ? "#D4CAA3" : market.status === 'target' ? "rgba(255,255,255,0.4)" : "#22D3EE";
            const filterId = market.status === 'growing' || isHQ ? 'glow-gold' : 'glow-cyan';
            
            return (
              <g key={marketKey} onMouseEnter={() => onHoverMarket(marketKey!)} onMouseLeave={() => onHoverMarket(null)} className="cursor-pointer">
                <circle cx={market.cx} cy={market.cy} r="18" fill="transparent" />
                {market.status !== 'target' && (
                  <motion.circle cx={market.cx} cy={market.cy} fill="none" stroke={baseColor} strokeWidth="0.5"
                    animate={{ r: [isHQ ? 6 : 4, isHQ ? 16 : 14], opacity: [0.6, 0] }}
                    transition={{ repeat: Infinity, duration: 2.5, delay: idx * 0.2 }} />
                )}
                <motion.circle 
                  cx={market.cx} cy={market.cy} 
                  r={isHovered ? (isHQ ? 7 : 6) : (isHQ ? 4 : market.status === 'target' ? 2.5 : 3)} 
                  fill={baseColor} 
                  filter={isHovered || isHQ || market.status === 'growing' ? `url(#${filterId})` : ""}
                  opacity={market.status === 'target' ? 0.4 : 1}
                />
                <text x={market.cx} y={market.cy - (isHQ ? 16 : 14)} textAnchor="middle" className="text-[7px] font-mono uppercase tracking-widest select-none font-bold" fill={isHovered ? baseColor : market.status === 'target' ? 'rgba(255,255,255,0.4)' : "rgba(255,255,255,0.45)"}>{market.name}</text>
              </g>
            );
          })}
        </svg>

        <AnimatePresence>
          {hoveredData && hoveredData.code !== "in" && hoveredData.id !== "in" && (
            <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 8 }} className="absolute z-50 pointer-events-none" style={{ left: `${(hoveredData.cx / 900) * 100}%`, top: `${(hoveredData.cy / 450) * 100 - 2}%`, transform: "translate(-50%, -100%)" }}>
              <div className="bg-[#0A0A0A]/95 border border-[#22D3EE]/20 backdrop-blur-xl p-4 min-w-[200px] shadow-[0_0_30px_rgba(34,211,238,0.1)]">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2"><span className="text-lg">{hoveredData.flag}</span><span className="text-xs font-serif text-[#F9F6EE] font-semibold">{hoveredData.name}</span></div>
                  <span className={`text-[7px] font-mono tracking-widest px-2 py-0.5 border uppercase ${hoveredData.status === 'growing' ? 'border-[#D4CAA3] text-[#D4CAA3]' : hoveredData.status === 'target' ? 'border-white/40 text-white/40' : 'border-[#22D3EE] text-[#22D3EE]'}`}>{hoveredData.status}</span>
                </div>
                <div className="space-y-2 pt-2 border-t border-white/[0.04]">
                  <div className="text-[8px] font-mono text-zinc-600 uppercase tracking-widest">Supply Capability</div>
                  <p className="text-[10px] font-sans text-zinc-400 leading-relaxed">{hoveredData.exports}</p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

"use client";

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

import { GlobalMarket } from './GlobalTradeMap';

interface MapTooltipProps {
  hoveredData?: GlobalMarket | null;
}

export function MapTooltip({ hoveredData }: MapTooltipProps) {
  return (
    <AnimatePresence>
      {hoveredData && hoveredData.code !== "in" && hoveredData.id !== "in" && (
        <motion.div 
          initial={{ opacity: 0, y: 8 }} 
          animate={{ opacity: 1, y: 0 }} 
          exit={{ opacity: 0, y: 8 }} 
          className="absolute z-50 pointer-events-none" 
          style={{ 
            left: `${(hoveredData.cx / 900) * 100}%`, 
            top: `${(hoveredData.cy / 450) * 100 - 2}%`, 
            transform: "translate(-50%, -100%)" 
          }}
        >
          <div className="bg-[#0A0A0A]/95 border border-[#22D3EE]/20 backdrop-blur-xl p-4 min-w-[200px] shadow-[0_0_30px_rgba(34,211,238,0.1)]">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <span className="text-lg">{hoveredData.flag}</span>
                <span className="text-xs font-serif text-[#F9F6EE] font-semibold">{hoveredData.name}</span>
              </div>
              <span className={`text-[7px] font-mono tracking-widest px-2 py-0.5 border uppercase ${hoveredData.status === 'growing' ? 'border-[#D4CAA3] text-[#D4CAA3]' : hoveredData.status === 'target' ? 'border-white/40 text-white/40' : 'border-[#22D3EE] text-[#22D3EE]'}`}>
                {hoveredData.status}
              </span>
            </div>
            <div className="space-y-2 pt-2 border-t border-white/[0.04]">
              <div className="text-[8px] font-mono text-zinc-600 uppercase tracking-widest">Supply Capability</div>
              <p className="text-[10px] font-sans text-zinc-400 leading-relaxed">{hoveredData.exports}</p>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

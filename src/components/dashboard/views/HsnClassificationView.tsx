'use client';

import React, { useState } from 'react';
import { Cpu, Search } from 'lucide-react';

interface HsnClassificationViewProps {
  clientHasWriteAccess?: boolean;
}

export function HsnClassificationView({ clientHasWriteAccess = true }: HsnClassificationViewProps) {
  const [productDescription, setProductDescription] = useState('');
  const [showResults, setShowResults] = useState(false);

  const handleClassify = () => {
    if (productDescription.trim()) {
      setShowResults(true);
    }
  };

  return (
    <div className="space-y-6 animate-fadeIn max-w-4xl">
      {/* Header */}
      <div className="space-y-2 mb-8">
        <div className="flex items-center gap-2">
          <Cpu className="w-5 h-5 text-amber-500 animate-pulse" />
          <p className="font-mono text-[9px] tracking-[0.25em] text-amber-500 font-black uppercase">Classification Core</p>
        </div>
        <h1 className="font-serif text-3xl text-white font-normal tracking-wide">GRI & HSN Classification Engine</h1>
        <p className="text-zinc-500 font-light text-sm mt-2">Automated product classification using Harmonized System Nomenclature & General Rules of Interpretation</p>
      </div>

      {/* Input Panel */}
      <div className="bg-[#0A0A0C] border border-amber-500/20 rounded-xl p-6">
        <label className="block space-y-3">
          <div className="space-y-1">
            <p className="font-mono text-[9px] tracking-[0.25em] text-amber-400 font-bold uppercase">Product Description Input</p>
            <p className="text-zinc-600 text-xs font-light">Enter raw trade cargo description for automatic HSN code assignment</p>
          </div>
          <textarea
            value={productDescription}
            onChange={(e) => setProductDescription(e.target.value)}
            placeholder="Example: Hand-stitched premium alum-tanned leather cricket balls with synthetic core, packaged in sets of 6..."
            className="w-full bg-black/60 border border-white/10 rounded-lg px-4 py-3.5 text-white placeholder-zinc-600 focus:outline-none focus:border-amber-500/50 transition-colors resize-none h-24 font-sans text-sm"
          />
        </label>

        <button
          onClick={handleClassify}
          disabled={!productDescription.trim()}
          className="w-full mt-4 bg-amber-500/20 hover:bg-amber-500/30 disabled:opacity-50 disabled:cursor-not-allowed border border-amber-500/30 text-amber-400 py-3 rounded-lg font-mono text-[10px] tracking-[0.15em] uppercase transition-colors font-bold flex items-center justify-center gap-2"
        >
          <Search className="w-4 h-4" />
          Classify Product
        </button>
      </div>

      {/* Results Panel */}
      {showResults && (
        <div className="bg-[#0A0A0C] border border-white/5 rounded-xl p-6 space-y-4">
          <div className="space-y-1 mb-4">
            <p className="font-mono text-[9px] tracking-[0.25em] text-amber-400 font-bold uppercase">Classification Results</p>
            <div className="h-px bg-white/5" />
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-black/40 border border-white/5 rounded-lg p-4">
              <p className="text-zinc-600 text-[9px] font-mono tracking-wider uppercase mb-2">HSN Code</p>
              <p className="font-mono text-amber-400 text-lg font-bold">6404.11.10</p>
            </div>

            <div className="bg-black/40 border border-white/5 rounded-lg p-4">
              <p className="text-zinc-600 text-[9px] font-mono tracking-wider uppercase mb-2">Category</p>
              <p className="text-[#D4CAA3] font-medium text-sm">Sports Footwear</p>
            </div>

            <div className="bg-black/40 border border-white/5 rounded-lg p-4">
              <p className="text-zinc-600 text-[9px] font-mono tracking-wider uppercase mb-2">Confidence</p>
              <p className="text-emerald-400 font-bold text-lg">98%</p>
            </div>

            <div className="bg-black/40 border border-white/5 rounded-lg p-4">
              <p className="text-zinc-600 text-[9px] font-mono tracking-wider uppercase mb-2">Tariff Rate</p>
              <p className="text-cyan-400 font-mono font-bold">10%</p>
            </div>
          </div>

          {/* GRI Application */}
          <div className="grid grid-cols-2 gap-4 mt-6 pt-6 border-t border-white/5">
            <div>
              <p className="text-zinc-600 text-[9px] font-mono tracking-wider uppercase mb-2">GRI Rules Applied</p>
              <p className="text-[#D4CAA3] font-mono text-sm">Rule 1 & Rule 6(b)</p>
            </div>
            <div>
              <p className="text-zinc-600 text-[9px] font-mono tracking-wider uppercase mb-2">Duty Classification</p>
              <p className="text-emerald-400 font-mono text-sm">Calculated</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

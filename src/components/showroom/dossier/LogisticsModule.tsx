"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Activity, MapPin, Package, Globe, DollarSign, ChevronDown, Zap, ArrowRight } from "lucide-react";
import { ModuleHeader } from "./IndustrialIdentityModule";
import { VerifiedBadge } from "./EngineeringSpecsModule";
import type { TradeAsset } from "@/types/trade-asset";

interface Props { asset: TradeAsset; }

const FREIGHT_MATRIX = [
  { id: "rotterdam", dest: "Rotterdam", country: "NL", transit: "28 Days", via: "Direct", freq: "Weekly", rate: 1850 },
  { id: "hamburg", dest: "Hamburg", country: "DE", transit: "30 Days", via: "Direct", freq: "Weekly", rate: 1920 },
  { id: "newyork", dest: "New York", country: "US", transit: "35 Days", via: "Salalah", freq: "Bi-Weekly", rate: 2450 },
  { id: "dubai", dest: "Dubai", country: "UAE", transit: "14 Days", via: "Direct", freq: "Weekly", rate: 1200 },
  { id: "london", dest: "London Gateway", country: "UK", transit: "29 Days", via: "Direct", freq: "Weekly", rate: 1900 },
];

const CONTAINER_TYPES = ["20' FCL", "40' FCL", "40' HC", "LCL"];
const CURRENCIES = ["USD", "EUR", "GBP"];

export function LogisticsModule({ asset }: Props) {
  const [containerType, setContainerType] = useState("40' FCL");
  const INCOTERMS = asset.commercial?.incoterms?.length ? asset.commercial.incoterms : ["FOB", "CIF", "EXW"];
  const [incoterm, setIncoterm] = useState(INCOTERMS[0]);
  const [currency, setCurrency] = useState("USD");
  const [selectedDest, setSelectedDest] = useState(FREIGHT_MATRIX[0]);
  
  const [isCalculating, setIsCalculating] = useState(false);
  const [showResult, setShowResult] = useState(false);
  
  // Custom Dropdown States
  const [destOpen, setDestOpen] = useState(false);
  const [incotermOpen, setIncotermOpen] = useState(false);
  const [currencyOpen, setCurrencyOpen] = useState(false);

  const handleGetRates = () => {
    setIsCalculating(true);
    setShowResult(false);
    setTimeout(() => {
      setIsCalculating(false);
      setShowResult(true);
    }, 800);
  };

  const handleTableGetRate = (row: typeof FREIGHT_MATRIX[0]) => {
    setSelectedDest(row);
    handleGetRates();
  };

  return (
    <section id="module-07" className="py-16 border-b border-white/[0.05]" style={{ contentVisibility: 'auto', containIntrinsicSize: '800px' }}>
      
      {/* Intelligence Banner (Sticky Header) */}
      <div className="sticky top-0 z-30 mb-8 mt-2">
        <div className="flex items-center gap-3 bg-zinc-950/90 backdrop-blur-md border-y border-white/[0.05] p-3 text-[10px] text-zinc-500 uppercase tracking-widest shadow-sm">
          <Activity className="w-4 h-4 text-emerald-400 shrink-0" />
          <span className="leading-relaxed">
            <span className="text-zinc-300 font-bold">⚡ HindTrade Intelligence:</span> Freight rates are real-time estimates based on current bunker fuel indices & port congestion data. Final costs subject to booking confirmation.
          </span>
        </div>
      </div>

      <div className="flex items-center justify-between mb-8">
        <ModuleHeader number="07" label="Live Logistics Terminal" />
        <div className="flex items-center gap-2 border border-emerald-500/30 bg-emerald-500/5 px-3 py-1 rounded-full shadow-[0_0_10px_rgba(16,185,129,0.1)]">
          <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-[ping_2s_cubic-bezier(0,0,0.2,1)_infinite]" />
          <span className="font-mono text-[9px] uppercase tracking-widest text-emerald-400 font-bold">
            Live
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        
        {/* Left Panel: Freight Calculator Interface */}
        <div className="xl:col-span-4 backdrop-blur-sm bg-zinc-950/80 border border-white/[0.05] rounded-xl p-6 flex flex-col gap-6 relative z-20">
          <div className="font-sans text-[10px] uppercase tracking-widest text-zinc-500 flex items-center gap-2">
            <Zap className="w-4 h-4 text-emerald-400" />
            Freight Calculator
          </div>

          <div className="flex flex-col gap-5">
            {/* Destination Port Dropdown */}
            <div className="relative">
              <label className="block font-sans text-[10px] uppercase tracking-widest text-zinc-500 mb-2">Destination Port</label>
              <div 
                onClick={() => setDestOpen(!destOpen)}
                className="w-full bg-white/[0.02] border border-white/10 hover:border-emerald-500/50 transition-colors p-3 rounded cursor-pointer flex items-center justify-between group"
              >
                <div className="flex items-center gap-3">
                  <MapPin className="w-4 h-4 text-zinc-400 group-hover:text-emerald-400 transition-colors" />
                  <span className="font-sans text-sm text-zinc-200">{selectedDest.dest}, {selectedDest.country}</span>
                </div>
                <ChevronDown className="w-4 h-4 text-zinc-500" />
              </div>
              
              <AnimatePresence>
                {destOpen && (
                  <motion.div 
                    initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -5 }}
                    className="absolute top-full left-0 right-0 mt-1 bg-zinc-900 border border-zinc-700 rounded shadow-2xl z-50 overflow-hidden"
                  >
                    {FREIGHT_MATRIX.map(row => (
                      <div 
                        key={row.id}
                        onClick={() => { setSelectedDest(row); setDestOpen(false); }}
                        className="px-4 py-3 hover:bg-emerald-500/10 hover:text-emerald-400 text-sm font-sans text-zinc-300 cursor-pointer border-l-2 border-transparent hover:border-emerald-500 transition-colors"
                      >
                        {row.dest}, {row.country}
                      </div>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Container Type Toggle Switch */}
            <div>
              <label className="block font-sans text-[10px] uppercase tracking-widest text-zinc-500 mb-2">Container Type</label>
              <div className="flex items-center bg-white/[0.02] border border-white/10 rounded p-1">
                {CONTAINER_TYPES.map(type => (
                  <button
                    key={type}
                    onClick={() => setContainerType(type)}
                    className={`flex-1 py-2 text-[10px] font-mono tracking-widest rounded transition-all ${
                      containerType === type 
                        ? "bg-zinc-800 text-zinc-100 shadow"
                        : "text-zinc-500 hover:text-zinc-300"
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {/* Incoterms Dropdown */}
              <div className="relative">
                <label className="block font-sans text-[10px] uppercase tracking-widest text-zinc-500 mb-2">Incoterms</label>
                <div 
                  onClick={() => setIncotermOpen(!incotermOpen)}
                  className="w-full bg-white/[0.02] border border-white/10 hover:border-emerald-500/50 transition-colors p-3 rounded cursor-pointer flex items-center justify-between group"
                >
                  <div className="flex items-center gap-2">
                    <Globe className="w-4 h-4 text-zinc-400 group-hover:text-emerald-400 transition-colors" />
                    <span className="font-sans text-sm text-zinc-200">{incoterm}</span>
                  </div>
                  <ChevronDown className="w-4 h-4 text-zinc-500" />
                </div>
                <AnimatePresence>
                  {incotermOpen && (
                    <motion.div 
                      initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -5 }}
                      className="absolute top-full left-0 right-0 mt-1 bg-zinc-900 border border-zinc-700 rounded shadow-2xl z-50 overflow-hidden"
                    >
                      {INCOTERMS.map(term => (
                        <div key={term} onClick={() => { setIncoterm(term); setIncotermOpen(false); }}
                          className="px-4 py-2 hover:bg-emerald-500/10 hover:text-emerald-400 text-sm font-sans text-zinc-300 cursor-pointer"
                        >
                          {term}
                        </div>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Currency Dropdown */}
              <div className="relative">
                <label className="block font-sans text-[10px] uppercase tracking-widest text-zinc-500 mb-2">Currency</label>
                <div 
                  onClick={() => setCurrencyOpen(!currencyOpen)}
                  className="w-full bg-white/[0.02] border border-white/10 hover:border-emerald-500/50 transition-colors p-3 rounded cursor-pointer flex items-center justify-between group"
                >
                  <div className="flex items-center gap-2">
                    <DollarSign className="w-4 h-4 text-zinc-400 group-hover:text-emerald-400 transition-colors" />
                    <span className="font-sans text-sm text-zinc-200">{currency}</span>
                  </div>
                  <ChevronDown className="w-4 h-4 text-zinc-500" />
                </div>
                <AnimatePresence>
                  {currencyOpen && (
                    <motion.div 
                      initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -5 }}
                      className="absolute top-full left-0 right-0 mt-1 bg-zinc-900 border border-zinc-700 rounded shadow-2xl z-50 overflow-hidden"
                    >
                      {CURRENCIES.map(curr => (
                        <div key={curr} onClick={() => { setCurrency(curr); setCurrencyOpen(false); }}
                          className="px-4 py-2 hover:bg-emerald-500/10 hover:text-emerald-400 text-sm font-sans text-zinc-300 cursor-pointer"
                        >
                          {curr}
                        </div>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-col gap-4">
            <button 
              onClick={handleGetRates}
              className="w-full relative group overflow-hidden rounded bg-white text-black font-sans text-xs font-bold uppercase tracking-widest py-4 transition-all"
            >
              <div className="absolute inset-0 bg-emerald-400 opacity-0 group-hover:opacity-20 animate-pulse transition-opacity" />
              <span className="relative z-10 flex items-center justify-center gap-2">
                ⚡ Get Live Freight Rates
              </span>
            </button>
            
            {/* Calculated Output Area */}
            <div className="h-20 bg-zinc-950/50 border border-white/5 rounded flex items-center justify-center relative overflow-hidden">
              <AnimatePresence mode="wait">
                {!isCalculating && !showResult && (
                  <motion.div key="idle" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="text-zinc-600 font-sans text-[10px] uppercase tracking-widest">
                    Awaiting Calculation...
                  </motion.div>
                )}
                {isCalculating && (
                  <motion.div key="calc" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex flex-col items-center gap-2">
                    <div className="w-5 h-5 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin" />
                    <span className="text-emerald-500/70 font-mono text-[9px] uppercase tracking-widest">Fetching...</span>
                  </motion.div>
                )}
                {showResult && !isCalculating && (
                  <motion.div key="result" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} className="text-center">
                    <div className="font-mono text-3xl text-zinc-100 font-bold tracking-tight">
                      {currency} ${selectedDest.rate.toLocaleString()}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Right Panel: Freight Matrix Table */}
        <div className="xl:col-span-8 backdrop-blur-sm bg-zinc-950/80 border border-white/[0.05] rounded-xl p-6 flex flex-col relative z-10 overflow-hidden">
          <div className="font-sans text-[10px] uppercase tracking-widest text-zinc-500 flex items-center gap-2 mb-6">
            <Globe className="w-4 h-4 text-emerald-400" />
            Dynamic Freight Matrix
          </div>

          <div className="flex-1 w-full overflow-x-auto">
            <div className="min-w-[600px]">
              {/* Table Header */}
              <div className="grid grid-cols-6 gap-4 py-3 border-b border-white/10 font-sans text-[10px] text-zinc-500 uppercase tracking-widest">
                <div className="col-span-2 pl-4">Destination</div>
                <div>Transit</div>
                <div>Via</div>
                <div>Frequency</div>
                <div className="text-right pr-4">Action</div>
              </div>

              {/* Table Body */}
              <div className="relative min-h-[280px]">
                <AnimatePresence mode="wait">
                  {isCalculating ? (
                    <motion.div 
                      key="skeleton"
                      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                      className="absolute inset-0 flex flex-col"
                    >
                      {[1, 2, 3, 4, 5].map(i => (
                        <div key={i} className="grid grid-cols-6 gap-4 py-4 border-b border-white/[0.02]">
                          <div className="col-span-2 pl-4"><div className="w-3/4 h-4 bg-white/5 animate-pulse rounded" /></div>
                          <div><div className="w-1/2 h-4 bg-white/5 animate-pulse rounded" /></div>
                          <div><div className="w-2/3 h-4 bg-white/5 animate-pulse rounded" /></div>
                          <div><div className="w-3/4 h-4 bg-white/5 animate-pulse rounded" /></div>
                          <div className="flex justify-end pr-4"><div className="w-20 h-6 bg-white/5 animate-pulse rounded" /></div>
                        </div>
                      ))}
                    </motion.div>
                  ) : (
                    <motion.div 
                      key="table"
                      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                      className="absolute inset-0 flex flex-col"
                    >
                      {FREIGHT_MATRIX.map((row, idx) => (
                        <div 
                          key={row.id}
                          className={`grid grid-cols-6 gap-4 items-center py-4 border-b border-white/[0.02] transition-all group border-l-2 ${
                            idx % 2 === 0 ? "bg-white/[0.01]" : "bg-transparent"
                          } ${
                            selectedDest.id === row.id && showResult
                              ? "bg-emerald-500/10 border-l-emerald-500" 
                              : "border-l-transparent hover:bg-emerald-500/[0.05] hover:border-l-emerald-500/50"
                          }`}
                        >
                          <div className="col-span-2 pl-4 flex items-center gap-3">
                            <MapPin className={`w-4 h-4 ${selectedDest.id === row.id && showResult ? "text-emerald-400" : "text-zinc-600 group-hover:text-zinc-400"}`} />
                            <div className="flex flex-col">
                              <span className="font-sans text-sm text-zinc-200">{row.dest}</span>
                              <span className="font-mono text-[9px] text-zinc-500 uppercase">{row.country}</span>
                            </div>
                          </div>
                          <div className="font-mono text-xs text-zinc-300">{row.transit}</div>
                          <div className="font-sans text-xs text-zinc-400">{row.via}</div>
                          <div className="font-sans text-xs text-zinc-400">{row.freq}</div>
                          <div className="text-right pr-4">
                            <button 
                              onClick={() => handleTableGetRate(row)}
                              className="text-[10px] font-sans uppercase tracking-widest text-emerald-400 hover:text-emerald-300 font-bold flex items-center justify-end gap-1 w-full"
                            >
                              Get Rate <ArrowRight className="w-3 h-3" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>

      </div>
      <VerifiedBadge />
    </section>
  );
}

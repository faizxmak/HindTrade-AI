"use client";

import React, { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { SECTORS, INDUSTRIES } from "@/lib/industries";
import { staggerContainer, staggerItem } from "../animations/stagger";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Search, ChevronDown, Bot, FileText, Check, X } from "lucide-react";
import { useChatStore } from "@/store/chat-store";
import { useRouter } from "next/navigation";
import { RfqTerminal } from "../landing/RfqTerminal";
import AgentEkayanChat from "@/components/showroom/dossier/AgentEkayanChat";

const SHOWROOM_DOSSIER = { name: "HindTrade Global AI", context: "B2B Showroom Grid" } as any;

interface B2BMarketplaceGridProps {
  industryParam: string;
  sectorParam: string | null;
  allAssets: any[];
  onSelectSector: (id: string) => void;
  onBackToIndustries: () => void;
}

export function B2BMarketplaceGrid({
  industryParam,
  sectorParam,
  allAssets,
  onSelectSector,
  onBackToIndustries,
}: B2BMarketplaceGridProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("Recommended");
  const [selectedHsn, setSelectedHsn] = useState<string[]>([]);
  const [isRfqModalOpen, setIsRfqModalOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const { setOpen } = useChatStore();
  const router = useRouter();

  useEffect(() => {
    setMounted(true);
  }, []);

  const toggleHsn = (hsn: string) => {
    setSelectedHsn(prev => prev.includes(hsn) ? prev.filter(h => h !== hsn) : [...prev, hsn]);
  };

  // Get sectors for the left sidebar
  const sectors = SECTORS.filter((s) => s.industryId === industryParam);
  const currentIndustry = INDUSTRIES.find(i => i.id === industryParam) || INDUSTRIES[0];

  // Filter assets for the right grid
  let displayedAssets = allAssets.filter((a) => {
    const matchIndustry = a.industryId === industryParam;
    const matchSector = sectorParam ? a.sectorId === sectorParam : true;
    const matchQuery =
      !searchQuery ||
      (a.name || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
      (a.exportSku || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
      (a.tradeIntelligence?.hsnCode || '').includes(searchQuery);
      
    const matchHsn = selectedHsn.length === 0 || selectedHsn.some(hsn => (a.tradeIntelligence?.hsnCode || '').startsWith(hsn));

    return matchIndustry && matchSector && matchQuery && matchHsn;
  });

  // Sort assets
  displayedAssets.sort((a, b) => {
    if (sortBy === "Price: Low to High") {
      const pa = parseFloat(a.commercial?.priceIndication?.range?.[0] || '0');
      const pb = parseFloat(b.commercial?.priceIndication?.range?.[0] || '0');
      return pa - pb;
    }
    if (sortBy === "Price: High to Low") {
      const pa = parseFloat(a.commercial?.priceIndication?.range?.[0] || '0');
      const pb = parseFloat(b.commercial?.priceIndication?.range?.[0] || '0');
      return pb - pa;
    }
    if (sortBy === "Export Ready Score") {
      const sa = a.tradePassport?.exportReadyScore || 0;
      const sb = b.tradePassport?.exportReadyScore || 0;
      return sb - sa;
    }
    return 0; // Recommended keeps original order
  });

  return (
    <div className="w-full relative z-10 pb-12 bg-transparent" id="b2b-grid">
      <div className="max-w-[1600px] mx-auto px-6">
        
        {/* Breadcrumb / Top Nav */}
        <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-zinc-500 mb-6">
          <button onClick={onBackToIndustries} className="hover:text-white transition-colors">Registry</button>
          <span>/</span>
          <span className="text-zinc-300">{currentIndustry.label}</span>
        </div>

        {/* ── GLOBAL COMMAND BAR ── */}
        <div className="w-full mb-12 flex flex-col md:flex-row gap-4 items-center">
          
          {/* The Long Search Bar */}
          <div className="flex-1 bg-white/[0.02] border border-white/10 rounded-xl lg:rounded-2xl px-6 h-14 lg:h-16 w-full flex items-center gap-3 focus-within:border-white/30 transition-colors">
            <Search className="text-zinc-500 w-5 h-5 shrink-0" />
            <input
              type="text"
              placeholder="Search by SKU, HSN Chapter, or Product Name..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-transparent text-white placeholder:text-zinc-500 text-base lg:text-sm outline-none w-full"
            />
            <div className="shrink-0 bg-white/5 border border-white/10 text-zinc-500 text-[10px] px-2 py-1 rounded-md flex items-center justify-center font-mono tracking-widest hidden sm:flex">
              ⌘K
            </div>
          </div>

          {/* Talk with Agent Ekayan Button */}
          <button 
            onClick={() => setOpen(true)}
            className="h-14 lg:h-16 shrink-0 bg-white/[0.03] border border-white/10 hover:bg-white/[0.08] hover:border-[#D4CAA3]/50 transition-all duration-300 rounded-xl lg:rounded-2xl px-8 flex items-center justify-center gap-3 cursor-pointer w-full md:w-auto"
          >
            <span className="text-white font-medium tracking-wide text-sm">Talk with Agent Ekayan</span>
            <Bot className="w-5 h-5 text-[#D4CAA3]" />
          </button>
          
        </div>

        <div className="flex flex-col lg:flex-row gap-12">
          
          {/* ── LEFT SIDEBAR (Filter Navigation) ── */}
          <aside className="w-full lg:w-[280px] shrink-0 flex flex-col gap-10 lg:sticky lg:top-32 self-start max-h-[calc(100vh-120px)] overflow-y-auto custom-scrollbar pr-2">

            {/* Categories */}
            <div>
              <div className="font-mono text-[10px] uppercase tracking-widest text-zinc-600 mb-4">Categories</div>
              <ul className="flex flex-col">
                <li
                  onClick={() => onSelectSector("")}
                  className={`py-2.5 pl-3 border-l-2 cursor-pointer transition-all duration-300 font-sans text-sm ${
                    !sectorParam ? "border-[#D4CAA3] text-white font-semibold bg-white/[0.03]" : "border-transparent text-zinc-400 font-medium hover:text-zinc-300 hover:border-white/20"
                  }`}
                >
                  All Categories
                </li>
                {sectors.map((sector) => {
                  const isActive = sectorParam === sector.id;
                  const count = allAssets.filter(a => a.industryId === industryParam && a.sectorId === sector.id).length;
                  return (
                    <li
                      key={sector.id}
                      onClick={() => onSelectSector(sector.id)}
                      className={`py-2.5 pl-3 border-l-2 cursor-pointer transition-all duration-300 font-sans text-sm flex justify-between items-center ${
                        isActive ? "border-[#D4CAA3] text-white font-semibold bg-white/[0.03]" : "border-transparent text-zinc-400 font-medium hover:text-zinc-300 hover:border-white/20"
                      }`}
                    >
                      <span>{sector.label}</span>
                      <span className="font-mono text-[9px] text-zinc-600">{count}</span>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Mock HSN Filter (Collapsible Style) */}
            <div className="pt-6 border-t border-white/5">
              <div className="flex justify-between items-center cursor-pointer group">
                <div className="font-mono text-[10px] uppercase tracking-widest text-zinc-600 group-hover:text-zinc-400 transition-colors">HSN Headings (CH. 95)</div>
                <ChevronDown className="w-3 h-3 text-zinc-600" />
              </div>
              <div className="mt-4 flex flex-col gap-3">
                {["9503", "9504", "9505", "9506", "9507", "9508"].map((hsn) => (
                  <label key={hsn} className="flex items-center gap-3 cursor-pointer group" onClick={(e) => { e.preventDefault(); toggleHsn(hsn); }}>
                    <div className={`w-4 h-4 border rounded-sm flex items-center justify-center transition-colors ${selectedHsn.includes(hsn) ? 'border-[#D4CAA3] bg-white/[0.05]' : 'border-white/10 group-hover:border-white/30'}`}>
                      {selectedHsn.includes(hsn) && <Check className="w-3 h-3 text-[#D4CAA3]" />}
                    </div>
                    <span className={`font-mono text-xs transition-colors ${selectedHsn.includes(hsn) ? 'text-white' : 'text-zinc-500 group-hover:text-zinc-300'}`}>HSN {hsn}</span>
                  </label>
                ))}
              </div>
            </div>

          </aside>

          {/* ── MAIN CONTENT AREA (Product Grid) ── */}
          <main className="flex-1 min-w-0 flex flex-col">
            
            {/* Top Marketing Banners */}
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mb-10">
              
              {/* Card 1: The Cluster Focus */}
              <div className="bg-white/[0.02] backdrop-blur-md border border-white/10 rounded-xl p-8 relative overflow-hidden flex flex-col justify-between">
                <div className="relative z-10">
                  <div className="font-mono text-[9px] uppercase tracking-widest text-zinc-500 mb-3">{currentIndustry.label} Cluster</div>
                  <h2 className="font-serif text-2xl text-white font-light mb-3">Direct from the Factory Floor.</h2>
                  <p className="font-sans text-sm text-zinc-400 leading-relaxed max-w-sm">
                    {currentIndustry.tagline}. Source premium {currentIndustry.label.toLowerCase()} directly from verified Indian manufacturers. OEM ready.
                  </p>
                </div>
                <div className="flex items-center gap-3 mt-8 relative z-10">
                  <div className="border border-white/10 bg-white/5 px-3 py-1.5 rounded-full font-sans text-[10px] text-zinc-300 uppercase tracking-wide">100+ Verified Factories</div>
                  <div className="border border-white/10 bg-white/5 px-3 py-1.5 rounded-full font-sans text-[10px] text-zinc-300 uppercase tracking-wide">Custom Tech-Packs</div>
                </div>
                <div className="absolute inset-0 bg-gradient-to-tr from-white/[0.02] to-transparent pointer-events-none" />
              </div>

              {/* Card 2: The Trust Focus */}
              <div className="bg-white/[0.02] backdrop-blur-md border border-white/10 rounded-xl p-8 relative overflow-hidden flex flex-col justify-between">
                <div className="absolute top-[-50%] right-[-10%] w-64 h-64 bg-[#D4CAA3]/10 blur-[80px] rounded-full pointer-events-none" />
                <div className="relative z-10">
                  <div className="font-mono text-[9px] uppercase tracking-widest text-[#D4CAA3] mb-3">Sovereign Escrow</div>
                  <h2 className="font-serif text-2xl text-white font-light mb-3">100% Capital Protection.</h2>
                  <p className="font-sans text-sm text-zinc-400 leading-relaxed max-w-sm">
                    Your funds are held in a neutral escrow and released to the factory only after your goods pass strict Pre-Shipment Inspection (PSI).
                  </p>
                </div>
                <div className="mt-8 relative z-10">
                  <button className="font-sans text-xs text-white hover:text-[#D4CAA3] flex items-center gap-2 transition-colors">
                    Read Escrow Terms <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
              
            </div>

            {/* Header Area */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 pb-6 border-b border-white/5">
              <div>
                <h1 className="font-serif text-4xl md:text-5xl text-white font-light tracking-tight mb-2">{currentIndustry.label}</h1>
                <p className="font-sans text-sm text-zinc-400">Showing {displayedAssets.length} industrial assets and factory-direct SKUs.</p>
              </div>
              
              {/* Sort Dropdown */}
              <div className="relative self-start md:self-auto group">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="appearance-none bg-transparent border border-white/10 text-white/40 text-xs tracking-widest uppercase px-4 py-2 rounded-none outline-none focus:border-[#D4CAA3]/50 cursor-pointer pr-10 hover:border-white/30 hover:bg-white/[0.02] transition-colors"
                  style={{ backgroundImage: 'none' }}
                >
                  <option value="Recommended" style={{ background: '#050505' }}>SORT BY: RECOMMENDED</option>
                  <option value="Price: Low to High" style={{ background: '#050505' }}>SORT BY: PRICE (LOW-HIGH)</option>
                  <option value="Price: High to Low" style={{ background: '#050505' }}>SORT BY: PRICE (HIGH-LOW)</option>
                  <option value="Export Ready Score" style={{ background: '#050505' }}>SORT BY: EXPORT SCORE</option>
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500 pointer-events-none group-hover:text-zinc-300 transition-colors" />
              </div>
            </div>

            {/* The Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {displayedAssets.length === 0 && (
                <div className="col-span-full text-center py-24 border border-white/5 bg-white/[0.01]">
                  <p className="font-mono text-[10px] uppercase tracking-widest text-zinc-500">No assets found matching criteria</p>
                </div>
              )}
              
              {displayedAssets.map((asset, idx) => (
                <Link href={`/showroom/${asset.slug}`} key={asset.id}>
                  <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: Math.min(idx * 0.05, 0.5), ease: [0.25, 1, 0.5, 1] }}
                    className="group flex flex-col h-full border border-white/[0.08] bg-white/[0.02] backdrop-blur-md hover:bg-white/[0.04] hover:border-white/20 transition-all duration-300 cursor-pointer"
                  >
                    {/* Image Container */}
                    <div className="relative w-full aspect-[4/3] bg-[#0A0A0A] overflow-hidden border-b border-white/[0.05] flex items-center justify-center p-6">
                      <Image 
                        src={asset.images?.[0] || asset.heroImage || '/placeholder.png'} 
                        alt={asset.name}
                        fill
                        className="object-contain p-8 group-hover:scale-105 transition-all duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] to-transparent opacity-60 pointer-events-none" />
                    </div>

                    {/* Card Body */}
                    <div className="p-6 flex flex-col flex-1">
                      <div className="flex justify-between items-start mb-3">
                        <span className="font-mono text-[8px] uppercase tracking-widest text-zinc-500">{asset.exportSku}</span>
                        {asset.tradePassport?.exportReadyScore && (
                          <span className="font-mono text-[8px] uppercase tracking-widest text-emerald-500/80 border border-emerald-500/20 px-1.5 py-0.5 rounded-sm">
                            SCORE {asset.tradePassport.exportReadyScore}
                          </span>
                        )}
                      </div>
                      
                      <h3 className="font-sans text-lg font-medium text-white tracking-tight leading-tight mb-2 line-clamp-2 flex-1">
                        {asset.name}
                      </h3>
                      
                      <div className="font-mono text-[9px] uppercase tracking-widest text-zinc-500 mt-2">
                        HSN CODE: <span className="text-zinc-300">{asset.tradeIntelligence?.hsnCode || 'N/A'}</span>
                      </div>
                      <div className="mt-3 inline-flex items-center px-2 py-1 bg-white/[0.03] border border-white/10 rounded-sm">
                        <span className="font-mono text-[8.5px] uppercase tracking-widest text-zinc-400">
                          [OEM/Customization Available]
                        </span>
                      </div>
                    </div>

                    {/* Card Footer */}
                    <div className="px-6 py-4 border-t border-white/[0.05] flex justify-between items-center bg-black/20 group-hover:bg-white/[0.02] transition-colors">
                      <div className="flex gap-6">
                        <div className="flex flex-col">
                          <span className="font-mono text-[8px] uppercase tracking-widest text-zinc-600 mb-0.5">MOQ</span>
                          <span className="font-sans text-xs text-zinc-300">{asset.commercial?.moq || 'N/A'} {asset.commercial?.moqUnit}</span>
                        </div>
                        <div className="flex flex-col">
                          <span className="font-mono text-[8px] uppercase tracking-widest text-zinc-600 mb-0.5">FOB PRICE</span>
                          <span className="font-sans text-xs text-zinc-300 font-medium">
                            {asset.commercial?.priceIndication?.currency || 'USD'} {asset.commercial?.priceIndication?.range?.[0] || '0'} - {asset.commercial?.priceIndication?.range?.[1] || '0'}
                          </span>
                        </div>
                      </div>
                      
                      <div className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center text-zinc-500 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 group-hover:border-white/30 group-hover:text-white transition-all duration-300">
                        <ArrowRight className="w-3.5 h-3.5" />
                      </div>
                    </div>
                  </motion.div>
                </Link>
              ))}

              {/* Custom RFQ CTA Block */}
              <div className="col-span-1 md:col-span-2 xl:col-span-3 bg-white/[0.02] border border-dashed border-white/20 rounded-2xl p-8 lg:p-12 flex flex-col lg:flex-row items-center justify-between gap-8 mt-12">
                <div className="flex-1">
                  <h3 className="font-serif text-2xl lg:text-3xl text-white mb-2">Didn't find your exact specifications?</h3>
                  <p className="font-sans text-zinc-400 text-sm lg:text-base max-w-xl">
                    Upload your tech-pack, spec sheet, or demand requirements. Or, simply tell our AI Sourcing Agent Ekayan what you need, and we will match you with a verified manufacturing node within 24 hours.
                  </p>
                </div>
                <div className="flex flex-col sm:flex-row gap-4 shrink-0">
                  <button 
                    onClick={() => setOpen(true)}
                    className="bg-[#D4CAA3] text-black font-medium tracking-wide px-6 py-4 rounded-full hover:bg-white transition-colors flex items-center justify-center gap-2"
                  >
                    <Bot className="w-4 h-4" /> Tell Agent Ekayan
                  </button>
                  <button 
                    onClick={() => setIsRfqModalOpen(true)}
                    className="bg-white/5 border border-white/20 text-white font-medium tracking-wide px-6 py-4 rounded-full hover:bg-white/10 hover:border-white/30 transition-colors flex items-center justify-center gap-2"
                  >
                    <FileText className="w-4 h-4" /> Submit RFQ Form
                  </button>
                </div>
              </div>

            </div>

          </main>
        </div>
      </div>

      {/* RFQ Form Modal */}
      {mounted && createPortal(
        <AnimatePresence>
          {isRfqModalOpen && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[9999] flex items-center justify-center p-4 sm:p-6 lg:p-12 bg-black/90 backdrop-blur-md"
            >
              <div className="relative w-full max-w-[1400px] max-h-[90vh] overflow-y-auto bg-[#050505] border border-white/10 rounded-2xl custom-scrollbar shadow-2xl">
                <button 
                  onClick={() => setIsRfqModalOpen(false)}
                  className="absolute top-6 right-6 z-50 p-2 bg-white/5 hover:bg-white/10 rounded-full transition-colors border border-white/10"
                >
                  <X className="w-5 h-5 text-zinc-400 hover:text-white" />
                </button>
                
                {/* Inject the exact RFQ Terminal Component */}
                <div className="transform scale-[0.85] lg:scale-90 origin-top mt-10">
                  <RfqTerminal />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body
      )}

      {/* Global Ekayan Chat Widget Mount */}
      <AgentEkayanChat dossierData={SHOWROOM_DOSSIER} autoOpen={false} />

    </div>
  );
}

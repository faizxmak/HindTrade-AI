"use client";

import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { INDUSTRIES, SECTORS, getSectorsByIndustry } from "@/lib/industries";
import { TRADE_ASSETS } from "@/lib/showroom-products";
import { staggerContainer } from "../animations/stagger";
import Image from "next/image";
import { IndustryCard } from "./IndustryCard";
import { SectorCard } from "./SectorCard";
import { AssetCard } from "./AssetCard";
import { RegistryHeader } from "./RegistryHeader";

interface RegistryGridProps {
  industryParam: string | null;
  sectorParam: string | null;
  onSelectIndustry: (id: string) => void;
  onSelectSector: (id: string) => void;
  onBackToIndustries: () => void;
  onBackToSectors: () => void;
}

// ── SECTOR ICON MAP ─────────────────────────────────────────────────────────────
const SECTOR_ICONS: Record<string, string> = {
  "ball-sports": "⚽",
  "cricket-equipment": "🏏",
  "protective-equipment": "🥊",
  "outdoor-equipment": "⛺",
  "racket-sports": "🏸",
};

const SECTOR_HSN_MAP: Record<string, string[]> = {
  "ball-sports": ["95066210"],
  "cricket-equipment": ["95069920", "42032110"],
  "protective-equipment": ["95069920", "42032110"],
  "outdoor-equipment": ["95069990"],
  "racket-sports": ["95069910"],
};

// ── SEARCH + HSN FILTER BAR ─────────────────────────────────────────────────────
function SectorSearchBar({
  query,
  onQuery,
  hsnFilter,
  onHsnFilter,
  allHsnCodes,
}: {
  query: string;
  onQuery: (q: string) => void;
  hsnFilter: string;
  onHsnFilter: (h: string) => void;
  allHsnCodes: string[];
}) {
  return (
    <div className="flex flex-col md:flex-row gap-4 mb-10 px-6 max-w-7xl mx-auto">
      {/* Search */}
      <div className="relative flex items-center flex-1 border border-white/[0.08] bg-white/[0.02] backdrop-blur-sm rounded-none px-4 h-12 group focus-within:border-white/30 transition-all duration-300">
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="shrink-0 mr-3 text-white/30 group-focus-within:text-white/60 transition-colors">
          <circle cx="6" cy="6" r="4.5" stroke="currentColor" strokeWidth="1" />
          <path d="M10 10L13 13" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
        </svg>
        <input
          type="text"
          value={query}
          onChange={(e) => onQuery(e.target.value)}
          placeholder="SEARCH PRODUCT SECTORS, CATEGORIES..."
          className="w-full bg-transparent outline-none text-white/80 placeholder:text-white/20"
          style={{ fontFamily: "var(--font-space-mono)", fontSize: "10px", letterSpacing: "0.12em" }}
        />
        {query && (
          <button onClick={() => onQuery("")} className="text-white/30 hover:text-white/60 ml-2 text-sm transition-colors">×</button>
        )}
        <span className="ml-4 shrink-0 font-mono text-[8px] text-white/20 tracking-widest border border-white/10 px-1.5 py-0.5 hidden md:block">/</span>
      </div>

      {/* HSN Code Filter */}
      <div className="relative border border-white/[0.08] bg-white/[0.02] backdrop-blur-sm rounded-none h-12 focus-within:border-white/30 transition-all duration-300">
        <select
          value={hsnFilter}
          onChange={(e) => onHsnFilter(e.target.value)}
          className="h-full bg-transparent outline-none text-white/70 pl-4 pr-10 appearance-none cursor-pointer w-full"
          style={{ fontFamily: "var(--font-space-mono)", fontSize: "9px", letterSpacing: "0.15em" }}
        >
          <option value="" style={{ background: "#0a0a0a" }}>ALL HSN CHAPTERS</option>
          {allHsnCodes.map((hsn) => (
            <option key={hsn} value={hsn} style={{ background: "#0a0a0a" }}>
              HSN {hsn}
            </option>
          ))}
        </select>
        <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-white/30 text-xs">↓</div>
      </div>
    </div>
  );
}

// ── ASSET SEARCH BAR ─────────────────────────────────────────────────────────────
function AssetSearchBar({
  query,
  onQuery,
  hsnFilter,
  onHsnFilter,
  allHsn,
  count,
}: {
  query: string;
  onQuery: (q: string) => void;
  hsnFilter: string;
  onHsnFilter: (h: string) => void;
  allHsn: string[];
  count: number;
}) {
  return (
    <div className="flex flex-col md:flex-row gap-4 mb-10 px-6 max-w-7xl mx-auto items-center">
      <div className="relative flex items-center flex-1 border border-white/[0.08] bg-white/[0.02] backdrop-blur-sm px-4 h-12 group focus-within:border-emerald-500/40 transition-all duration-300">
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="shrink-0 mr-3 text-white/30 group-focus-within:text-emerald-400/60 transition-colors">
          <circle cx="6" cy="6" r="4.5" stroke="currentColor" strokeWidth="1" />
          <path d="M10 10L13 13" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
        </svg>
        <input
          type="text"
          value={query}
          onChange={(e) => onQuery(e.target.value)}
          placeholder="SEARCH PRODUCTS, SKU, HSN..."
          className="w-full bg-transparent outline-none text-white/80 placeholder:text-white/20"
          style={{ fontFamily: "var(--font-space-mono)", fontSize: "10px", letterSpacing: "0.12em" }}
        />
        {query && (
          <button onClick={() => onQuery("")} className="text-white/30 hover:text-white/60 ml-2 text-sm">×</button>
        )}
      </div>
      {allHsn.length > 1 && (
        <div className="relative border border-white/[0.08] bg-white/[0.02] backdrop-blur-sm h-12 focus-within:border-emerald-500/40 transition-all duration-300">
          <select
            value={hsnFilter}
            onChange={(e) => onHsnFilter(e.target.value)}
            className="h-full bg-transparent outline-none text-white/70 pl-4 pr-10 appearance-none cursor-pointer w-full"
            style={{ fontFamily: "var(--font-space-mono)", fontSize: "9px", letterSpacing: "0.15em" }}
          >
            <option value="" style={{ background: "#0a0a0a" }}>ALL HSN CODES</option>
            {allHsn.map((h) => (
              <option key={h} value={h} style={{ background: "#0a0a0a" }}>HSN {h}</option>
            ))}
          </select>
          <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-white/30 text-xs">↓</div>
        </div>
      )}
      <span style={{ fontFamily: "var(--font-space-mono)", fontSize: "9px", letterSpacing: "0.15em", color: "rgba(255,255,255,0.20)" }} className="shrink-0">
        {count} ASSET{count !== 1 ? "S" : ""}
      </span>
    </div>
  );
}

export function RegistryGrid({
  industryParam,
  sectorParam,
  onSelectIndustry,
  onSelectSector,
  onBackToIndustries,
  onBackToSectors,
}: RegistryGridProps) {
  const level = sectorParam ? "assets" : industryParam ? "sectors" : "industries";

  const [sectorQuery, setSectorQuery] = useState("");
  const [sectorHsn, setSectorHsn] = useState("");
  const [assetQuery, setAssetQuery] = useState("");
  const [assetHsn, setAssetHsn] = useState("");

  return (
    <div className="w-full relative z-10 py-24 border-b border-zinc-800/50" id="registry-grid">
      <AnimatePresence mode="wait">
        {level === "industries" && (
          <motion.div key="industries">
            <RegistryHeader
              title="Explore the Registry"
              subtitle="Verified Network"
              contextLabel="Select an industrial node to begin"
            />
            <motion.div variants={staggerContainer} initial="initial" animate="animate" className="grid grid-cols-1 md:grid-cols-12 gap-6 px-6 max-w-7xl mx-auto">
              
              {/* Card 1: Wood Handcraft */}
              <motion.div 
                className="col-span-1 md:col-span-12 relative overflow-hidden rounded-2xl border border-white/5 group h-96 cursor-pointer transition-all duration-700 hover:border-white/20 hover:shadow-[0_0_60px_rgba(255,255,255,0.12)]"
                onClick={() => onSelectIndustry("wood-handcraft")}
                whileHover={{ y: -5 }}
              >
                <div 
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-105"
                  style={{ backgroundImage: `url('https://www.legrandsiecle.com/img/cms/683ee4f6938a9.jpg')` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/80 to-transparent" />
                
                <div className="absolute top-6 right-6 md:top-10 md:right-10 z-20 pointer-events-none flex items-center gap-1 md:gap-3">
                  <div className="hidden md:flex items-center">
                    <div className="w-8 h-[1px] bg-white/30" />
                    <span className="font-mono text-[9px] uppercase tracking-[0.4em] text-white/60 px-3">ARCHIVE 1931</span>
                    <div className="w-16 h-[1px] bg-gradient-to-r from-white/30 to-transparent" />
                  </div>
                  <div className="relative flex items-center justify-center">
                    <div className="absolute inset-0 rounded-full bg-white/20 blur-3xl" />
                    <div className="relative w-28 h-28 md:w-48 md:h-48 rounded-full p-[2px] bg-gradient-to-bl from-white/40 via-white/5 to-transparent shadow-[0_0_50px_rgba(255,255,255,0.15)]">
                      <div className="w-full h-full rounded-full overflow-hidden border border-[#050505]/60 relative">
                        <Image 
                          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRu2opm1THaPK85B1vrJ4SiSHx3LABKjsQX822Vbqw7TXlZKvr-kVzLqbjU&s=10"
                          alt="Heritage 1931"
                          fill
                          loading="lazy"
                          className="object-cover mix-blend-luminosity opacity-80"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="relative z-10 w-full h-full flex flex-col justify-between p-8 md:p-12">
                  <div className="flex justify-between items-start">
                    <div className="font-mono text-[10px] tracking-widest uppercase text-zinc-400">NODE: VILLAGE MOHIWAL</div>
                    <div className="font-mono text-[10px] tracking-widest uppercase text-zinc-400">DIR: KRISHAN KAUR</div>
                  </div>
                  <div>
                    <h3 className="text-3xl md:text-5xl text-white font-serif font-light mb-3">Wood Handcraft & Home Decor</h3>
                    <p className="text-sm text-zinc-400 font-sans max-w-2xl leading-relaxed">
                      Heritage woodwork and premium home decor exported globally. Verifiable traceability from timber to final product. Hand-carved by multi-generational artisans.
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* Card 2: Sports Goods */}
              <motion.div 
                className="col-span-1 md:col-span-6 relative overflow-hidden rounded-2xl border border-white/5 group h-80 cursor-pointer transition-all duration-700 hover:border-white/20 hover:shadow-[0_0_60px_rgba(255,255,255,0.12)]"
                onClick={() => onSelectIndustry("sports-goods")}
                whileHover={{ y: -5 }}
              >
                <div 
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-105"
                  style={{ backgroundImage: `url('/showroom/assets/sports_goods.png')` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/80 to-transparent" />
                
                <div className="absolute top-6 right-6 z-20 pointer-events-none flex items-center gap-1 md:gap-3">
                  <div className="hidden md:flex items-center">
                    <div className="w-8 h-[1px] bg-white/30" />
                    <span className="font-mono text-[9px] uppercase tracking-[0.4em] text-white/60 px-3">LEGACY 1905</span>
                    <div className="w-16 h-[1px] bg-gradient-to-r from-white/30 to-transparent" />
                  </div>
                  <div className="relative flex items-center justify-center">
                    <div className="absolute inset-0 rounded-full bg-white/20 blur-3xl" />
                    <div className="relative w-20 h-20 md:w-28 md:h-28 rounded-full p-[2px] bg-gradient-to-bl from-white/40 via-white/5 to-transparent shadow-[0_0_40px_rgba(255,255,255,0.15)]">
                      <div className="w-full h-full rounded-full overflow-hidden border border-[#050505]/60 relative">
                        <Image 
                          src="https://give.do/blog/wp-content/uploads/2026/08/Dhyan-Chand.jpg"
                          alt="Legacy 1905"
                          fill
                          loading="lazy"
                          className="object-cover mix-blend-luminosity opacity-80"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="relative z-10 w-full h-full flex flex-col justify-between p-8">
                  <div className="font-mono text-[10px] tracking-widest uppercase text-zinc-400">NODE: JALANDHAR & MEERUT</div>
                  <div>
                    <h3 className="text-3xl md:text-4xl text-white font-serif font-light mb-2">Sports Goods</h3>
                    <p className="text-sm text-zinc-400 font-sans">
                      Jalandhar & Meerut Manufacturing Cluster — Global Export Leader for FIFA, ITF, & ICC grade equipment.
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* Card 3: Textiles */}
              <motion.div 
                className="col-span-1 md:col-span-6 relative overflow-hidden rounded-2xl border border-white/5 group h-80 cursor-pointer transition-all duration-700 hover:border-white/20 hover:shadow-[0_0_60px_rgba(255,255,255,0.12)]"
                onClick={() => onSelectIndustry("textiles-apparel")}
                whileHover={{ y: -5 }}
              >
                <div 
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-105"
                  style={{ backgroundImage: `url('https://media.istockphoto.com/id/1204426375/vector/antique-photograph-of-the-british-empire-lancashire-cotton-mill.jpg?s=612x612&w=0&k=20&c=VYFw8NfUyHk00K7SPtrIQNzo2ZP38y7HNFL9VrSPw3Y=')` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/80 to-transparent" />
                <div className="relative z-10 w-full h-full flex flex-col justify-between p-8">
                  <div className="font-mono text-[10px] tracking-widest uppercase text-zinc-400">NODE: LUDHIANA KNITWEAR</div>
                  <div>
                    <h3 className="text-3xl md:text-4xl text-white font-serif font-light mb-2">Textiles & Apparel</h3>
                    <p className="text-sm text-zinc-400 font-sans">
                      Ludhiana Knitwear Cluster — Integrated Fiber-to-Fashion ecosystem supporting high-volume OEKO-TEX certified output.
                    </p>
                  </div>
                </div>
              </motion.div>

            </motion.div>
          </motion.div>
        )}

        {level === "sectors" && industryParam && (
          <motion.div key="sectors">
            {(() => {
              const industry = INDUSTRIES.find((i) => i.id === industryParam);
              const sectors = getSectorsByIndustry(industryParam);
              if (!industry) return null;

              // Collect all unique HSN codes for this industry's sectors
              const allHsnCodes = Array.from(new Set(
                sectors.flatMap(s => SECTOR_HSN_MAP[s.id] || s.hsnChapters)
              ));

              // Filter sectors by search query and HSN
              const filtered = sectors.filter(s => {
                const matchQuery = !sectorQuery || 
                  s.label.toLowerCase().includes(sectorQuery.toLowerCase()) ||
                  s.description.toLowerCase().includes(sectorQuery.toLowerCase());
                const matchHsn = !sectorHsn ||
                  (SECTOR_HSN_MAP[s.id] || []).includes(sectorHsn) ||
                  s.hsnChapters.some(h => h.replace(".", "") === sectorHsn.substring(0, 4));
                return matchQuery && matchHsn;
              });

              return (
                <>
                  <RegistryHeader
                    title={industry.label}
                    subtitle="Industrial Sectors"
                    contextLabel={`02 // ${industry.label.toUpperCase()} SECTORS`}
                    onBack={onBackToIndustries}
                  />

                  {/* Search + HSN Filter */}
                  <SectorSearchBar
                    query={sectorQuery}
                    onQuery={setSectorQuery}
                    hsnFilter={sectorHsn}
                    onHsnFilter={setSectorHsn}
                    allHsnCodes={allHsnCodes}
                  />

                  {/* B2B Marketplace Stats Bar */}
                  <div className="flex gap-8 px-6 max-w-7xl mx-auto mb-8">
                    <div className="flex flex-col gap-1">
                      <span style={{ fontFamily: "var(--font-space-mono)", fontSize: "8px", letterSpacing: "0.2em", color: "rgba(255,255,255,0.3)" }}>ACTIVE SECTORS</span>
                      <span style={{ fontFamily: "var(--font-space-mono)", fontSize: "16px", color: "rgba(255,255,255,0.8)" }}>{sectors.filter(s => s.assetCount > 0).length} / {sectors.length}</span>
                    </div>
                    <div className="w-px h-full bg-white/[0.06]" />
                    <div className="flex flex-col gap-1">
                      <span style={{ fontFamily: "var(--font-space-mono)", fontSize: "8px", letterSpacing: "0.2em", color: "rgba(255,255,255,0.3)" }}>TOTAL ASSETS</span>
                      <span style={{ fontFamily: "var(--font-space-mono)", fontSize: "16px", color: "rgba(255,255,255,0.8)" }}>{sectors.reduce((a, s) => a + s.assetCount, 0)}</span>
                    </div>
                    <div className="w-px h-full bg-white/[0.06]" />
                    <div className="flex flex-col gap-1">
                      <span style={{ fontFamily: "var(--font-space-mono)", fontSize: "8px", letterSpacing: "0.2em", color: "rgba(255,255,255,0.3)" }}>EXPORT VALUE</span>
                      <span style={{ fontFamily: "var(--font-space-mono)", fontSize: "16px", color: "rgba(255,255,255,0.8)" }}>${industry.exportValueBnUsd}Bn</span>
                    </div>
                  </div>

                  <motion.div variants={staggerContainer} initial="initial" animate="animate" className="space-y-0">
                    {filtered.length === 0 && (
                      <div className="text-center py-20 font-mono text-[10px] text-white/20 tracking-widest">NO SECTORS MATCH YOUR FILTER</div>
                    )}
                    {filtered.map((sector, idx) => (
                      <SectorCard
                        key={sector.id}
                        id={sector.id}
                        label={sector.label}
                        description={sector.description}
                        assetCount={sector.assetCount}
                        hsnChapters={SECTOR_HSN_MAP[sector.id] || sector.hsnChapters}
                        index={idx}
                        hasAssets={sector.assetCount > 0}
                        onSelect={onSelectSector}
                        icon={SECTOR_ICONS[sector.id]}
                      />
                    ))}
                  </motion.div>
                </>
              );
            })()}
          </motion.div>
        )}

        {level === "assets" && industryParam && sectorParam && (
          <motion.div key="assets">
            {(() => {
              const industry = INDUSTRIES.find((i) => i.id === industryParam);
              const sector = SECTORS.find((s) => s.id === sectorParam);
              const assets = TRADE_ASSETS.filter((a) => a.industryId === industryParam && a.sectorId === sectorParam);
              if (!industry || !sector) return null;

              // Collect unique HSN codes in this sector's assets
              const allHsn = Array.from(new Set(assets.map(a => a.tradeIntelligence.hsnCode)));

              // Filter assets
              const filtered = assets.filter(a => {
                const q = assetQuery.toLowerCase();
                const matchQ = !q || 
                  a.name.toLowerCase().includes(q) ||
                  a.exportSku.toLowerCase().includes(q) ||
                  a.productFamily?.toLowerCase().includes(q) ||
                  a.tradeIntelligence.hsnCode.includes(q);
                const matchHsn = !assetHsn || a.tradeIntelligence.hsnCode === assetHsn;
                return matchQ && matchHsn;
              });

              return (
                <>
                  <RegistryHeader
                    title={sector.label}
                    subtitle="Asset Registry"
                    contextLabel={`03 // TRADE ASSETS — ${sector.label.toUpperCase()}`}
                    onBack={onBackToSectors}
                  />

                  {/* Search + HSN filter at asset level */}
                  <AssetSearchBar
                    query={assetQuery}
                    onQuery={setAssetQuery}
                    hsnFilter={assetHsn}
                    onHsnFilter={setAssetHsn}
                    allHsn={allHsn}
                    count={filtered.length}
                  />

                  <motion.div variants={staggerContainer} initial="initial" animate="animate" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 px-6 max-w-7xl mx-auto">
                    {filtered.length === 0 && (
                      <div className="col-span-3 text-center py-20 font-mono text-[10px] text-white/20 tracking-widest">NO PRODUCTS MATCH YOUR SEARCH</div>
                    )}
                    {filtered.map((asset) => (
                      <AssetCard
                        key={asset.id}
                        id={asset.id}
                        slug={asset.slug}
                        name={asset.name}
                        subtitle={asset.subtitle}
                        heroImage={asset.heroImage}
                        exportSku={asset.exportSku}
                        productFamily={asset.productFamily}
                        exportReadyScore={asset.tradePassport.exportReadyScore}
                        hsnCode={asset.tradeIntelligence.hsnCode}
                      />
                    ))}
                  </motion.div>
                </>
              );
            })()}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

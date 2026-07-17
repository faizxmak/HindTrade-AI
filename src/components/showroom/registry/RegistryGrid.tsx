"use client";

import React, { useState, useMemo, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { INDUSTRIES, SECTORS, getSectorsByIndustry } from "@/lib/industries";
import { TRADE_ASSETS } from "@/lib/showroom-products";
import { fetchAllProducts } from "@/lib/services/inventory.service";
import { staggerContainer } from "../animations/stagger";
import Image from "next/image";
import { IndustryCard } from "./IndustryCard";
import { SectorCard } from "./SectorCard";
import { AssetCard } from "./AssetCard";
import { RegistryHeader } from "./RegistryHeader";
import { B2BMarketplaceGrid } from "./B2BMarketplaceGrid";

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
  
  const [dbAssets, setDbAssets] = useState<any[]>([]);

  useEffect(() => {
    fetchAllProducts().then(setDbAssets);
  }, []);

  const allAssets = useMemo(() => {
    const combined = [...TRADE_ASSETS, ...dbAssets];
    return Array.from(new Map(combined.map(a => [a.slug, a])).values());
  }, [dbAssets]);

  // Intercept the render for the new B2B Layout for targeted industries
  if (["sports-goods", "textiles-apparel", "wood-handcraft"].includes(industryParam || "")) {
    return (
      <B2BMarketplaceGrid
        industryParam={industryParam!}
        sectorParam={sectorParam}
        allAssets={allAssets}
        onSelectSector={onSelectSector}
        onBackToIndustries={onBackToIndustries}
      />
    );
  }

  return (
    <div className="w-full relative z-10 py-24" id="registry-grid">
      <AnimatePresence mode="wait">
        {level === "industries" && (
          <motion.div key="industries" className="w-full">
            <div className="px-6 lg:px-12 max-w-[1600px] mx-auto text-center md:text-left">
              <RegistryHeader
                title="Explore the Registry"
                subtitle="Verified Network"
                contextLabel="Select an industrial node to begin"
              />
            </div>
            
            <motion.div variants={staggerContainer} initial="initial" animate="animate" className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 w-full mt-12 px-6 lg:px-12 max-w-[1600px] mx-auto">
              
              {/* Card 1: Wood Handcraft */}
              <motion.div 
                className="col-span-1 md:col-span-2 lg:col-span-1 relative overflow-hidden rounded-2xl border border-white/10 group aspect-[4/3] md:aspect-[21/9] lg:aspect-video cursor-pointer transition-all duration-700 hover:border-white/30"
                onClick={() => onSelectIndustry("wood-handcraft")}
              >
                <div 
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-105"
                  style={{ backgroundImage: `url('https://www.legrandsiecle.com/img/cms/683ee4f6938a9.jpg')` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent pointer-events-none" />
                
                <div className="relative z-10 w-full h-full flex flex-col justify-end p-8 md:p-12">
                  <h3 className="text-3xl lg:text-4xl text-white font-serif mb-3">Wood Handcraft & Home Decor</h3>
                  <p className="text-sm lg:text-base text-zinc-300 max-w-2xl line-clamp-2 mb-4">
                    Heritage woodwork and premium home decor exported globally. Verifiable traceability from timber to final product. Hand-carved by multi-generational artisans.
                  </p>
                  <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500 text-emerald-400 font-mono text-xs uppercase tracking-widest">
                    <span>Explore Category</span>
                    <span>→</span>
                  </div>
                </div>
              </motion.div>

              {/* Card 2: Sports Goods */}
              <motion.div 
                className="col-span-1 relative overflow-hidden rounded-2xl border border-white/10 group aspect-[4/3] md:aspect-[21/9] lg:aspect-video cursor-pointer transition-all duration-700 hover:border-white/30"
                onClick={() => onSelectIndustry("sports-goods")}
              >
                <div 
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-105"
                  style={{ backgroundImage: `url('/showroom/assets/sports_goods.png')` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent pointer-events-none" />
                
                <div className="relative z-10 w-full h-full flex flex-col justify-end p-8 md:p-12">
                  <h3 className="text-3xl lg:text-4xl text-white font-serif mb-3">Sports Goods</h3>
                  <p className="text-sm lg:text-base text-zinc-300 max-w-2xl line-clamp-2 mb-4">
                    Jalandhar & Meerut Manufacturing Cluster — Global Export Leader for FIFA, ITF, & ICC grade equipment.
                  </p>
                  <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500 text-emerald-400 font-mono text-xs uppercase tracking-widest">
                    <span>Explore Category</span>
                    <span>→</span>
                  </div>
                </div>
              </motion.div>

              {/* Card 3: Textiles */}
              <motion.div 
                className="col-span-1 relative overflow-hidden rounded-2xl border border-white/10 group aspect-[4/3] md:aspect-[21/9] lg:aspect-video cursor-pointer transition-all duration-700 hover:border-white/30"
                onClick={() => onSelectIndustry("textiles-apparel")}
              >
                <div 
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-105"
                  style={{ backgroundImage: `url('https://media.istockphoto.com/id/1204426375/vector/antique-photograph-of-the-british-empire-lancashire-cotton-mill.jpg?s=612x612&w=0&k=20&c=VYFw8NfUyHk00K7SPtrIQNzo2ZP38y7HNFL9VrSPw3Y=')` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent pointer-events-none" />
                
                <div className="relative z-10 w-full h-full flex flex-col justify-end p-8 md:p-12">
                  <h3 className="text-3xl lg:text-4xl text-white font-serif mb-3">Textiles & Apparel</h3>
                  <p className="text-sm lg:text-base text-zinc-300 max-w-2xl line-clamp-2 mb-4">
                    Ludhiana Knitwear Cluster — Integrated Fiber-to-Fashion ecosystem supporting high-volume OEKO-TEX certified output.
                  </p>
                  <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500 text-emerald-400 font-mono text-xs uppercase tracking-widest">
                    <span>Explore Category</span>
                    <span>→</span>
                  </div>
                </div>
              </motion.div>

              {/* Card 4: Custom Sourcing */}
              <motion.div 
                className="col-span-1 relative overflow-hidden rounded-2xl border border-dashed border-white/20 group aspect-[4/3] md:aspect-[21/9] lg:aspect-video cursor-pointer transition-all duration-700 hover:border-white/50 bg-[#050505]/40"
                onClick={() => {
                  const el = document.getElementById("rfq-terminal");
                  if (el) el.scrollIntoView({ behavior: "smooth" });
                  else window.location.href = "/";
                }}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent pointer-events-none" />
                
                <div className="relative z-10 w-full h-full flex flex-col justify-end p-8 md:p-12 text-center md:text-left items-center md:items-start">
                  <h3 className="text-3xl lg:text-4xl text-[#D4CAA3] font-serif mb-3">Custom Sourcing</h3>
                  <p className="text-sm lg:text-base text-zinc-300 max-w-2xl line-clamp-2 mb-4">
                    Any Product. Any Spec. We find it. Leverage our AI Agent Ekayan to instantly match your bespoke requirements with our verified factory network.
                  </p>
                  <div className="flex items-center gap-2 opacity-100 md:opacity-0 group-hover:opacity-100 transition-opacity duration-500 text-emerald-400 font-mono text-xs uppercase tracking-widest">
                    <span>Open RFQ Terminal</span>
                    <span>→</span>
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
                      <span style={{ fontFamily: "var(--font-space-mono)", fontSize: "16px", color: "rgba(255,255,255,0.8)" }}>{sectors.reduce((a, s) => a + s.assetCount, 0) + dbAssets.length}</span>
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
                    {filtered.map((sector, idx) => {
                      const dynamicAssetCount = allAssets.filter(a => a.industryId === industryParam && a.sectorId === sector.id).length;
                      return (
                        <SectorCard
                          key={sector.id}
                          id={sector.id}
                          label={sector.label}
                          description={sector.description}
                          assetCount={dynamicAssetCount}
                          hsnChapters={SECTOR_HSN_MAP[sector.id] || sector.hsnChapters}
                          index={idx}
                          hasAssets={dynamicAssetCount > 0}
                          onSelect={onSelectSector}
                          icon={SECTOR_ICONS[sector.id]}
                        />
                      );
                    })}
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
              const assets = allAssets.filter((a) => a.industryId === industryParam && a.sectorId === sectorParam);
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

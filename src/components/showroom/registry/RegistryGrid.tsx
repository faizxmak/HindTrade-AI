"use client";

import React from "react";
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

export function RegistryGrid({
  industryParam,
  sectorParam,
  onSelectIndustry,
  onSelectSector,
  onBackToIndustries,
  onBackToSectors,
}: RegistryGridProps) {
  const level = sectorParam ? "assets" : industryParam ? "sectors" : "industries";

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
                
                {/* Vintage 1931 Heritage Flowing Element */}
                <div className="absolute top-6 right-6 md:top-10 md:right-10 z-20 pointer-events-none flex items-center gap-1 md:gap-3">
                  
                  {/* Futuristic description with through-line */}
                  <div className="hidden md:flex items-center">
                    <div className="w-8 h-[1px] bg-white/30" />
                    <span className="font-mono text-[9px] uppercase tracking-[0.4em] text-white/60 px-3">
                      ARCHIVE 1931
                    </span>
                    <div className="w-16 h-[1px] bg-gradient-to-r from-white/30 to-transparent" />
                  </div>

                  {/* Static Image Element */}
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
                    <div className="font-mono text-[10px] tracking-widest uppercase text-zinc-400">
                      NODE: VILLAGE MOHIWAL
                    </div>
                    <div className="font-mono text-[10px] tracking-widest uppercase text-zinc-400">
                      DIR: KRISHAN KAUR
                    </div>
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
                
                {/* Vintage Legacy Element - Major Dhyan Chand */}
                <div className="absolute top-6 right-6 z-20 pointer-events-none flex items-center gap-1 md:gap-3">
                  {/* Futuristic description with through-line */}
                  <div className="hidden md:flex items-center">
                    <div className="w-8 h-[1px] bg-white/30" />
                    <span className="font-mono text-[9px] uppercase tracking-[0.4em] text-white/60 px-3">
                      LEGACY 1905
                    </span>
                    <div className="w-16 h-[1px] bg-gradient-to-r from-white/30 to-transparent" />
                  </div>

                  {/* Static Image Element */}
                  <div className="relative flex items-center justify-center">
                    <div className="absolute inset-0 rounded-full bg-white/20 blur-3xl" />
                    <div className="relative w-20 h-20 md:w-28 md:h-28 rounded-full p-[2px] bg-gradient-to-bl from-white/40 via-white/5 to-transparent shadow-[0_0_40px_rgba(255,255,255,0.15)]">
                      <div className="w-full h-full rounded-full overflow-hidden border border-[#050505]/60 relative">
                        <Image 
                          src="https://give.do/blog/wp-content/uploads/2025/08/Dhyan-Chand.jpg"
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
                  <div className="font-mono text-[10px] tracking-widest uppercase text-zinc-400">
                    NODE: JALANDHAR & MEERUT
                  </div>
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
                  <div className="font-mono text-[10px] tracking-widest uppercase text-zinc-400">
                    NODE: LUDHIANA KNITWEAR
                  </div>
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
              
              return (
                <>
                  <RegistryHeader
                    title={industry.label}
                    subtitle="Industrial Sectors"
                    contextLabel={`02 // ${industry.label.toUpperCase()} SECTORS`}
                    onBack={onBackToIndustries}
                  />
                  <motion.div variants={staggerContainer} initial="initial" animate="animate" className="space-y-3">
                    {sectors.map((sector, idx) => (
                      <SectorCard
                        key={sector.id}
                        id={sector.id}
                        label={sector.label}
                        description={sector.description}
                        assetCount={sector.assetCount}
                        hsnChapters={sector.hsnChapters}
                        index={idx}
                        hasAssets={sector.assetCount > 0}
                        onSelect={onSelectSector}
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

              return (
                <>
                  <RegistryHeader
                    title={sector.label}
                    subtitle="Asset Registry"
                    contextLabel={`03 // TRADE ASSETS — ${sector.label.toUpperCase()}`}
                    onBack={onBackToSectors}
                  />
                  <motion.div variants={staggerContainer} initial="initial" animate="animate" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {assets.map((asset) => (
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

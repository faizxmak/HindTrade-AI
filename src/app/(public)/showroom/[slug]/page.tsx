import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { TRADE_ASSETS } from "@/lib/showroom-products";
import { ChevronRight, ArrowRight } from "lucide-react";

// Dossier Modules
import dynamic from "next/dynamic";
import { DossierNav } from "@/components/showroom/dossier/DossierNav";
import { IndustrialIdentityModule } from "@/components/showroom/dossier/IndustrialIdentityModule";

// Lazy Loaded Heavy Modules to reduce initial CLS and bundle size
const EngineeringSpecsModule = dynamic(() => import("@/components/showroom/dossier/EngineeringSpecsModule").then(m => m.EngineeringSpecsModule));
const TradeIntelligenceModule = dynamic(() => import("@/components/showroom/dossier/TradeIntelligenceModule").then(m => m.TradeIntelligenceModule));
const ManufacturingModule = dynamic(() => import("@/components/showroom/dossier/ManufacturingModule").then(m => m.ManufacturingModule));
const ComplianceModule = dynamic(() => import("@/components/showroom/dossier/ComplianceModule").then(m => m.ComplianceModule));
const CommercialTermsModule = dynamic(() => import("@/components/showroom/dossier/CommercialTermsModule").then(m => m.CommercialTermsModule));
const LogisticsModule = dynamic(() => import("@/components/showroom/dossier/LogisticsModule").then(m => m.LogisticsModule));
const TradePassportModule = dynamic(() => import("@/components/showroom/dossier/TradePassportModule").then(m => m.TradePassportModule));
const ManufacturerCapabilityModule = dynamic(() => import("@/components/showroom/dossier/ManufacturerCapabilityModule").then(m => m.ManufacturerCapabilityModule));
const AILayerModule = dynamic(() => import("@/components/showroom/dossier/AILayerModule").then(m => m.AILayerModule));
import { HeroRightPanel } from "@/components/showroom/dossier/HeroRightPanel";
import { TradeExecutionTelemetry } from "@/components/showroom/dossier/TradeExecutionTelemetry";
import { ProductVariantEngine } from "@/components/showroom/ProductVariantEngine";
import type { ProductVariant } from "@/components/showroom/ProductVariantEngine";
import { ActionButton } from "@/components/showroom/ActionButton";
import AgentEkayanChat from "@/components/showroom/dossier/AgentEkayanChat";

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

export default async function TradeDossierPage({ params }: PageProps) {
  const resolvedParams = await params;
  const asset = TRADE_ASSETS.find((p) => p.slug === resolvedParams.slug);

  if (!asset) {
    notFound();
  }

  // Build variant list from asset images
  const VARIANT_HEX: Record<number, { hex: string; name: string }> = {
    0: { hex: "#121212", name: "Belco Matte Black" },
    1: { hex: "#1D4ED8", name: "Belco Pro Classic" },
    2: { hex: "#2563EB", name: "Fusion Original" },
    3: { hex: "#8B5A2B", name: "Vintage Leather" },
  };

  const assetVariants: ProductVariant[] = (
    asset.images?.length ? asset.images : ["/matte_black_football.png"]
  ).map((url, i) => ({
    id: `variant-${i}`,
    name: VARIANT_HEX[i]?.name ?? `Variant ${i + 1}`,
    hex: VARIANT_HEX[i]?.hex ?? "#444",
    url,
  }));

  return (
    <div className="min-h-screen w-full overflow-clip bg-[#050505] text-white selection:bg-[#D4CAA3]/30 selection:text-white pb-32">
      {/* ── TOP NAV ── */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 md:px-14 h-14 border-b border-white/[0.06] bg-black/80 backdrop-blur-xl">
        <Link href="/showroom" className="flex items-center gap-3 group">
          <span className="font-serif text-sm tracking-widest text-white/70 uppercase group-hover:text-white transition-colors">
            HINDTRADE AI
          </span>
          <span className="text-white/10">|</span>
          <span className="font-serif text-sm tracking-widest text-white/50 uppercase hidden sm:inline">
            Trade Operating System
          </span>
        </Link>

        {/* Breadcrumb */}
        <div className="hidden md:flex items-center gap-2">
          <Link href="/showroom" className="font-sans text-xs tracking-wider uppercase text-white/40 hover:text-white/80 transition-colors">
            Showroom
          </Link>
          <ChevronRight className="w-3 h-3 text-white/20" />
          <Link href={`/showroom?industry=${asset.industryId}`} className="font-sans text-xs tracking-wider uppercase text-white/40 hover:text-white/80 transition-colors">
            {asset.industryId.replace("-", " ")}
          </Link>
          <ChevronRight className="w-3 h-3 text-white/20" />
          <span className="font-sans text-xs tracking-wider uppercase text-white/80">
            {asset.exportSku}
          </span>
        </div>

        <div className="flex items-center gap-4">
          <div className="font-mono text-xs text-zinc-500 uppercase tracking-widest hidden sm:block">
            HSN {asset.tradeIntelligence.hsnCode}
          </div>
          <ActionButton 
            label="Request RFQ"
            actionMessage="I am interested in an RFQ for this product. Could you guide me through the process?"
            className="flex items-center gap-2 font-mono text-xs font-bold tracking-[0.2em] uppercase bg-white text-black px-5 py-2 hover:bg-zinc-200 transition-colors rounded-sm"
          />
        </div>
      </nav>

      {/* ── DOSSIER LAYOUT ── */}
      <div className="flex flex-col lg:grid lg:grid-cols-12 pt-14 max-w-[1600px] mx-auto">
        {/* Sticky Mobile Nav (Visible only on mobile) */}
        <div className="block lg:hidden sticky top-14 z-40 bg-[#050505] border-b border-white/[0.05]">
          <DossierNav />
        </div>

        {/* Left Sticky Nav (Desktop) */}
        <div className="hidden lg:block lg:col-span-3 xl:col-span-2">
          <DossierNav />
        </div>

        {/* Right Content Area */}
        <div className="lg:col-span-9 xl:col-span-10 px-4 sm:px-6 md:px-10 lg:px-12 pb-32">
          {/* ── CINEMATIC HERO ── */}
          <div className="pt-12 pb-16 border-b border-white/[0.05]">
            <div className="grid grid-cols-1 xl:grid-cols-[1fr_380px] gap-10 xl:gap-12 items-start">
              {/* LEFT: ProductVariantEngine — restrained max width to preserve 8K quality */}
              <div className="w-full max-w-[550px] mx-auto xl:mx-0 flex flex-col">
                <ProductVariantEngine variants={assetVariants} />
                <TradeExecutionTelemetry />
              </div>
              
              {/* RIGHT: Product Info Panel (Refactored Buyer Decision Panel) */}
              <div className="w-full">
                <HeroRightPanel asset={asset} />
              </div>
            </div>
          </div>

          {/* 10 Modules with content-visibility for Mobile Perf */}
          <div className="space-y-0">
            <IndustrialIdentityModule asset={asset} />
            <EngineeringSpecsModule asset={asset} />
            <TradeIntelligenceModule asset={asset} />
            <ManufacturingModule asset={asset} />
            <ComplianceModule asset={asset} />
            <CommercialTermsModule asset={asset} />
            <LogisticsModule asset={asset} />
            <TradePassportModule asset={asset} />
            <ManufacturerCapabilityModule asset={asset} />
            <AILayerModule asset={asset} />
          </div>

          {/* Procurement Footer */}
          <div className="mt-24 p-12 border border-white/[0.06] bg-gradient-to-br from-[#111] to-black text-center rounded-2xl">
            <div className="font-sans text-[10px] tracking-[0.1em] text-zinc-500 uppercase mb-4">
              HindTrade AI Escrow & Procurement
            </div>
            <h2 className="font-serif text-4xl text-white font-light mb-6">
              Initiate Commercial Workflow
            </h2>
            <p className="font-sans text-sm text-zinc-400 mb-10 max-w-xl mx-auto">
              Securely negotiate terms, issue RFQs, and lock in production schedules through the Agent Ekayan backed Escrow facility.
            </p>
            <ActionButton 
              label="Generate Official RFQ"
              actionMessage="I would like to initiate a formal commercial workflow and generate an RFQ for this asset. How do we proceed?"
              showIcon={true}
              className="bg-white text-black px-8 py-4 font-sans text-xs font-bold uppercase tracking-[0.1em] hover:shadow-[0_0_20px_rgba(255,255,255,0.3)] transition-all inline-flex items-center gap-3 rounded-sm"
            />
          </div>
        </div>
      </div>
      
      {/* ── FLOATING AI ASSISTANT ── */}
      <AgentEkayanChat dossierData={asset} />
    </div>
  );
}

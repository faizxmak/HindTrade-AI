"use client";

import React, { Suspense } from "react";
import dynamicImport from "next/dynamic";
import { useRouter, useSearchParams } from "next/navigation";

export const dynamic = "force-dynamic";
import { INDUSTRIES, SECTORS } from "@/lib/industries";

// Static imports for immediate Hero loading
import { PageContainer } from "@/components/showroom/layout/PageContainer";
import { LandingHeader } from "@/components/sections/landing/LandingHeader";
import { HeroSection } from "@/components/showroom/landing/HeroSection";
import { Footer } from "@/components/sections/landing/Footer";

// Lazy Loaded Components
const CinematicBackground = dynamicImport(() => import("@/components/showroom/landing/CinematicBackground").then(m => m.CinematicBackground), { ssr: false });
const HeroStats = dynamicImport(() => import("@/components/showroom/landing/HeroStats").then(m => m.HeroStats), { ssr: false });
const WorkflowPipeline = dynamicImport(() => import("@/components/showroom/landing/WorkflowPipeline").then(m => m.WorkflowPipeline), { ssr: false });
const WhyHindTrade = dynamicImport(() => import("@/components/showroom/landing/WhyHindTrade").then(m => m.WhyHindTrade), { ssr: false });
const TradeNetworkMap = dynamicImport(() => import("@/components/showroom/landing/TradeNetworkMap").then(m => m.TradeNetworkMap), { ssr: false });
const RegistryGrid = dynamicImport(() => import("@/components/showroom/registry/RegistryGrid").then(m => m.RegistryGrid), { ssr: false });
const RfqTerminal = dynamicImport(() => import("@/components/showroom/landing/RfqTerminal").then(m => m.RfqTerminal), { ssr: false });

function ShowroomStateMachine() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const industryParam = searchParams.get("industry");
  const sectorParam = searchParams.get("sector");

  const breadcrumbs: string[] = ["Registry"];
  if (industryParam) {
    const industry = INDUSTRIES.find(i => i.id === industryParam);
    if (industry) breadcrumbs.push(industry.label);
  }
  if (sectorParam) {
    const sector = SECTORS.find(s => s.id === sectorParam);
    if (sector) breadcrumbs.push(sector.label);
  }

  const handleSelectIndustry = (id: string) => {
    router.push(`/showroom?industry=${id}`, { scroll: false });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  const handleSelectSector = (id: string) => router.push(`/showroom?industry=${industryParam}&sector=${id}`, { scroll: false });
  const handleBackToIndustries = () => router.push("/showroom", { scroll: false });
  const handleBackToSectors = () => router.push(`/showroom?industry=${industryParam}`, { scroll: false });

  // Storytelling only visible when not drilling down
  const showStorytelling = !sectorParam && !industryParam;

  return (
    <>
      <LandingHeader />
      {["sports-goods", "textiles-apparel", "wood-handcraft"].includes(industryParam || "") ? (
        <div className="pt-8 pb-24 min-h-screen">
          <RegistryGrid 
            industryParam={industryParam}
            sectorParam={sectorParam}
            onSelectIndustry={handleSelectIndustry}
            onSelectSector={handleSelectSector}
            onBackToIndustries={handleBackToIndustries}
            onBackToSectors={handleBackToSectors}
          />
        </div>
      ) : (
        <PageContainer>
          {showStorytelling && (
            <HeroSection />
          )}

          <RegistryGrid 
            industryParam={industryParam}
            sectorParam={sectorParam}
            onSelectIndustry={handleSelectIndustry}
            onSelectSector={handleSelectSector}
            onBackToIndustries={handleBackToIndustries}
            onBackToSectors={handleBackToSectors}
          />

          {showStorytelling && (
            <div className="space-y-32 mt-32">
              <HeroStats />
              <WorkflowPipeline />
              <WhyHindTrade />
              <RfqTerminal />
            </div>
          )}
        </PageContainer>
      )}
      
      <Footer />
    </>
  );
}

export default function ShowroomPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#020202]" />}>
      <ShowroomStateMachine />
    </Suspense>
  );
}

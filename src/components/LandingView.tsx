"use client";

import React from "react";
import {
  LandingHeader,
  LandingHero,
  ProblemSection,
  CoreInfrastructure,
  ValueProposition,
  FeatureSections,
  FooterCTA,
  Footer,
  AnnouncementMarquee,
  FAQSection,
} from "@/components/sections/landing";

import { Slide07 } from "@/components/pitch/Slide07";
import { RotatingFeaturedAsset } from "@/components/showroom/landing/RotatingFeaturedAsset";
import AgentEkayanChat from "@/components/showroom/dossier/AgentEkayanChat";

const LANDING_DOSSIER = { name: "HindTrade Global AI", context: "Landing Page Visitor" } as any;

export default function LandingView({ onViewDashboard }: { onViewDashboard: () => void }) {
  return (
    <div className="min-h-screen bg-[#0A0A0A] text-[#F9F6EE] font-sans flex flex-col antialiased">
      <AgentEkayanChat dossierData={LANDING_DOSSIER} autoOpen={false} />
      <LandingHeader />
      <AnnouncementMarquee />
      <LandingHero />
      <RotatingFeaturedAsset />
      <ProblemSection />
      <CoreInfrastructure />
      <ValueProposition />
      <FeatureSections />
      
      {/* Team & Advisors */}
      <Slide07 />

      {/* Frequently Asked Questions */}
      <FAQSection />

      <FooterCTA />
      
      {/* Institutional Footer */}
      <Footer />
    </div>
  );
}

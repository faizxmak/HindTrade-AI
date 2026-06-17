'use client';

import React from 'react';
import { ShowroomHeader } from '@/components/dashboard/header/ShowroomHeader';
import { BusinessSignals } from '@/components/dashboard/BusinessSignals';
import { InstitutionalBio } from '@/components/dashboard/InstitutionalBio';
import { InstitutionalOverview } from '@/components/dashboard/InstitutionalOverview';
import { TradeMapDashboard } from '@/components/dashboard/TradeMapDashboard';
import { AIRiskWidget } from '@/components/dashboard/AIRiskWidget';
import { PartnerReviews } from '@/components/dashboard/PartnerReviews';
import { ExporterCard } from '@/components/dashboard/ExporterCard';
import { ProductGrid } from '@/components/dashboard/ProductGrid';
import { VerificationVault } from '@/components/dashboard/VerificationVault';

interface CommandOverviewViewProps {
  firmDetails: any;
  clientHasWriteAccess: boolean;
  isEditMode?: boolean;
  setIsEditMode?: (mode: boolean) => void;
  onOpenAI?: () => void;
}

export function CommandOverviewView({
  firmDetails,
  clientHasWriteAccess,
  isEditMode = false,
  setIsEditMode = () => {},
  onOpenAI = () => {},
}: CommandOverviewViewProps) {
  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Header with institutional branding */}
      <div className="bg-[#0A0A0C] border border-white/5 rounded-xl p-6 md:p-8">
        <ShowroomHeader
          onOpenAI={onOpenAI}
          hasWriteAccess={clientHasWriteAccess}
          isEditMode={isEditMode}
          setIsEditMode={setIsEditMode}
        />
      </div>

      {/* Key business signals */}
      <div className="bg-[#0A0A0C] border border-white/5 rounded-xl overflow-hidden">
        <BusinessSignals />
      </div>

      {/* Institutional biography */}
      <div className="bg-[#0A0A0C] border border-white/5 rounded-xl overflow-hidden">
        <InstitutionalBio />
      </div>

      {/* Comprehensive institutional metrics */}
      <div className="bg-[#0A0A0C] border border-white/5 rounded-xl overflow-hidden">
        <InstitutionalOverview />
      </div>

      {/* Global reach & trade network visualization */}
      <div className="bg-[#0A0A0C] border border-white/5 rounded-xl overflow-hidden">
        <TradeMapDashboard />
      </div>

      {/* Compliance transparency widget */}
      <div className="bg-[#0A0A0C] border border-white/5 rounded-xl overflow-hidden">
        <AIRiskWidget />
      </div>

      {/* Document verification vault */}
      <div className="bg-[#0A0A0C] border border-white/5 rounded-xl overflow-hidden">
        <VerificationVault hasWriteAccess={clientHasWriteAccess} isEditMode={isEditMode} />
      </div>

      {/* Product inventory showcase */}
      <div className="bg-[#0A0A0C] border border-white/5 rounded-xl overflow-hidden">
        <ProductGrid />
      </div>

      {/* Exporter credentials */}
      <div className="bg-[#0A0A0C] border border-white/5 rounded-xl overflow-hidden">
        <ExporterCard onOpenAI={onOpenAI} />
      </div>

      {/* Partner network reputation */}
      <div className="bg-[#0A0A0C] border border-white/5 rounded-xl overflow-hidden">
        <PartnerReviews />
      </div>
    </div>
  );
}

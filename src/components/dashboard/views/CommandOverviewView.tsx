'use client';

import React from 'react';
import { HeroClient } from '@/components/dashboard/features/global-view/hero/HeroClient';
import { BusinessSignals } from '@/components/dashboard/BusinessSignals';


import { TradeMapDashboard } from '@/components/dashboard/TradeMapDashboard';
import { AIRiskWidget } from '@/components/dashboard/AIRiskWidget';
import { PartnerReviews } from '@/components/dashboard/PartnerReviews';
import { ExporterCard } from '@/components/dashboard/ExporterCard';
import dynamic from 'next/dynamic';
import { InventorySkeleton } from '@/components/dashboard/shared/skeletons/InventorySkeleton';

const ProductGrid = dynamic(() => import('@/components/dashboard/ProductGrid').then(mod => mod.ProductGrid), { ssr: false, loading: () => <InventorySkeleton /> });


import { HeroSection } from '@/components/dashboard/features/global-view/hero/HeroSection';
import { CorporateProfileSection } from '@/components/dashboard/features/global-view/corporate-profile/CorporateProfileSection';
import { ManufacturingSection } from '@/components/dashboard/features/global-view/manufacturing/ManufacturingSection';
import { GlobalReachSection } from '@/components/dashboard/features/global-view/global-reach/GlobalReachSection';
import { VaultSection } from '@/components/dashboard/features/global-view/verification-vault/VaultSection';
import { InventorySection } from '@/components/dashboard/features/global-view/digital-inventory/InventorySection';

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
      <HeroSection>
        <HeroClient
          onOpenAI={onOpenAI}
          hasWriteAccess={clientHasWriteAccess}
          isEditMode={isEditMode}
          setIsEditMode={setIsEditMode}
        />
      </HeroSection>

      {/* Key business signals */}
      <div className="bg-[#0A0A0C] border border-white/5 rounded-xl overflow-hidden">
        <BusinessSignals />
      </div>

      {/* Institutional biography */}
      <CorporateProfileSection />

      {/* Comprehensive institutional metrics */}
      <ManufacturingSection />

      {/* Global reach & trade network visualization */}
      <GlobalReachSection>
        <TradeMapDashboard />
      </GlobalReachSection>

      {/* Compliance transparency widget */}
      <div className="bg-[#0A0A0C] border border-white/5 rounded-xl overflow-hidden">
        <AIRiskWidget />
      </div>

      {/* Document verification vault */}
      <VaultSection hasWriteAccess={clientHasWriteAccess} isEditMode={isEditMode} />

      {/* Product inventory showcase */}
      <InventorySection>
        <ProductGrid />
      </InventorySection>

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

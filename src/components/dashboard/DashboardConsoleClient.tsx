'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { SidebarOperationalOS } from './SidebarOperationalOS';
import { CommandOverviewView } from './views/CommandOverviewView';
import { AiOperationsView } from './views/AiOperationsView';
import { HsnClassificationView } from './views/HsnClassificationView';
import dynamic from 'next/dynamic';
import { InventorySkeleton } from '@/components/dashboard/shared/skeletons/InventorySkeleton';

const ProductGrid = dynamic(() => import('./ProductGrid').then(mod => mod.ProductGrid), { ssr: false, loading: () => <InventorySkeleton /> });
import { VaultSection } from '@/components/dashboard/features/global-view/verification-vault/VaultSection';
import { AISidebar } from './AISidebar';
import { ProductStoryModal } from './ProductStoryModal';
import { HsnAuditVaultModal } from './HsnAuditVaultModal';
import { useProductStore } from '@/lib/store';
import { Loader2, Shield, ArrowRight } from 'lucide-react';

interface DashboardConsoleClientProps {
  slug: string;
  activeView: string;
  serverHasWriteAccess: boolean;
}

export function DashboardConsoleClient({ slug, activeView, serverHasWriteAccess }: DashboardConsoleClientProps) {
  const router = useRouter();
  const [isEditMode, setIsEditMode] = useState(serverHasWriteAccess);
  const [isAIOpen, setIsAIOpen] = useState(false);
  const [selectedStoryAuditProduct, setSelectedStoryAuditProduct] = useState<any | null>(null);
  const [isStoryAuditOpen, setIsStoryAuditOpen] = useState(false);

  const {
    fetchFirmData,
    fetchDashboardData,
    setUpRealtimeListeners,
    tearDownRealtimeListeners,
    isLoading,
    error,
    firmDetails,
    inventory,
    documents,
  } = useProductStore();

  useEffect(() => {
    if (slug) {
      fetchFirmData(slug);
      fetchDashboardData(slug).then(() => {
        setUpRealtimeListeners();
      });
    }

    return () => {
      tearDownRealtimeListeners();
    };
  }, [slug, fetchFirmData, fetchDashboardData, setUpRealtimeListeners, tearDownRealtimeListeners]);

  useEffect(() => {
    setIsEditMode(serverHasWriteAccess);
  }, [serverHasWriteAccess]);

  // Loading state
  if (isLoading && !firmDetails.slug) {
    return (
      <div className="min-h-screen bg-[#0A0A0A] flex flex-col items-center justify-center gap-6">
        <div className="relative">
          <div className="absolute inset-0 bg-[#D4CAA3]/10 blur-3xl rounded-full scale-150" />
          <Loader2 className="w-12 h-12 text-[#D4CAA3] animate-spin relative z-10" />
        </div>
        <div className="text-center relative z-10">
          <p className="text-[#D4CAA3] font-mono tracking-[0.3em] text-[10px] uppercase animate-pulse">
            Initializing Sovereign Terminal
          </p>
          <p className="text-zinc-600 font-mono tracking-widest text-[9px] mt-2 uppercase">
            Decrypting Firm Vault: {slug}
          </p>
        </div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="min-h-screen bg-[#0A0A0A] flex flex-col items-center justify-center p-6 text-center">
        <div className="relative mb-8">
          <div className="absolute inset-0 bg-red-500/5 blur-3xl rounded-full scale-150" />
          <div className="w-20 h-20 bg-red-500/10 border border-red-500/20 rounded-full flex items-center justify-center relative z-10">
            <Shield className="w-10 h-10 text-red-500/50" />
          </div>
        </div>
        <h1 className="text-3xl font-serif text-[#F9F6EE] mb-4">Sovereign Identity Not Found</h1>
        <p className="text-zinc-500 max-w-md mb-10 font-light text-sm leading-relaxed">
          The identifier <span className="text-[#D4CAA3] font-mono">/{slug}</span> does not exist in our registry.
        </p>
        <button
          onClick={() => router.push('/')}
          className="group bg-[#D4CAA3] text-black px-10 py-4 font-bold uppercase tracking-[0.15em] text-xs flex items-center gap-3 hover:bg-white transition-colors"
        >
          Return to Registry
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
    );
  }

  // Dynamic view router
  const renderView = () => {
    switch (activeView) {
      case 'global-overview':
        return (
          <CommandOverviewView
            firmDetails={firmDetails}
            clientHasWriteAccess={serverHasWriteAccess}
            isEditMode={isEditMode}
            setIsEditMode={setIsEditMode}
            onOpenAI={() => setIsAIOpen(true)}
          />
        );

      case 'digital-inventory':
        return (
          <div className="space-y-6 animate-fadeIn">
            <div className="space-y-2 mb-6">
              <h1 className="font-serif text-2xl text-white font-normal tracking-wide">Digital Inventory</h1>
              <p className="text-zinc-500 font-light text-sm">Manage and showcase your product catalog</p>
            </div>
            <ProductGrid onManage={() => router.push('/dashboard/inventory/manage')} />
          </div>
        );

      case 'verification-vault':
        return (
          <div className="space-y-6 animate-fadeIn">
            <div className="space-y-2 mb-6">
              <h1 className="font-serif text-2xl text-white font-normal tracking-wide">Verification Vault</h1>
              <p className="text-zinc-500 font-light text-sm">Document verification and compliance records</p>
            </div>
            <VaultSection hasWriteAccess={serverHasWriteAccess} isEditMode={isEditMode} />
          </div>
        );

      case 'hsn-engine':
        return <HsnClassificationView clientHasWriteAccess={serverHasWriteAccess} />;

      case 'ai-agents':
        return (
          <AiOperationsView
            firmDetails={firmDetails}
            clientHasWriteAccess={serverHasWriteAccess}
            onOpenConsole={() => setIsAIOpen(true)}
          />
        );

      default:
        return (
          <div className="flex items-center justify-center h-96">
            <div className="text-center">
              <p className="font-mono text-[10px] tracking-widest text-zinc-600 uppercase">
                System Context Frame Unmapped
              </p>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="grid grid-cols-[280px_1fr] w-full h-screen overflow-hidden bg-[#060608]">
      {/* Left Sidebar Navigation (Persistent, Fixed Width) */}
      <SidebarOperationalOS currentView={activeView} firmSlug={slug} />

      {/* Main Workspace Canvas (Scrollable) */}
      <main className="relative h-screen overflow-y-auto bg-gradient-to-br from-[#060608] via-[#09090C] to-[#060608] p-8 custom-scrollbar">
        {/* Ambient Top Glow */}
        <div className="absolute top-0 left-0 right-0 h-64 bg-gradient-to-b from-white/[0.02] to-transparent pointer-events-none" />

        {/* Admin Banner */}
        {serverHasWriteAccess && (
          <div className="mb-8 bg-amber-500/10 border border-amber-500/20 py-3 px-5 rounded-lg flex items-center justify-between sticky top-0 z-40 backdrop-blur-md shadow-lg">
            <div className="flex items-center space-x-3">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse shadow-[0_0_8px_rgba(245,158,11,0.6)]" />
              <p className="font-mono text-[9px] tracking-[0.25em] text-amber-500/90 uppercase font-bold">
                Administrative Root Operations Console
              </p>
            </div>
            <span className="font-mono text-[8px] tracking-widest text-zinc-500 uppercase">SECURE CHANNEL • ACTIVE</span>
          </div>
        )}

        {/* Content Rendering */}
        <div className="space-y-6 pb-24 relative z-10 max-w-7xl mx-auto">{renderView()}</div>
      </main>

      {/* Modals & Overlays */}
      <ProductStoryModal
        onOpenAI={() => setIsAIOpen(true)}
        onSeeHsnAudit={(prod) => {
          setSelectedStoryAuditProduct(prod);
          setIsStoryAuditOpen(true);
        }}
      />

      <HsnAuditVaultModal
        isOpen={isStoryAuditOpen}
        onClose={() => {
          setIsStoryAuditOpen(false);
          setSelectedStoryAuditProduct(null);
        }}
        product={selectedStoryAuditProduct}
      />

      <AISidebar isOpen={isAIOpen} onClose={() => setIsAIOpen(false)} />
    </div>
  );
}

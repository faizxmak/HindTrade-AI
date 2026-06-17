'use client';

import React, { useState } from 'react';
import { AdminSidebar, AdminView } from '@/components/admin/AdminSidebar';
import { VerificationQueueView } from '@/components/admin/VerificationQueueView';
import { LiveProfilesDirectory } from '@/components/admin/LiveProfilesDirectory';
import { ProfileDeepDiveDrawer } from '@/components/admin/ProfileDeepDiveDrawer';

export default function AdminOperationsPage() {
  const [activeView, setActiveView] = useState<AdminView>('queue');
  const [selectedFirmId, setSelectedFirmId] = useState<string | null>(null);

  // Note: For demo purposes, we are removing the SSR token check from the client component. 
  // In a real application, this page would be protected by a server layout or middleware.

  return (
    <div className="grid grid-cols-[260px_1fr] w-full h-screen overflow-hidden bg-[#060608]">
      {/* OS Navigation */}
      <AdminSidebar activeView={activeView} onViewChange={setActiveView} />

      {/* Main OS Canvas */}
      <main className="relative h-screen overflow-y-auto bg-[#000000] p-8 custom-scrollbar">
        {/* Content Container */}
        <div className="relative z-10 h-full max-w-7xl mx-auto flex flex-col">
          {activeView === 'queue' && <VerificationQueueView />}
          
          {activeView === 'directory' && (
            <LiveProfilesDirectory onFirmSelect={setSelectedFirmId} />
          )}

          {activeView === 'logs' && (
            <div className="flex items-center justify-center h-full border border-white/5 bg-white/[0.02] rounded-xl">
              <p className="font-mono text-xs text-zinc-500 uppercase tracking-widest">
                System Audit Logs — [Module Not Yet Activated]
              </p>
            </div>
          )}
        </div>
      </main>

      {/* Slide-out Deep Dive Drawer */}
      <ProfileDeepDiveDrawer 
        firmId={selectedFirmId} 
        onClose={() => setSelectedFirmId(null)} 
      />
    </div>
  );
}

'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { LayoutGrid, Database, Shield, Cpu, Zap } from 'lucide-react';

interface OperationalTrack {
  title: string;
  icon: React.ReactNode;
  slug: string;
  description: string;
  color?: string;
}

interface SidebarOperationalOSProps {
  currentView: string;
  firmSlug: string;
  isAdmin?: boolean;
}

export const SidebarOperationalOS: React.FC<SidebarOperationalOSProps> = ({ currentView, firmSlug, isAdmin = false }) => {
  const router = useRouter();
  const operationalTracks: OperationalTrack[] = [
    {
      title: 'Global View',
      icon: <LayoutGrid className="w-3.5 h-3.5" />,
      slug: 'global-overview',
      description: 'Firm profile & marketplace showcase',
      color: 'text-cyan-400'
    },
    {
      title: 'Digital Inventory',
      icon: <Database className="w-3.5 h-3.5" />,
      slug: 'digital-inventory',
      description: 'Product catalog management',
      color: 'text-blue-400'
    },
    {
      title: 'Verification Vault',
      icon: <Shield className="w-3.5 h-3.5" />,
      slug: 'verification-vault',
      description: 'Compliance documents & records',
      color: 'text-emerald-400'
    },
    {
      title: 'Classification Engine',
      icon: <Cpu className="w-3.5 h-3.5 animate-pulse" />,
      slug: 'hsn-engine',
      description: 'HSN & GRI classification',
      color: 'text-amber-500'
    },
    {
      title: 'AI Operations',
      icon: <Zap className="w-3.5 h-3.5" />,
      slug: 'ai-agents',
      description: 'Agent Ekayan console',
      color: 'text-purple-400'
    }
  ];

  return (
    <aside className="w-72 h-screen bg-[#0A0A0C] border-r border-white/5 flex flex-col justify-between overflow-x-hidden select-none shrink-0">
      <div className="w-full py-6 px-4 flex flex-col h-full">
        {/* Sidebar Header */}
        <div className="mb-8 space-y-3">
          <div>
            <h2 className="font-serif text-base text-white font-normal tracking-wide">HindTrade AI</h2>
            <p className="font-mono text-[7px] tracking-[0.25em] text-zinc-600 uppercase font-bold mt-1">Trade Infrastructure OS</p>
          </div>
          <div className="h-px bg-white/5" />
        </div>

        {/* Core Operational Tracks - 5 Pillar Navigation */}
        <nav className="space-y-1.5 flex-1 overflow-y-auto pr-2">
          {operationalTracks.map((track) => {
            const isActive = currentView === track.slug;
            return (
              <button
                key={track.slug}
                onClick={() => router.push(`/dashboard/${firmSlug}/${track.slug}`)}
                className={`w-full flex flex-col gap-1.5 px-3.5 py-3 rounded-lg transition-all group ${
                  isActive
                    ? 'bg-white/8 border border-white/10 shadow-sm'
                    : 'hover:bg-white/[0.02] border border-transparent'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <div className={`transition-colors ${isActive ? track.color || 'text-white' : 'text-zinc-600 group-hover:text-zinc-400'}`}>
                    {track.icon}
                  </div>
                  <span className={`font-sans text-xs font-medium tracking-wide transition-colors ${
                    isActive ? 'text-white' : 'text-zinc-400 group-hover:text-zinc-300'
                  }`}>
                    {track.title}
                  </span>
                </div>
                <p className={`text-[11px] ml-7 transition-colors leading-tight ${
                  isActive ? 'text-zinc-400' : 'text-zinc-600 group-hover:text-zinc-500'
                }`}>
                  {track.description}
                </p>
              </button>
            );
          })}
        </nav>

        {/* Footer Status */}
        <div className="mt-auto pt-4 border-t border-white/5 font-mono text-[7px] tracking-widest text-zinc-700 space-y-1.5">
          <div className="flex justify-between items-center">
            <span>AUTH:</span>
            <span className="text-zinc-500 font-bold">RABRO_NODE_01</span>
          </div>
          <div className="flex justify-between items-center">
            <span>STATUS:</span>
            <span className="text-emerald-600 font-bold">100% SECURE</span>
          </div>
        </div>
      </div>
    </aside>
  );
};

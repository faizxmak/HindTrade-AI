'use client';

import React from 'react';
import { ShieldCheck, Users, Activity, FileText, ShoppingBag } from 'lucide-react';

export type AdminView = 'queue' | 'directory' | 'logs' | 'rfq';

interface AdminSidebarProps {
  activeView: AdminView;
  onViewChange: (view: AdminView) => void;
}

export function AdminSidebar({ activeView, onViewChange }: AdminSidebarProps) {
  const navItems = [
    { id: 'queue' as const, label: 'Verification Queue', icon: FileText },
    { id: 'directory' as const, label: 'Live Directory', icon: Users },
    { id: 'rfq' as const, label: 'RFQ Management', icon: ShoppingBag },
    { id: 'logs' as const, label: 'System Audit Logs', icon: Activity },
  ];

  return (
    <aside className="w-[260px] h-screen bg-[#0A0A0C] border-r border-white/5 flex flex-col justify-between shrink-0">
      <div className="p-6 flex flex-col h-full">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-2">
            <ShieldCheck className="w-5 h-5 text-indigo-500" />
            <h2 className="font-semibold text-sm text-zinc-100 tracking-tight">System Operations</h2>
          </div>
          <p className="font-mono text-[9px] tracking-wider text-zinc-500 uppercase mt-1">
            Root Administrative Console
          </p>
          <div className="h-px bg-zinc-800/50 mt-6" />
        </div>

        {/* Navigation */}
        <nav className="space-y-2 flex-1">
          {navItems.map((item) => {
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onViewChange(item.id)}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded-md transition-all text-left ${
                  isActive
                    ? 'bg-indigo-500/10 text-indigo-400'
                    : 'text-zinc-400 hover:bg-zinc-800/50 hover:text-zinc-200'
                }`}
              >
                <item.icon className="w-4 h-4" />
                <span className="font-medium text-[11px] tracking-wide">
                  {item.label}
                </span>
              </button>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="mt-auto pt-6 border-t border-white/5 font-mono text-[9px] text-zinc-600 tracking-widest uppercase">
          <div className="flex justify-between items-center mb-2">
            <span>Access:</span>
            <span className="text-emerald-500">LEVEL 5</span>
          </div>
          <div className="flex justify-between items-center">
            <span>Status:</span>
            <span className="text-emerald-500">SECURE</span>
          </div>
        </div>
      </div>
    </aside>
  );
}

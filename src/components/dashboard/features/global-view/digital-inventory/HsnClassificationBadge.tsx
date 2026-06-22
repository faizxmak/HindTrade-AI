import React from 'react';
import { Loader2, ShieldCheck, AlertTriangle } from 'lucide-react';
import { MonoLabel } from '@/components/ui/MonoLabel';

interface HsnClassificationBadgeProps {
  status?: 'pending' | 'confirmed' | 'flagged_for_review';
  hsnCode?: string;
}

export function HsnClassificationBadge({ status, hsnCode }: HsnClassificationBadgeProps) {
  if (status === 'pending') {
    return (
      <div className="flex items-center gap-1.5 bg-black/90 backdrop-blur-md px-3 py-1 border border-amber-500/30 text-amber-400 text-[10px] font-mono tracking-widest uppercase rounded-sm">
        <Loader2 className="w-3 h-3 animate-spin" />
        <span className="animate-pulse">Pending AI...</span>
      </div>
    );
  }

  if (status === 'flagged_for_review') {
    return (
      <div className="flex items-center gap-1.5 bg-black/90 backdrop-blur-md px-3 py-1 border border-red-500/40 text-red-400 text-[10px] font-mono tracking-widest uppercase rounded-sm">
        <AlertTriangle className="w-3 h-3" />
        <span>HSN {hsnCode} (Review)</span>
      </div>
    );
  }

  // confirmed or fallback to original gold design
  return (
    <MonoLabel variant="gold" className="bg-black/90 backdrop-blur-md px-3 py-1 border border-[#D4CAA3]/20 text-[10px] flex items-center gap-1.5">
      <ShieldCheck className="w-3 h-3" />
      <span>HSN {hsnCode}</span>
    </MonoLabel>
  );
}

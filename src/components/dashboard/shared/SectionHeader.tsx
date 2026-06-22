import React from 'react';

interface SectionHeaderProps {
  label: string;
  title: string;
  meta?: React.ReactNode;
}

export function SectionHeader({ label, title, meta }: SectionHeaderProps) {
  return (
    <div className="flex flex-col md:flex-row md:items-center gap-4 justify-between mb-8">
      <div className="flex items-center gap-4 border-l-2 border-[#D4CAA3]/30 pl-4">
        <div className="flex items-baseline gap-3">
          <span className="text-lg font-serif font-semibold uppercase tracking-[0.15em] text-[#D4CAA3]">
            {title}
          </span>
          <span className="text-zinc-500/40 text-sm font-light">|</span>
          <span className="text-[10px] font-mono font-light uppercase tracking-[0.3em] text-white/40">
            {label}
          </span>
        </div>
      </div>
      {meta && <div>{meta}</div>}
    </div>
  );
}

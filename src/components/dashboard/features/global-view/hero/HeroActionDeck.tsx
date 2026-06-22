"use client";

import React, { memo } from "react";

interface HeroActionDeckProps {
  onChatOpen?: () => void;
  isPending?: boolean;
}

export const HeroActionDeck = memo(function HeroActionDeck({ onChatOpen, isPending }: HeroActionDeckProps) {
  return (
    <div className="flex flex-wrap items-center gap-3 w-full md:w-auto mt-6 relative z-20">
      <button
        onClick={onChatOpen}
        disabled={isPending}
        className="font-sans text-[11px] tracking-[0.15em] uppercase font-medium text-[#22D3EE] px-5 py-2.5 border border-[#22D3EE] bg-transparent hover:bg-white/[0.03] shadow-[0_0_15px_rgba(34,211,238,0.15)] transition-all animate-[pulse_2.8s_ease-in-out_infinite] disabled:opacity-60 disabled:cursor-not-allowed"
      >
        TALK TO SALES HEAD (AI)
      </button>
    </div>
  );
});

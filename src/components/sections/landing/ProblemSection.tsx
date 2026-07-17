'use client';

import React from 'react';
import {
  ShieldAlert,
  FileWarning,
  TrendingDown,
  CheckCircle,
} from 'lucide-react';

const PROBLEM_CARDS = [
  {
    label: 'OPAQUE PRICING',
    title: 'The Trust & MOQ Barrier',
    copy: 'Foreign buyers face unverified traders, non-standardized quality, and Minimum Order Quantities (MOQs) too high for mid-size brands to test India.',
    Icon: ShieldAlert,
  },
  {
    label: 'DEAD INVENTORY',
    title: 'The Compliance Trap',
    copy: 'Factory inventory is trapped in dead PDFs. HSN classification, customs documentation, and logistics eat their bandwidth and kill export intent.',
    Icon: FileWarning,
  },
  {
    label: 'THE BROKER TAX',
    title: 'Middlemen Drain Margins',
    copy: 'Traditional brokers extract 15-25% margins with zero execution risk. They introduce themselves, slow down the deal, but take no accountability.',
    Icon: TrendingDown,
  },
  {
    label: 'FULL EXECUTION',
    title: 'We Take Execution Risk',
    copy: 'We are not a listing directory. We lock the factory price, manage the escrow, handle the DDP logistics, and guarantee 100% compliance.',
    Icon: CheckCircle,
    isAccent: true,
  },
] as const;

export function ProblemSection() {
  return (
    <section
      id="problem"
      className="py-16 md:py-32 bg-[#0A0A0A] border-y border-white/5 relative overflow-hidden"
    >
      {/* Subtle ambient background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-1/2 bg-[#D4CAA3]/5 blur-[60px] md:blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-4xl mx-auto mb-12 md:mb-20">
          <span className="inline-block text-xs tracking-[0.3em] font-sans uppercase text-[#D4CAA3]/70 mb-4 md:mb-6">
            THE MARKET BOTTLENECK
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-serif text-[#F9F6EE] mb-4 md:mb-6 leading-[1.3] [text-wrap:balance]">
            Why the Market Bleeds Margin.
          </h2>
          <p className="text-base md:text-xl text-zinc-400 font-sans font-light mt-4 md:mt-6 leading-relaxed [text-wrap:balance]">
            India&apos;s massive export potential stays locked at the factory
            gate due to structural friction. We are fixing the entire chain.
          </p>
        </div>

        {/* 2×2 Problem Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
          {PROBLEM_CARDS.map((card) => {
            const isAccent = 'isAccent' in card && card.isAccent;

            return (
              <div
                key={card.label}
                className={`
                  relative group overflow-hidden rounded-xl p-5 sm:p-6 md:p-8
                  border backdrop-blur-md transition-all duration-500
                  ${
                    isAccent
                      ? 'bg-[#D4CAA3]/[0.04] border-[#D4CAA3]/15 hover:border-[#D4CAA3]/40 hover:shadow-[0_0_40px_rgba(212,202,163,0.08)]'
                      : 'bg-white/[0.02] border-white/5 hover:border-[#D4CAA3]/30'
                  }
                `}
              >
                {/* Top gradient shimmer line */}
                <div
                  className={`absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700
                    ${
                      isAccent
                        ? 'via-[#D4CAA3]/50'
                        : 'via-white/10'
                    }
                  `}
                />

                {/* Icon */}
                <div
                  className={`mb-4 md:mb-5 inline-flex items-center justify-center w-10 h-10 md:w-12 md:h-12 rounded-lg border transition-colors duration-500
                    ${
                      isAccent
                        ? 'bg-[#D4CAA3]/10 border-[#D4CAA3]/20 text-[#D4CAA3]'
                        : 'bg-white/[0.03] border-white/5 text-zinc-400 group-hover:text-[#D4CAA3]/70 group-hover:border-[#D4CAA3]/15'
                    }
                  `}
                >
                  <card.Icon className="w-5 h-5 md:w-6 md:h-6" strokeWidth={1.5} />
                </div>

                {/* Label */}
                <div className="text-[10px] md:text-xs tracking-[0.2em] font-sans text-zinc-500 mb-2 md:mb-3 uppercase">
                  {card.label}
                </div>

                {/* Title */}
                <h3
                  className={`text-xl md:text-2xl font-serif mb-2 md:mb-3 leading-snug
                    ${isAccent ? 'text-[#D4CAA3]' : 'text-white/90'}
                  `}
                >
                  {card.title}
                </h3>

                {/* Copy */}
                <p className="text-sm md:text-[15px] text-zinc-400 font-sans font-light leading-relaxed">
                  {card.copy}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

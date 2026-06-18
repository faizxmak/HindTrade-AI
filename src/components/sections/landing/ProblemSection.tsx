'use client';

import React from 'react';

export function ProblemSection() {
  return (
    <section id="problem" className="py-16 md:py-32 bg-[#0A0A0A] border-y border-white/5 relative overflow-hidden">
      {/* Subtle background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-1/2 bg-[#D4CAA3]/5 blur-[60px] md:blur-[120px] pointer-events-none"></div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Hero Quote */}
        <div className="text-center max-w-4xl mx-auto mb-10 md:mb-20">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif text-[#F9F6EE] mb-4 md:mb-6 leading-[1.4] [text-wrap:balance]">
            "Indian Manufacturers build world-class products. But to global buyers, Still invisible. Verification is scattered and manual. Inventory is trapped in dead PDFs. HindTrade AI changes this Permanently "
          </h2>
          <p className="text-base md:text-xl text-zinc-400 font-sans font-light mt-4 md:mt-6 [text-wrap:balance]">
            Indian exporters lose ₹3–12 lakh per misclassified shipment. We close that liability gap.
          </p>
        </div>

        {/* 4-Card Problem Grid (2x2) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">

          {/* Card 1 */}
          <div className="bg-[#111111] border border-white/5 p-5 sm:p-6 md:p-8 rounded-xl hover:border-white/10 transition-colors group relative overflow-hidden">
            <div className="text-sm md:text-xl tracking-[0.2em] font-sans text-zinc-500 mb-3 md:mb-4 uppercase">The Trust Gap</div>
            <h3 className="text-xl md:text-2xl font-serif text-white/90 mb-2 md:mb-3">The Marketplace Trap</h3>
            <p className="text-sm md:text-lg text-gray-400 font-sans font-light leading-relaxed">
              Mixed with thousands of unverified traders. Zero buyer trust. Platform commissions eroding your margins.
            </p>
          </div>

          {/* Card 2 */}
          <div className="bg-[#111111] border border-white/5 p-5 sm:p-6 md:p-8 rounded-xl hover:border-white/10 transition-colors group relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#D4CAA3]/30 to-transparent"></div>
            <div className="text-sm md:text-xl tracking-[0.2em] font-sans text-zinc-500 mb-3 md:mb-4 uppercase">The Financial Risk</div>
            <h3 className="text-xl md:text-2xl font-serif text-white/90 mb-2 md:mb-3">The HSN Liability</h3>
            <p className="text-sm md:text-lg text-gray-400 font-sans font-light leading-relaxed">
              1 Wrong HSN Code = ₹50,000+ Penalty. Shipments held indefinitely. Buyer's Input Tax Credit (ITC) blocked.
            </p>
          </div>

          {/* Card 3 */}
          <div className="bg-[#111111] border border-white/5 p-5 sm:p-6 md:p-8 rounded-xl hover:border-white/10 transition-colors group relative overflow-hidden">
            <div className="text-sm md:text-xl tracking-[0.2em] font-sans text-zinc-500 mb-3 md:mb-4 uppercase">The Growth Wall</div>
            <h3 className="text-xl md:text-2xl font-serif text-white/90 mb-2 md:mb-3">The Discovery Gap</h3>
            <p className="text-sm md:text-lg text-gray-400 font-sans font-light leading-relaxed">
              Buyers search by exact HSN and technical specs. Standard platforms return zero matches. Your real factory remains completely hidden.
            </p>
          </div>

          {/* Card 4 */}
          <div className="bg-[#111111] border border-white/5 p-5 sm:p-6 md:p-8 rounded-xl hover:border-white/10 transition-colors group relative overflow-hidden">
            <div className="text-sm md:text-xl tracking-[0.2em] font-sans text-zinc-500 mb-3 md:mb-4 uppercase">The Time Sink</div>
            <h3 className="text-xl md:text-2xl font-serif text-white/90 mb-2 md:mb-3">The Dead-Cycle Friction</h3>
            <p className="text-sm md:text-lg text-gray-400 font-sans font-light leading-relaxed">
              Sales teams rely on dead PDFs and WhatsApp. Manual data entry for Proformas, LCs, and Packing Lists. One human error ruins months of work.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}

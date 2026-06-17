'use client';

import React from 'react';

export function FooterCTA() {
  return (
    <section className="bg-[#0A0A0A] border-t border-white/5 relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-[#D4CAA3]/5 blur-[120px] rounded-t-full pointer-events-none"></div>

      {/* Main CTA Block */}
      <div className="max-w-6xl mx-auto px-6 pt-32 pb-24 text-center relative z-10">
        <div className="inline-block border border-[#D4CAA3]/30 px-4 py-1.5 rounded-full text-[10px] tracking-[0.2em] font-sans text-[#D4CAA3] mb-6 uppercase font-light bg-[#D4CAA3]/5">FOUNDING COHORT NOW OPEN</div>
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif text-[#F9F6EE] mb-8 leading-tight tracking-tight max-w-4xl mx-auto">
          Secure Your Status as a Founding Member.
        </h2>
        <p className="text-slate-400 text-sm md:text-base leading-relaxed font-sans font-light max-w-2xl mx-auto mb-10">
          We are onboarding the first 20 elite exporters to define the new standard of Indian trade. Founding members receive lifetime fee protection and priority Agent Ekayan deployment. Public access waitlist begins Q4 2026.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
          <a
            href="https://wa.me/916283849492"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center bg-[#F9F6EE] text-[#0A0A0A] hover:bg-white font-sans font-medium text-sm tracking-[0.1em] uppercase px-10 py-5 rounded-sm transition-all shadow-[0_0_20px_rgba(212,202,163,0.15)] hover:scale-[1.02]"
          >
            GET EARLY ACCESS ↗
          </a>
        </div>
      </div>

    </section>
  );
}

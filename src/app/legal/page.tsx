import React from "react";
import Link from "next/link";
import { Footer } from "@/components/sections/landing/Footer";
import { LandingHeader } from "@/components/sections/landing/LandingHeader";

export default function LegalPage() {
  return (
    <div className="min-h-screen bg-[#0A0A0A] text-[#F9F6EE] font-sans flex flex-col antialiased">
      <LandingHeader />

      <main className="flex-grow py-24 md:py-32 px-4 sm:px-6 md:px-12 relative z-10">
        <div className="max-w-4xl mx-auto mt-12">
          <Link href="/" className="text-[#D4CAA3] text-sm tracking-widest uppercase hover:text-white mb-8 inline-block transition-colors">&larr; Back to Home</Link>

          <h1 className="text-4xl md:text-5xl font-serif mb-12 [text-wrap:balance]">Legal & Company Information</h1>

          <div className="space-y-8 text-zinc-400 leading-relaxed font-light">
            <div className="bg-[#111111]/80 backdrop-blur-sm p-8 sm:p-10 border border-white/10 rounded-2xl shadow-2xl">
              <h2 className="text-2xl font-serif text-[#F9F6EE] mb-8 border-b border-white/10 pb-4">Registered Entity Details</h2>
              <ul className="space-y-6">
                <li className="flex flex-col sm:flex-row sm:items-start gap-1 sm:gap-4">
                  <strong className="text-[#D4CAA3] uppercase tracking-widest text-xs mt-1 min-w-[140px]">Legal Entity:</strong>
                  <span className="text-zinc-300">HINDTRADE AI PRIVATE LIMITED</span>
                </li>
                <li className="flex flex-col sm:flex-row sm:items-start gap-1 sm:gap-4">
                  <strong className="text-[#D4CAA3] uppercase tracking-widest text-xs mt-1 min-w-[140px]">Registered Office:</strong>
                  <span className="text-zinc-300">Top Floor (east Wing), M.visvesvaraya Block, Iit, Ropar, Rupnagar, Rupnagar, Punjab, India, 140001</span>
                </li>

                <li className="flex flex-col sm:flex-row sm:items-start gap-1 sm:gap-4">
                  <strong className="text-[#D4CAA3] uppercase tracking-widest text-xs mt-1 min-w-[140px]">CIN:</strong>
                  <span className="text-zinc-300">U62012PB2026PTC06XXXX</span>
                </li>
                <li className="flex flex-col sm:flex-row sm:items-start gap-1 sm:gap-4">
                  <strong className="text-[#D4CAA3] uppercase tracking-widest text-xs mt-1 min-w-[140px]">Email:</strong>
                  <a href="mailto:founder@hindtradeai.in" className="text-zinc-300 hover:text-white underline decoration-white/20 underline-offset-4">founder@hindtradeai.in</a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

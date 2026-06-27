"use client";

import React from "react";
import { Compass } from "lucide-react";
import Link from "next/link";

export function SovereignFooter() {
  return (
    <footer className="border-t border-zinc-800/60 bg-[#020202] pt-16 pb-8 px-6">
      <div className="max-w-7xl mx-auto">
        
        {/* Top Grid Architecture */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8 mb-24">
          
          {/* Col 1: Brand & Status */}
          <div className="flex flex-col space-y-6">
            <div className="flex items-center gap-3 text-white">
              <Compass className="w-6 h-6" />
              <span className="font-serif text-xl tracking-wide font-light">HindTrade AI</span>
            </div>
            <div className="flex items-center">
              <div className="animate-pulse bg-green-500 w-1.5 h-1.5 rounded-full inline-block mr-2 shadow-[0_0_8px_rgba(34,197,94,0.6)]" />
              <span className="font-mono text-[9px] text-zinc-500 uppercase tracking-widest">
                NETWORK: OPERATIONAL
              </span>
            </div>
          </div>

          {/* Col 2: Navigation - Platform */}
          <div className="flex flex-col space-y-5">
            <h4 className="font-mono text-[10px] text-zinc-700 uppercase tracking-widest">Platform</h4>
            <nav className="flex flex-col space-y-3">
              <Link href="#showroom" className="text-sm text-zinc-500 hover:text-white transition-colors">Registry Showroom</Link>
              <Link href="#journey" className="text-sm text-zinc-500 hover:text-white transition-colors">Trade Journey</Link>
            </nav>
          </div>

          {/* Col 3: Navigation - Infrastructure */}
          <div className="flex flex-col space-y-5">
            <h4 className="font-mono text-[10px] text-zinc-700 uppercase tracking-widest">Architecture</h4>
            <nav className="flex flex-col space-y-3">
              <Link href="#problem" className="text-sm text-zinc-500 hover:text-white transition-colors">The Problem</Link>
              <Link href="#solution" className="text-sm text-zinc-500 hover:text-white transition-colors">Sovereign OS</Link>
            </nav>
          </div>

          {/* Col 4: Contact & Legal */}
          <div className="flex flex-col space-y-5">
            <h4 className="font-mono text-[10px] text-zinc-700 uppercase tracking-widest">Contact</h4>
            <nav className="flex flex-col space-y-3">
              <a href="mailto:founder@hindtradeai.in" className="text-sm text-zinc-500 hover:text-white transition-colors">
                founder@hindtradeai.in
              </a>
              <Link href="#" className="text-sm text-zinc-500 hover:text-white transition-colors">Privacy Policy</Link>
              <Link href="#" className="text-sm text-zinc-500 hover:text-white transition-colors">Terms of Trade</Link>
            </nav>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="border-t border-zinc-800/60 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <span className="font-mono text-[10px] text-zinc-600">
            © 2026 HindTrade AI. All rights reserved.
          </span>
          <span className="font-mono text-[10px] text-zinc-600 uppercase tracking-widest">
            Sovereign Trade Infrastructure.
          </span>
        </div>

      </div>
    </footer>
  );
}

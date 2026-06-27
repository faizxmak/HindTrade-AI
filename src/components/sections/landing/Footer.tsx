import React from 'react';
import Link from 'next/link';

export function Footer() {
  return (
    <footer className="bg-[#000000] border-t border-white/5 pt-16 md:pt-20 pb-8 md:pb-10 text-zinc-400 font-sans relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 relative z-10">
        
        {/* Main 4-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16 md:mb-20">
          
          {/* Column 1: Brand */}
          <div className="flex flex-col space-y-4 md:space-y-6">
            <div className="flex items-center space-x-3.5">
              <img
                src="/images/LOGO.png"
                alt="Konark Chakra"
                className="h-6 w-6 sm:h-8 sm:w-8 invert brightness-[1.5] contrast-[1.2] sepia-[0.8] hue-rotate-[-10deg] saturate-[1.5] object-contain"
              />
              <div className="font-sans text-lg sm:text-xl font-extralight tracking-[0.18em] text-[#F9F6EE]/90">
                HINDTRADE AI
              </div>
            </div>
            <p className="text-xs sm:text-sm font-light leading-relaxed tracking-wide">
              Trade Trust Operating System 
            </p>
          </div>

          {/* Column 2: Navigation */}
          <div className="flex flex-col">
            <h4 className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-600 mb-6">Navigation</h4>
            <ul className="flex flex-col">
              <li><Link href="/#problem" className="font-sans text-sm text-zinc-400 hover:text-white transition-colors duration-300 block mb-4">Problem</Link></li>
              <li><Link href="/#solution" className="font-sans text-sm text-zinc-400 hover:text-white transition-colors duration-300 block mb-4">Solution</Link></li>
              <li><Link href="/#audit-vault" className="font-sans text-sm text-zinc-400 hover:text-white transition-colors duration-300 block mb-4">Audit Vault</Link></li>
              <li><Link href="/#journey" className="font-sans text-sm text-zinc-400 hover:text-white transition-colors duration-300 block mb-4">Our Journey</Link></li>
              <li><Link href="/#founding-cohort" className="font-sans text-sm text-zinc-400 hover:text-white transition-colors duration-300 block mb-4">Founding Cohort</Link></li>
            </ul>
          </div>

          {/* Column 3: Trust & Social */}
          <div className="flex flex-col">
            <h4 className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-600 mb-6">Trust & Network</h4>
            
            <ul className="flex flex-col mb-6">
              <li><span className="font-sans text-sm text-zinc-400 block mb-4 cursor-default hover:text-white transition-colors duration-300">IIT ROPAR TBIF</span></li>
              <li><span className="font-sans text-sm text-zinc-400 block mb-4 cursor-default hover:text-white transition-colors duration-300">GITEX</span></li>
              <li><span className="font-sans text-sm text-zinc-400 block mb-4 cursor-default hover:text-white transition-colors duration-300">WIKIEXPO</span></li>
              <li><span className="font-sans text-sm text-zinc-400 block mb-4 cursor-default hover:text-white transition-colors duration-300">PVT LTD</span></li>
            </ul>

            <ul className="flex flex-col">
              <li>
                <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="font-sans text-sm text-zinc-400 hover:text-white transition-colors duration-300 block mb-4">
                  X (Twitter)
                </a>
              </li>
              <li>
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="font-sans text-sm text-zinc-400 hover:text-white transition-colors duration-300 block mb-4">
                  LinkedIn
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact & Legal */}
          <div className="flex flex-col">
            <h4 className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-600 mb-6">Contact & Legal</h4>
            <ul className="flex flex-col">
              <li>
                <a href="https://wa.me/916283849492" target="_blank" rel="noopener noreferrer" className="font-sans text-sm text-zinc-400 hover:text-white transition-colors duration-300 block mb-4">
                  WhatsApp: +91 62838 49492
                </a>
              </li>
              <li>
                <a href="mailto:founder@hindtradeai.in" className="font-sans text-sm text-zinc-400 hover:text-white transition-colors duration-300 block mb-4">
                  Email: founder@hindtradeai.in
                </a>
              </li>
              <li>
                <Link href="/privacy" className="font-sans text-sm text-zinc-400 hover:text-white transition-colors duration-300 block mb-4">Privacy Policy</Link>
              </li>
              <li>
                <Link href="/terms" className="font-sans text-sm text-zinc-400 hover:text-white transition-colors duration-300 block mb-4">Terms of Service</Link>
              </li>
              <li>
                <Link href="/auth/login" className="font-sans text-sm text-zinc-600 hover:text-zinc-400 transition-colors duration-300 block mb-4">Partner Login</Link>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/5 pt-6 md:pt-8 flex flex-col md:flex-row justify-between items-center text-[10px] md:text-xs font-light tracking-[0.15em] md:tracking-widest text-zinc-600 uppercase text-center md:text-left gap-4 md:gap-0">
          <p>© 2026 HindTrade AI Private Limited. All rights reserved</p>
          <div className="flex items-center justify-center gap-3 md:gap-4">
            <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse"></span>
            <span>Institutional Grade Infrastructure</span>
          </div>
        </div>

      </div>
    </footer>
  );
}

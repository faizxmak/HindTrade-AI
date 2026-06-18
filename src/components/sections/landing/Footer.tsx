import React from 'react';
import Link from 'next/link';

export function Footer() {
  return (
    <footer className="bg-[#000000] border-t border-[#D4AF37]/20 pt-16 md:pt-20 pb-8 md:pb-10 text-zinc-400 font-sans relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 relative z-10">
        
        {/* Main 4-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 md:gap-12 lg:gap-8 mb-16 md:mb-20">
          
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
          <div className="flex flex-col space-y-4 md:space-y-6">
            <h4 className="font-serif text-[#F9F6EE] text-base md:text-lg tracking-wider">Navigation</h4>
            <ul className="flex flex-col text-sm font-light tracking-wide">
              <li><Link href="#problem" className="hover:text-[#D4AF37] transition-all duration-300 min-h-[44px] flex items-center">Problem</Link></li>
              <li><Link href="#solution" className="hover:text-[#D4AF37] transition-all duration-300 min-h-[44px] flex items-center">Solution</Link></li>
              <li><Link href="#audit-vault" className="hover:text-[#D4AF37] transition-all duration-300 min-h-[44px] flex items-center">Audit Vault</Link></li>
              <li><Link href="#journey" className="hover:text-[#D4AF37] transition-all duration-300 min-h-[44px] flex items-center">Our Journey</Link></li>
              <li><Link href="#founding-cohort" className="hover:text-[#D4AF37] transition-all duration-300 min-h-[44px] flex items-center">Founding Cohort</Link></li>
            </ul>
          </div>

          {/* Column 3: Trust & Social */}
          <div className="flex flex-col space-y-4 md:space-y-6">
            <h4 className="font-serif text-[#F9F6EE] text-base md:text-lg tracking-wider">Trust & Network</h4>
            
            {/* Text-based Trust Badges (acting as placeholder logos) */}
            <div className="flex flex-wrap gap-4 text-[10px] sm:text-xs font-serif tracking-[0.1em] text-zinc-500">
              <span className="hover:text-[#F9F6EE] transition-all duration-300">IIT ROPAR TBIF</span>
              <span className="text-zinc-700">|</span>
              <span className="hover:text-[#F9F6EE] transition-all duration-300">GITEX</span>
              <span className="text-zinc-700">|</span>
              <span className="hover:text-[#F9F6EE] transition-all duration-300">WIKIEXPO</span>
              <span className="text-zinc-700">|</span>
              <span className="hover:text-[#F9F6EE] transition-all duration-300">PVT LTD</span>
            </div>

            <div className="flex flex-col text-sm font-light tracking-wide">
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="hover:text-[#D4AF37] transition-all duration-300 min-h-[44px] flex items-center">
                X (Twitter)
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:text-[#D4AF37] transition-all duration-300 min-h-[44px] flex items-center">
                LinkedIn
              </a>
            </div>
          </div>

          {/* Column 4: Contact & Legal */}
          <div className="flex flex-col space-y-4 md:space-y-6">
            <h4 className="font-serif text-[#F9F6EE] text-base md:text-lg tracking-wider">Contact & Legal</h4>
            <ul className="flex flex-col text-sm font-light tracking-wide">
              <li>
                <a href="https://wa.me/916283849492" target="_blank" rel="noopener noreferrer" className="hover:text-[#D4AF37] transition-all duration-300 min-h-[44px] flex items-center">
                  WhatsApp: +91 62838 49492
                </a>
              </li>
              <li>
                <a href="mailto:founder@hindtradeai.in" className="hover:text-[#D4AF37] transition-all duration-300 min-h-[44px] flex items-center">
                  Email: founder@hindtradeai.in
                </a>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-[#D4AF37] transition-all duration-300 min-h-[44px] flex items-center">Privacy Policy</Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-[#D4AF37] transition-all duration-300 min-h-[44px] flex items-center">Terms of Service</Link>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/5 pt-6 md:pt-8 flex flex-col md:flex-row justify-between items-center text-[10px] md:text-xs font-light tracking-[0.15em] md:tracking-widest text-zinc-600 uppercase text-center md:text-left gap-4 md:gap-0">
          <p>© 2026 HindTrade AI Private Limited. All rights reserved</p>
          <div className="flex items-center justify-center gap-3 md:gap-4">
            <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]/50"></span>
            <span>Institutional Grade infrastructure</span>
          </div>
        </div>

      </div>
    </footer>
  );
}

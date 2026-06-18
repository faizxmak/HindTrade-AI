'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export function LandingHeader() {
  const router = useRouter();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="border-b border-white/5 bg-[#0A0A0A] md:bg-[#0A0A0A]/95 md:backdrop-blur-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 md:h-20 flex items-center justify-between">
        <div className="flex items-center space-x-2 sm:space-x-3.5">
          <img
            src="/images/LOGO.png"
            alt="Konark Chakra"
            className="h-6 w-6 sm:h-8 sm:w-8 invert brightness-[1.5] contrast-[1.2] sepia-[0.8] hue-rotate-[-10deg] saturate-[1.5] object-contain"
          />
          <div className="font-sans text-lg sm:text-xl font-extralight tracking-[0.18em] text-[#F9F6EE]/90">
            HINDTRADE AI
          </div>
        </div>
        
        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center space-x-10 text-sm font-medium text-slate-400">
          <a href="#problem" className="hover:text-[#D4CAA3] transition-colors min-h-[44px] flex items-center">Problem</a>
          <a href="#solution" className="hover:text-[#D4CAA3] transition-colors min-h-[44px] flex items-center">Solution</a>
          <Link href="/audit-vault" className="hover:text-[#D4CAA3] transition-colors font-semibold text-[#D4CAA3] min-h-[44px] flex items-center">Audit Vault</Link>
          <a href="#journey" className="hover:text-[#D4CAA3] transition-colors min-h-[44px] flex items-center">Our Journey</a>
        </nav>
        
        <div className="hidden md:flex items-center gap-4">
          <Button
            variant="ghost"
            onClick={() => router.push('/auth/login')}
            className="text-[#E5E5E5]/80 hover:text-[#D4CAA3] hover:bg-transparent tracking-[0.15em] font-sans text-[11px] uppercase h-10 px-6 border border-white/10 hover:border-[#D4CAA3]/50 transition-all rounded-none min-h-[44px]"
          >
            SIGN IN
          </Button>
          <Button
            onClick={() => router.push('/auth/signup')}
            className="bg-[#D4CAA3] text-[#0A0A0A] hover:bg-[#c5b992] font-bold tracking-[0.15em] font-sans text-[11px] uppercase rounded-none px-6 h-10 transition-all hover:scale-[1.02] min-h-[44px]"
          >
            DEPLOY AGENT
          </Button>
        </div>

        {/* Mobile Hamburger Button */}
        <button 
          className="md:hidden text-[#D4CAA3] min-w-[44px] min-h-[44px] flex items-center justify-center focus:outline-none"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle Navigation Menu"
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: '100vh', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden fixed top-16 left-0 w-full bg-[#0A0A0A] border-t border-white/5 overflow-y-auto flex flex-col z-40"
          >
            <nav className="flex flex-col items-center pt-8 space-y-6 text-sm font-medium text-slate-400">
              <a href="#problem" onClick={() => setIsMenuOpen(false)} className="hover:text-[#D4CAA3] transition-colors min-h-[44px] flex items-center w-full justify-center">Problem</a>
              <a href="#solution" onClick={() => setIsMenuOpen(false)} className="hover:text-[#D4CAA3] transition-colors min-h-[44px] flex items-center w-full justify-center">Solution</a>
              <Link href="/audit-vault" onClick={() => setIsMenuOpen(false)} className="hover:text-[#D4CAA3] transition-colors font-semibold text-[#D4CAA3] min-h-[44px] flex items-center w-full justify-center">Audit Vault</Link>
              <a href="#journey" onClick={() => setIsMenuOpen(false)} className="hover:text-[#D4CAA3] transition-colors min-h-[44px] flex items-center w-full justify-center">Our Journey</a>
            </nav>
            <div className="flex flex-col items-center gap-4 mt-8 px-6 pb-24">
              <Button
                variant="ghost"
                onClick={() => { setIsMenuOpen(false); router.push('/auth/login'); }}
                className="w-full text-[#E5E5E5]/80 hover:text-[#D4CAA3] hover:bg-transparent tracking-[0.15em] font-sans text-[11px] uppercase h-12 border border-white/10 hover:border-[#D4CAA3]/50 transition-all rounded-none min-h-[44px]"
              >
                SIGN IN
              </Button>
              <Button
                onClick={() => { setIsMenuOpen(false); router.push('/auth/signup'); }}
                className="w-full bg-[#D4CAA3] text-[#0A0A0A] hover:bg-[#c5b992] font-bold tracking-[0.15em] font-sans text-[11px] uppercase rounded-none h-12 transition-all min-h-[44px]"
              >
                DEPLOY AGENT
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

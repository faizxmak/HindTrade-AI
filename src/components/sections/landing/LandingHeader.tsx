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
          <Link href="/#problem" className="hover:text-white transition-colors min-h-[44px] flex items-center">Problem</Link>
          <Link href="/#solution" className="hover:text-white transition-colors min-h-[44px] flex items-center">Solution</Link>
          <Link href="/showroom" className="hover:text-white transition-colors min-h-[44px] flex items-center">Industry</Link>
          <Link href="/chat" className="hover:text-white transition-colors min-h-[44px] flex items-center">Talk with Agent</Link>
          <Link href="/#journey" className="hover:text-white transition-colors min-h-[44px] flex items-center">Our Journey</Link>
        </nav>

        {/* Admin Portal Link */}
        <div className="hidden md:flex items-center justify-end w-[150px]">
          <Link href="/admin/rfq/create" className="text-[10px] font-mono text-[#D4CAA3] border border-[#D4CAA3]/30 px-4 py-2 hover:bg-[#D4CAA3]/10 transition-colors uppercase tracking-[0.2em]">
            Admin
          </Link>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          className="md:hidden text-white min-w-[48px] min-h-[48px] flex items-center justify-center focus:outline-none"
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
            className="md:hidden fixed top-16 left-0 w-full h-[calc(100vh-4rem)] bg-black/95 backdrop-blur-2xl border-t border-white/5 overflow-y-auto flex flex-col z-40"
          >
            <nav className="flex flex-col items-center justify-center flex-1 space-y-10">
              <Link href="/#problem" onClick={() => setIsMenuOpen(false)} className="font-serif text-4xl text-white hover:text-[#D4CAA3] transition-colors min-h-[48px] flex items-center justify-center">Problem</Link>
              <Link href="/#solution" onClick={() => setIsMenuOpen(false)} className="font-serif text-4xl text-white hover:text-[#D4CAA3] transition-colors min-h-[48px] flex items-center justify-center">Solution</Link>
              <Link href="/showroom" onClick={() => setIsMenuOpen(false)} className="font-serif text-4xl text-white hover:text-[#D4CAA3] transition-colors min-h-[48px] flex items-center justify-center">Industry</Link>
              <Link href="/chat" onClick={() => setIsMenuOpen(false)} className="font-serif text-4xl text-white hover:text-[#D4CAA3] transition-colors min-h-[48px] flex items-center justify-center">Talk with Agent</Link>
              <Link href="/#journey" onClick={() => setIsMenuOpen(false)} className="font-serif text-4xl text-white hover:text-[#D4CAA3] transition-colors min-h-[48px] flex items-center justify-center">Our Journey</Link>
              <Link href="/admin/rfq/create" onClick={() => setIsMenuOpen(false)} className="font-mono text-sm tracking-[0.2em] text-[#D4CAA3] uppercase border border-[#D4CAA3]/30 px-6 py-3 mt-4 hover:bg-[#D4CAA3]/10 transition-colors flex items-center justify-center">Admin Portal</Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

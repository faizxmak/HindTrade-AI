"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export function ShowroomNav() {
  const router = useRouter();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 w-full border-b border-white/5 bg-[#0A0A0A] md:bg-[#0A0A0A]/95 md:backdrop-blur-sm z-[100]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 md:h-20 flex items-center justify-between">
        <Link href="/" className="flex items-center space-x-2 sm:space-x-3.5">
          <img
            src="/images/LOGO.png"
            alt="Konark Chakra"
            className="h-6 w-6 sm:h-8 sm:w-8 invert brightness-[1.5] contrast-[1.2] sepia-[0.8] hue-rotate-[-10deg] saturate-[1.5] object-contain"
          />
          <div className="font-sans text-lg sm:text-xl font-extralight tracking-[0.18em] text-[#F9F6EE]/90">
            HINDTRADE AI
          </div>
        </Link>
        
        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center space-x-10 text-sm font-medium text-slate-400">
          <a href="/showroom#industries" className="hover:text-[#D4CAA3] transition-colors min-h-[44px] flex items-center">Industries</a>
          <a href="/showroom#services" className="hover:text-[#D4CAA3] transition-colors min-h-[44px] flex items-center">Services</a>
          <a href="/showroom#more" className="hover:text-[#D4CAA3] transition-colors min-h-[44px] flex items-center">More</a>
        </nav>
        
        <div className="hidden md:flex items-center gap-4">
          <Link href="/login" className="font-mono text-xs text-zinc-500 hover:text-[#D4CAA3] transition-colors tracking-widest uppercase">
            [ CLIENT LOGIN ]
          </Link>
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
            className="md:hidden fixed top-16 md:top-20 left-0 w-full bg-[#0A0A0A] border-t border-white/5 overflow-y-auto flex flex-col z-40"
          >
            <nav className="flex flex-col items-center pt-8 space-y-6 text-sm font-medium text-slate-400">
              <a href="/showroom#industries" onClick={() => setIsMenuOpen(false)} className="hover:text-[#D4CAA3] transition-colors min-h-[44px] flex items-center w-full justify-center">Industries</a>
              <a href="/showroom#services" onClick={() => setIsMenuOpen(false)} className="hover:text-[#D4CAA3] transition-colors min-h-[44px] flex items-center w-full justify-center">Services</a>
              <a href="/showroom#more" onClick={() => setIsMenuOpen(false)} className="hover:text-[#D4CAA3] transition-colors min-h-[44px] flex items-center w-full justify-center">More</a>
            </nav>
            <div className="flex flex-col items-center gap-4 mt-8 px-6 pb-24">
              <Link href="/login" className="font-mono text-xs text-zinc-500 hover:text-[#D4CAA3] transition-colors tracking-widest uppercase">
                [ CLIENT LOGIN ]
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

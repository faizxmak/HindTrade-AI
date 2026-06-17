'use client';

import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';

export function LandingHeader() {
  const router = useRouter();

  return (
    <header className="border-b border-white/5 bg-[#0A0A0A]/95 backdrop-blur-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <div className="flex items-center space-x-3.5">
          <img
            src="/images/LOGO.png"
            alt="Konark Chakra"
            className="h-8 w-8 invert brightness-[1.5] contrast-[1.2] sepia-[0.8] hue-rotate-[-10deg] saturate-[1.5] object-contain"
          />
          <div className="font-sans text-xl font-extralight tracking-[0.18em] text-[#F9F6EE]/90">
            HINDTRADE AI
          </div>
        </div>
        <nav className="hidden md:flex items-center space-x-10 text-sm font-medium text-slate-400">
          <a href="#problem" className="hover:text-[#D4CAA3] transition-colors">Problem</a>
          <a href="#solution" className="hover:text-[#D4CAA3] transition-colors">Solution</a>
          <Link href="/audit-vault" className="hover:text-[#D4CAA3] transition-colors font-semibold text-[#D4CAA3]">Audit Vault</Link>
          <a href="#journey" className="hover:text-[#D4CAA3] transition-colors">Our Journey</a>
        </nav>
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            onClick={() => router.push('/auth/login')}
            className="hidden md:flex text-[#E5E5E5]/80 hover:text-[#D4CAA3] hover:bg-transparent tracking-[0.15em] font-sans text-[11px] uppercase h-10 px-6 border border-white/10 hover:border-[#D4CAA3]/50 transition-all rounded-none"
          >
            SIGN IN
          </Button>
          <Button
            onClick={() => router.push('/auth/signup')}
            className="bg-[#D4CAA3] text-[#0A0A0A] hover:bg-[#c5b992] font-bold tracking-[0.15em] font-sans text-[11px] uppercase rounded-none px-6 h-10 transition-all hover:scale-[1.02]"
          >
            DEPLOY AGENT
          </Button>
        </div>
      </div>
    </header>
  );
}

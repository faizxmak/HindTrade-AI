'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import VoiceChat from '@/components/showroom/dossier/VoiceChat';
import { useChatStore } from '@/store/chat-store';

export function LandingHero() {
  const router = useRouter();
  const setChatOpen = useChatStore((state) => state.setOpen);

  return (
    <div className="relative w-full min-h-[100svh] flex flex-col justify-between bg-[#0A0A0A] overflow-hidden select-none px-4 pt-14 md:pt-16 pb-16">

      {/* 1. THE GENUINE UN-DIMMED BACKGROUND LAYER (Locked Coordinates) */}
      <div
        className="absolute inset-0 w-full h-full pointer-events-none select-none z-0 opacity-100 transition-all duration-500 filter brightness-100 contrast-100 md:scale-110 origin-center"
        style={{
          backgroundImage: `url('/images/pexels-fatih-turan-63325184-12810604.jpg')`,
          backgroundSize: 'cover',
          backgroundPosition: '62% 70%',
        }}
      />

      {/* Ambient Vignette Linear Edge Protectors */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0A]/60 via-transparent to-[#0A0A0A]/95 z-10 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0A]/20 via-transparent to-[#0A0A0A]/20 z-10 pointer-events-none" />

      {/* 2. FOREGROUND CONTENT: ELEVATED UPPER LAYER ANCHOR (Pulled into Sky Zone) */}
      <div className="relative z-20 flex flex-col items-center text-center max-w-7xl mx-auto space-y-3.5 w-full">

        {/* Open Luxury Top Banner Element with Kinetic Apple Slide Reveal */}
        <div className="relative block overflow-hidden py-1">
          <span
            className="inline-block uppercase text-[9px] sm:text-[10px] font-semibold text-[#D4CAA3] opacity-0 antialiased tracking-[0.3em] md:tracking-[0.65em] drop-shadow-[0_2px_10px_rgba(0,0,0,0.95)]"
            style={{
              animation: 'appleLuxuryBannerReveal 1.3s cubic-bezier(0.16, 1, 0.3, 1) 0.1s forwards',
              fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif',
            }}
          >
            ABSOLUTE SHIPMENT ACCOUNTABILITY.
          </span>
        </div>

        {/* Single Line Luxury Title Heading - Optimized Spacing */}
        <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl tracking-tight text-white leading-tight drop-shadow-[0_4px_24px_rgba(0,0,0,0.95)] [text-wrap:balance]">
          Sovereign Trade Infrastructure.
        </h1>

        {/* Premium Thin Axis Vector Accent Split Line */}
        <div className="w-20 h-[1px] bg-gradient-to-r from-transparent via-[#D4CAA3]/50 to-transparent mt-0.5" />
      </div>


      {/* 3. FOREGROUND CONTENT: LOWER LAYER ANCHOR (Shifted Down Onto Sea Layer) */}
      <div className="relative z-20 flex flex-col items-center text-center max-w-5xl mx-auto space-y-6 w-full mt-auto">

        <p className="font-sans text-xs md:text-sm tracking-[0.1em] md:tracking-[0.2em] text-zinc-200 max-w-4xl mx-auto leading-[2.2] uppercase font-light drop-shadow-[0_2px_14px_rgba(0,0,0,1)] [text-wrap:balance]">
          Bridge the gap between global demand and Indian manufacturing. Real-time factory visibility, AI-verified compliance, and direct-to-source procurement.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2 drop-shadow-[0_4px_20px_rgba(0,0,0,0.8)] w-full sm:w-auto">
          <button
            onClick={() => router.push('/showroom')}
            className="w-full sm:w-auto px-8 py-3.5 bg-black text-white border border-white/20 font-sans text-[10px] tracking-[0.25em] font-bold uppercase hover:border-[#D4CAA3] hover:text-[#D4CAA3] transition-all duration-300 rounded-none min-h-[44px] flex items-center justify-center"
          >
            EXPLORE LIQUID BLANKS
          </button>
          
          {/* Ekayan Voice Activation */}
          <button 
            onClick={() => setChatOpen(true)}
            className="flex items-center gap-4 pl-6 pr-2 py-1 bg-black border border-[#D4AF37]/50 rounded-none w-full sm:w-auto min-h-[44px] justify-between transition-all duration-300 hover:border-[#D4AF37] shadow-[0_0_15px_rgba(212,175,55,0.3)] hover:shadow-[0_0_25px_rgba(212,175,55,0.5)]"
          >
            <span className="text-[10px] tracking-[0.25em] uppercase text-[#D4CAA3] font-bold mt-0.5">
              TALK WITH EKAYAN
            </span>
            <div className="scale-75 origin-right" onClick={(e) => e.stopPropagation()}>
              <VoiceChat dossierData={{ context: "Landing Page Inquiry" }} />
            </div>
          </button>
        </div>

      </div>

      {/* Embedded High-Fidelity Kinetic Keyframe Core Engines */}
      <style dangerouslySetInnerHTML={{
        __html: `
        @keyframes appleLuxuryBannerReveal {
          0% {
            opacity: 0;
            transform: translate3d(0, 30px, 0);
            filter: blur(3px);
          }
          100% {
            opacity: 1;
            transform: translate3d(0, 0, 0);
            filter: blur(0);
          }
        }
      `}} />
    </div>
  );
}

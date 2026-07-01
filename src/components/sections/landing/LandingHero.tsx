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

        <div className="flex flex-col sm:flex-row items-center justify-center gap-8 sm:gap-6 pt-6 drop-shadow-[0_4px_20px_rgba(0,0,0,0.8)] w-full sm:w-auto">
          
          {/* Button 1 */}
          <button
            onClick={() => router.push('/showroom')}
            className="relative group flex items-center justify-center px-8 py-3.5 bg-[#050505] border border-white/10 rounded-none w-full sm:w-auto min-h-[48px] transition-all duration-500 hover:border-[#D4CAA3]/40 shadow-[0_0_20px_rgba(0,0,0,0.9)] hover:shadow-[0_0_30px_rgba(212,202,163,0.15)]"
          >
            <div className="absolute inset-0 bg-[#D4CAA3]/[0.02] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
            <span className="relative z-10 text-[10px] tracking-[0.25em] uppercase text-zinc-300 group-hover:text-white transition-colors duration-300 font-bold mt-0.5">
              EXPLORE LIQUID BLANKS
            </span>
          </button>
          
          {/* Button 2 (Ekayan) */}
          <div className="relative w-full sm:w-auto flex flex-col items-center">
            {/* Animated Marketing Message Above Button */}
            <div className="absolute -top-7 sm:-top-8 w-max">
              <span className="text-[9px] uppercase tracking-[0.2em] text-[#D4CAA3] animate-pulse drop-shadow-md">
                Hire Your Chief Sales Officer
              </span>
            </div>
            
            <button 
              onClick={() => router.push('/chat')}
              className="relative group flex items-center justify-center px-8 py-3.5 bg-[#050505] border border-white/10 rounded-none w-full sm:w-auto min-h-[48px] transition-all duration-500 hover:border-[#D4CAA3]/40 shadow-[0_0_20px_rgba(0,0,0,0.9)] hover:shadow-[0_0_30px_rgba(212,202,163,0.15)]"
            >
              <div className="absolute inset-0 bg-[#D4CAA3]/[0.02] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
              <span className="relative z-10 text-[10px] tracking-[0.25em] uppercase text-[#D4CAA3] group-hover:text-white transition-colors duration-300 font-bold mt-0.5">
                TALK WITH EKAYAN
              </span>
            </button>
          </div>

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

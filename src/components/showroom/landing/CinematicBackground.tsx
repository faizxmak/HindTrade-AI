"use client";

import React from "react";

const NOISE_SVG = `data:image/svg+xml;base64,PHN2ZyB2aWV3Qm94PSIwIDAgMjAwIDIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZmlsdGVyIGlkPSJub2lzZUZpbHRlciI+PGZlVHVyYnVsZW5jZSB0eXBlPSJmcmFjdGFsTm9pc2UiIGJhc2VGcmVxdWVuY3k9IjAuODUiIG51bU9jdGF2ZXM9IjMiIHN0aXRjaFRpbGVzPSJzdGl0Y2giLz48L2ZpbHRlcj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWx0ZXI9InVybCgibm9pc2VGaWx0ZXIpIi8+PC9zdmc+`;

export function CinematicBackground() {
  return (
    <div className="fixed inset-0 w-full h-screen z-[-1] bg-[#050505] will-change-transform">
      {/* 
        The "Split" Architecture: 
        Left side is inherently #050505 from the parent. 
        Right side features the background video masked to only bleed through on the right.
      */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover object-right-bottom opacity-100 brightness-50 contrast-125 saturate-110"
        style={{ 
          // Masking the video so it fades out completely on the left side but is fully visible on the right
          maskImage: "linear-gradient(to right, transparent 0%, transparent 20%, black 70%)",
          WebkitMaskImage: "linear-gradient(to right, transparent 0%, transparent 20%, black 70%)"
        }}
      >
        <source src="/showroom/backgrounds/159021-818026286_medium.mp4" type="video/mp4" />
      </video>

      {/* CRITICAL: The Grainy Matte Overlay (Use normal opacity or screen on dark backgrounds) */}
      <div 
        className="pointer-events-none absolute inset-0 opacity-[0.06]" 
        style={{ backgroundImage: `url('${NOISE_SVG}')` }} 
      />
    </div>
  );
}

'use client';

import React from 'react';
import { motion } from 'framer-motion';

export function AnnouncementMarquee() {
  // A single repeated text block with the separator and editorial CTA
  const Item = () => (
    <span className="flex items-center">
      HERE IS THE 2026 EXPORT REALITY REPORT
      <span className="ml-3 underline underline-offset-4 decoration-white/30 group-hover:decoration-white transition-colors duration-300">
        READ →
      </span>
      <span className="text-white/20 px-6">✦</span>
    </span>
  );

  return (
    <a
      href="/manifesto"
      target="_blank"
      rel="noopener noreferrer"
      className="block sticky top-[64px] md:top-[80px] z-40 w-full bg-[#0A0A0A] border-b border-white/5 py-2.5 md:py-3 overflow-hidden group cursor-pointer focus:outline-none min-h-[44px]"
    >
      <div className="flex items-center w-full relative pointer-events-none h-full">
        <div className="flex flex-nowrap overflow-hidden w-full">
          <motion.div
            className="flex whitespace-nowrap text-[9px] md:text-[11px] font-sans tracking-[0.15em] md:tracking-[0.2em] text-white/90 uppercase items-center"
            animate={{ x: ["0%", "-50%"] }}
            transition={{
              repeat: Infinity,
              ease: "linear",
              duration: 45, // Slow, meditative pulse
            }}
          >
            {/* Array is mapped twice to create the infinite scroll seamless loop */}
            <div className="flex items-center pr-6">
              {Array(6).fill(0).map((_, i) => <Item key={`a-${i}`} />)}
            </div>
            <div className="flex items-center pr-6">
              {Array(6).fill(0).map((_, i) => <Item key={`b-${i}`} />)}
            </div>
          </motion.div>
        </div>
      </div>
    </a>
  );
}

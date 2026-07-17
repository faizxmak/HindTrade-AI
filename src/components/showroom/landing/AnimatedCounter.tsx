"use client";

import React, { useEffect, useRef } from "react";
import { motion, useInView, useSpring, useTransform } from "framer-motion";

interface AnimatedCounterProps {
  value: number;
  label: string;
  delay?: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
  showLiveIndicator?: boolean;
  asymmetric?: boolean;
}

export function AnimatedCounter({
  value,
  label,
  delay = 0,
  prefix = "",
  suffix = "",
  duration = 2000, // Ms
  showLiveIndicator = false,
  asymmetric = false,
}: AnimatedCounterProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  const springValue = useSpring(0, {
    stiffness: 40,
    damping: 15,
    mass: 0.8,
  });

  useEffect(() => {
    if (isInView) {
      setTimeout(() => {
        springValue.set(value);
      }, delay * 1000);
    }
  }, [isInView, value, delay, springValue]);

  // Round the value for display
  const displayValue = useTransform(springValue, (current) => Math.round(current));

  return (
    <div ref={ref} className="relative flex flex-col h-full w-full justify-between items-start text-left p-6">
      {/* Top Row: Label and Live Indicator */}
      <div className="flex justify-between items-start w-full">
        <div className="text-[10px] uppercase tracking-[0.2em] text-zinc-500 font-medium font-mono">
          {label}
        </div>
        {showLiveIndicator && (
          <div className="w-1.5 h-1.5 rounded-full bg-[#D4CAA3]/70 animate-pulse mt-1" />
        )}
      </div>

      {/* Bottom Row: Massive Value */}
      <div className="w-full text-left mt-auto">
        <span className="font-serif text-5xl lg:text-6xl text-white font-light tracking-tight">
          {prefix}
          <motion.span>{displayValue}</motion.span>
          {suffix}
        </span>
      </div>
    </div>
  );
}

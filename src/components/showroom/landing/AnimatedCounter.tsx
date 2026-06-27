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

  if (asymmetric) {
    return (
      <div ref={ref} className="relative flex flex-col h-full w-full justify-between items-start text-left bg-transparent">
        {showLiveIndicator && (
          <div className="absolute top-6 right-6 w-1 h-1 rounded-full bg-[#22D3EE] animate-pulse" />
        )}
        <div className="w-full text-left pt-6 pl-6 pr-6">
          <span className="font-serif text-6xl md:text-7xl text-white font-light tracking-tight">
            {prefix}
            <motion.span>{displayValue}</motion.span>
            {suffix}
          </span>
        </div>
        <div className="w-full text-right pb-6 pl-6 pr-6 mt-6 flex justify-end">
          <div className="font-mono text-xs tracking-widest text-zinc-400 uppercase">
            {label}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div ref={ref} className="relative flex flex-col h-full w-full justify-between items-start text-left bg-transparent">
      {showLiveIndicator && (
        <div className="absolute top-6 right-6 w-1 h-1 rounded-full bg-[#22D3EE] animate-pulse" />
      )}
      <div className="w-full text-left pt-6 pl-6 pr-6">
        <div className="font-mono text-[10px] tracking-widest text-zinc-400 uppercase w-full">
          {label}
        </div>
      </div>
      <div className="flex items-baseline gap-1 w-full text-left pl-6 pb-6 pr-6 mt-6">
        <div className="border-b border-white/5 pb-2 w-full">
          <span className="font-serif text-4xl text-white font-light tracking-tight">
            {prefix}
            <motion.span>{displayValue}</motion.span>
            {suffix}
          </span>
        </div>
      </div>
    </div>
  );
}

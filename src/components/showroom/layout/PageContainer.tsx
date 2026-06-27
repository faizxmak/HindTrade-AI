"use client";

import React from "react";
import { motion } from "framer-motion";
export function PageContainer({ children }: { children: React.ReactNode }) {
  return (
    <main className="min-h-screen pt-28 pb-32 overflow-x-hidden relative">
      <div className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-12 w-full h-full">
        {children}
      </div>
    </main>
  );
}

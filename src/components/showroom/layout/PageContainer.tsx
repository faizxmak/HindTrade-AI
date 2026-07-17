"use client";

import React from "react";
import { motion } from "framer-motion";
export function PageContainer({ children }: { children: React.ReactNode }) {
  return (
    <main className="min-h-screen overflow-x-hidden relative">
      <div className="relative z-10 w-full max-w-[1600px] mx-auto px-6 lg:px-12 h-full">
        {children}
      </div>
    </main>
  );
}

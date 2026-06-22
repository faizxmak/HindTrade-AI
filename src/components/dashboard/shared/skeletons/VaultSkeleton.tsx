"use client";

import React from "react";

export function VaultSkeleton() {
  return (
    <div className="mb-16 relative z-10 max-w-7xl mx-auto animate-pulse">
      <div className="flex items-center gap-2 mb-6">
        <div className="h-4 w-64 bg-white/5 rounded" />
        <div className="h-px flex-1 bg-white/5" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 w-full">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="bg-zinc-950/40 p-6 border border-white/5 min-h-[250px] flex flex-col justify-between">
            <div className="flex items-start justify-between mb-4">
              <div className="w-10 h-10 bg-white/5 rounded" />
              <div className="w-16 h-4 bg-white/5 rounded" />
            </div>
            <div className="space-y-2 mb-4">
              <div className="h-5 w-3/4 bg-white/5 rounded" />
              <div className="h-3 w-1/2 bg-white/5 rounded" />
            </div>
            <div className="h-10 w-full bg-white/5 rounded mt-4" />
          </div>
        ))}
      </div>
    </div>
  );
}

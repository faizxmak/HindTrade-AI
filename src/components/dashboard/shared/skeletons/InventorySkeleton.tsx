"use client";

import React from "react";

export function InventorySkeleton() {
  return (
    <div className="animate-pulse w-full">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
        <div>
          <div className="h-3 w-24 bg-white/5 rounded mb-3" />
          <div className="h-8 w-48 bg-white/5 rounded" />
        </div>
        <div className="h-8 w-32 bg-white/5 rounded" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="bg-zinc-950/40 border border-white/5 p-6 min-h-[300px]">
            <div className="w-full h-40 bg-white/5 rounded mb-4" />
            <div className="h-5 w-3/4 bg-white/5 rounded mb-2" />
            <div className="h-4 w-1/2 bg-white/5 rounded" />
          </div>
        ))}
      </div>
    </div>
  );
}

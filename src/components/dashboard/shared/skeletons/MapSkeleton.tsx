"use client";

import React from "react";

interface MapSkeletonProps {
  className?: string;
  aspectRatio?: string;
}

export function MapSkeleton({ 
  className = "lg:col-span-2 bg-[#0A0A0A] border border-white/[0.06] p-8 relative overflow-hidden",
  aspectRatio = "900/450" 
}: MapSkeletonProps) {
  return (
    <div className={`${className} flex flex-col animate-pulse`}>
      <div className="h-6 w-1/3 bg-white/5 rounded mb-6" />
      <div className="relative w-full bg-white/[0.02] rounded" style={{ aspectRatio }} />
    </div>
  );
}

"use client";

import React, { useState } from "react";
import { UploadCloud } from "lucide-react";

export function DragDropMesh({ onUploadComplete }: { onUploadComplete: (file: File) => Promise<void> }) {
  const [dragActive, setDragActive] = useState(false);

  return (
    <div 
      onDragOver={(e) => { e.preventDefault(); setDragActive(true); }}
      onDragLeave={() => setDragActive(false)}
      onDrop={async (e) => {
        e.preventDefault();
        setDragActive(false);
        const file = e.dataTransfer.files?.[0];
        if (file) {
          await onUploadComplete(file);
        }
      }}
      className={`w-full min-h-[300px] border transition-all duration-300 flex flex-col items-center justify-center p-6 cursor-pointer relative ${
        dragActive 
          ? 'border-dashed border-[#D4CAA3] bg-zinc-900/60 shadow-[0_0_20px_rgba(212,202,163,0.25)]' 
          : 'border-dashed border-white/10 bg-zinc-950/20 hover:border-white/20'
      }`}
    >
      <UploadCloud className="w-5 h-5 text-zinc-500 mb-2 animate-pulse" />
      <span className="font-sans text-[9px] tracking-[0.2em] text-zinc-400 uppercase font-medium">
        Drop Custom Certificate Asset +
      </span>
      <span className="font-sans text-[8px] text-zinc-600 uppercase tracking-widest mt-1">
        or click to browse
      </span>
      <input 
        type="file" 
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) onUploadComplete(file);
        }} 
        className="absolute inset-0 opacity-0 cursor-pointer" 
        accept=".pdf,image/*" 
      />
    </div>
  );
}

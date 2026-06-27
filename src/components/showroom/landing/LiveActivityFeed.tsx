"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, FileText, Factory, FileSignature, Truck } from "lucide-react";

const FEED_ITEMS = [
  { id: 1, type: "verification", icon: <CheckCircle2 className="w-3.5 h-3.5 text-[#DEFF9A]" />, text: "Manufacturer Verified: Jalandhar Sports Co.", time: "2 min ago" },
  { id: 2, type: "hsn", icon: <FileText className="w-3.5 h-3.5 text-[#22D3EE]" />, text: "HSN Updated: Football SKU HT-SP-204", time: "5 min ago" },
  { id: 3, type: "factory", icon: <Factory className="w-3.5 h-3.5 text-[#D4CAA3]" />, text: "New Node Added: Kartarpur Woodcrafts", time: "12 min ago" },
  { id: 4, type: "rfq", icon: <FileSignature className="w-3.5 h-3.5 text-zinc-400" />, text: "RFQ Generated: Institutional Buyer (DE)", time: "18 min ago" },
  { id: 5, type: "logistics", icon: <Truck className="w-3.5 h-3.5 text-zinc-400" />, text: "Shipment Closed: FOB Mumbai", time: "43 min ago" },
  { id: 6, type: "verification", icon: <CheckCircle2 className="w-3.5 h-3.5 text-[#DEFF9A]" />, text: "Compliance Standard Added: ISO 9001", time: "1 hr ago" },
  { id: 7, type: "hsn", icon: <FileText className="w-3.5 h-3.5 text-[#22D3EE]" />, text: "AI Classification Complete: Surgical Steel", time: "1.5 hrs ago" },
];

export function LiveActivityFeed() {
  const [items, setItems] = useState(FEED_ITEMS.slice(0, 5));
  
  // Simulate new items coming in
  useEffect(() => {
    let currentIdx = 5;
    const timer = setInterval(() => {
      setItems((prev) => {
        const newItem = FEED_ITEMS[currentIdx % FEED_ITEMS.length];
        currentIdx++;
        // Add to top, remove from bottom
        return [newItem, ...prev.slice(0, 4)];
      });
    }, 6000); // New event every 6s
    
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="border border-white/[0.05] bg-[#030303] p-6 relative overflow-hidden h-full min-h-[300px]">
      <div className="flex items-center justify-between mb-6 border-b border-white/[0.05] pb-4">
        <div className="font-mono text-[9px] tracking-[0.3em] text-[#D4CAA3] uppercase">
          Network Telemetry
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-1.5 h-1.5 rounded-full bg-[#DEFF9A] animate-pulse" />
          <span className="font-mono text-[8px] text-zinc-600 uppercase tracking-widest">Live Activity</span>
        </div>
      </div>

      <div className="relative">
        {/* Subtle gradient overlay at bottom to fade out items */}
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-[#030303] to-transparent z-10 pointer-events-none" />
        
        <div className="space-y-4">
          <AnimatePresence initial={false}>
            {items.map((item, index) => (
              <motion.div
                key={`${item.id}-${index}`}
                initial={{ opacity: 0, y: -10, scale: 0.98 }}
                animate={{ opacity: 1 - (index * 0.15), y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className="flex items-start gap-3"
              >
                <div className="mt-0.5 shrink-0 bg-white/[0.03] border border-white/[0.05] p-1.5 rounded-sm">
                  {item.icon}
                </div>
                <div>
                  <div className="font-sans text-[11px] text-zinc-300 font-light leading-snug">
                    {item.text}
                  </div>
                  <div className="font-mono text-[8px] text-zinc-600 uppercase tracking-widest mt-1">
                    {item.time}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

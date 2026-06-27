"use client";

import React from "react";
import { motion } from "framer-motion";

interface Node {
  id: string;
  x: number;
  y: number;
  label: string;
  type: "hub" | "source";
  stats: { label: string; value: string }[];
}

const NODES: Node[] = [
  { 
    id: "india", 
    x: 200, 
    y: 150, 
    label: "India (Mfg)", 
    type: "source",
    stats: [{ label: "Verified Partners", value: "485" }, { label: "Export Clusters", value: "12" }]
  },
  { 
    id: "europe", 
    x: 70, 
    y: 50, 
    label: "Europe", 
    type: "hub",
    stats: [{ label: "Active Assets", value: "4,201" }, { label: "Compliance", value: "CE Verified" }]
  },
  { 
    id: "uk", 
    x: 130, 
    y: 25, 
    label: "United Kingdom", 
    type: "hub",
    stats: [{ label: "Active Assets", value: "2,350" }, { label: "Compliance", value: "UKCA" }]
  },
  { 
    id: "usa", 
    x: 20, 
    y: 140, 
    label: "USA", 
    type: "hub",
    stats: [{ label: "Active Assets", value: "8,942" }, { label: "Compliance", value: "FDA/FCC" }]
  },
  { 
    id: "brazil", 
    x: 60, 
    y: 270, 
    label: "Brazil", 
    type: "hub",
    stats: [{ label: "Active Assets", value: "1,142" }, { label: "Compliance", value: "Mercosur" }]
  },
  { 
    id: "uae", 
    x: 300, 
    y: 60, 
    label: "UAE", 
    type: "hub",
    stats: [{ label: "Active Assets", value: "2,104" }, { label: "Compliance", value: "SABER Ready" }]
  },
  { 
    id: "japan", 
    x: 380, 
    y: 120, 
    label: "Japan", 
    type: "hub",
    stats: [{ label: "Active Assets", value: "3,401" }, { label: "Compliance", value: "JIS Certified" }]
  },
  { 
    id: "australia", 
    x: 360, 
    y: 260, 
    label: "Australia", 
    type: "hub",
    stats: [{ label: "Active Assets", value: "1,850" }, { label: "Compliance", value: "Standards Aus" }]
  }
];

// Arced paths radiating 360 degrees from India at (200, 150)
const EDGES = [
  { source: "india", target: "europe", path: "M 200 150 Q 150 70 70 50" },
  { source: "india", target: "uk", path: "M 200 150 Q 190 70 130 25" },
  { source: "india", target: "usa", path: "M 200 150 Q 110 100 20 140" },
  { source: "india", target: "brazil", path: "M 200 150 Q 90 180 60 270" },
  { source: "india", target: "uae", path: "M 200 150 Q 230 70 300 60" },
  { source: "india", target: "japan", path: "M 200 150 Q 290 80 380 120" },
  { source: "india", target: "australia", path: "M 200 150 Q 310 170 360 260" }
];

export function TradeNetworkMap() {
  return (
    <div className="relative w-full flex items-center justify-center -mt-10">
      <div className="relative w-full max-w-[450px] aspect-[4/3]">
        {/* Draw edges (SVG) */}
        <svg viewBox="0 0 400 300" className="absolute inset-0 w-full h-full pointer-events-none overflow-visible">
          <defs>
            {/* Removed SVG filters for performance optimization (resolved lag issue) */}
          </defs>

          {/* Base transparent tracks */}
          {EDGES.map((edge, i) => (
            <path
              key={`base-${i}`}
              d={edge.path}
              fill="none"
              stroke="rgba(255,255,255,0.05)"
              strokeWidth="2"
            />
          ))}

          {/* Glowing animated arcs */}
          {EDGES.map((edge, i) => (
            <motion.path
              key={`glow-${i}`}
              d={edge.path}
              fill="none"
              stroke="#E8D8A6" // light antique gold glow
              strokeWidth="1.5"
              strokeLinecap="round"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ 
                pathLength: [0, 1, 1],
                opacity: [0, 1, 0]
              }}
              transition={{ 
                duration: 3, 
                repeat: Infinity, 
                delay: i * 0.8, 
                ease: "easeInOut" 
              }}
            />
          ))}

          {/* SVG Nodes for glow effects */}
          {NODES.map((node) => (
            <g key={`svg-node-${node.id}`}>
              <circle
                cx={node.x}
                cy={node.y}
                r={node.type === "source" ? "4" : "3"}
                fill={node.type === "source" ? "#E8D8A6" : "#ffffff"}
              />
              {node.type === "source" && (
                <motion.circle
                  cx={node.x}
                  cy={node.y}
                  r="4"
                  fill="none"
                  stroke="#E8D8A6"
                  strokeWidth="1"
                  initial={{ scale: 1, opacity: 0.8 }}
                  animate={{ scale: 3, opacity: 0 }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeOut" }}
                />
              )}
            </g>
          ))}
        </svg>

        {/* HTML overlay for labels and tooltips (absolutely positioned over SVG grid) */}
        {NODES.map((node) => (
          <div
            key={`html-node-${node.id}`}
            className="absolute group z-10"
            style={{ left: `${(node.x / 400) * 100}%`, top: `${(node.y / 300) * 100}%`, transform: "translate(-50%, -50%)" }}
          >
            {/* Invisible hover target area */}
            <div className="w-8 h-8 rounded-full cursor-pointer relative -top-4 -left-4" />

            {/* Label below node */}
            <div className={`absolute top-4 left-1/2 -translate-x-1/2 font-sans font-light text-[9px] tracking-[0.3em] uppercase whitespace-nowrap drop-shadow-lg ${node.type === "source" ? "text-[#E8D8A6]" : "text-zinc-400"}`}>
              {node.label}
            </div>

            {/* Hover Tooltip */}
            <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 w-40 bg-black/90 backdrop-blur-md border border-white/[0.08] p-3 opacity-0 group-hover:opacity-100 group-hover:-translate-y-1 transition-all duration-300 pointer-events-none shadow-2xl z-20">
              <div className="font-mono text-xs font-semibold tracking-[0.2em] text-white uppercase mb-2 border-b border-white/[0.1] pb-2">
                {node.label}
              </div>
              <div className="space-y-1.5">
                {node.stats.map((stat, i) => (
                  <div key={i} className="flex justify-between items-center">
                    <span className="font-mono text-[10px] text-zinc-400 font-medium">{stat.label}</span>
                    <span className="font-mono text-[10px] text-white font-semibold">{stat.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

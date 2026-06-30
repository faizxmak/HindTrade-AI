import React from "react";

export function MoqSlider({
  min,
  max,
  value,
  onChange,
}: {
  min: number;
  max: number;
  value: number;
  onChange: (v: number) => void;
}) {
  const pct = ((value - min) / (max - min)) * 100;

  return (
    <div className="mt-3 mb-1">
      <div className="relative mb-3">
        {/* Track background */}
        <div
          className="absolute top-1/2 -translate-y-1/2 left-0 right-0 h-px"
          style={{ background: "rgba(255,255,255,0.1)" }}
        />
        {/* Track fill */}
        <div
          className="absolute top-1/2 -translate-y-1/2 left-0 h-px"
          style={{
            width: `${pct}%`,
            background: "rgba(255,255,255,0.4)",
          }}
        />
        {/* Input */}
        <input
          type="range"
          min={min}
          max={max}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          className="relative w-full appearance-none bg-transparent cursor-pointer"
          style={{ height: "20px", WebkitAppearance: "none" }}
        />
      </div>
      <div className="flex justify-between">
        <span
          style={{
            fontFamily: "var(--font-space-mono)",
            fontSize: "9px",
            color: "rgba(255,255,255,0.25)",
          }}
        >
          {min.toLocaleString()} UNITS
        </span>
        <span
          style={{
            fontFamily: "var(--font-space-mono)",
            fontSize: "9px",
            color: "rgba(255,255,255,0.25)",
          }}
        >
          {max.toLocaleString()} UNITS
        </span>
      </div>
    </div>
  );
}

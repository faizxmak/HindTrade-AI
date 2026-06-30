import React from "react";

export function DataRow({
  label,
  value,
  highlight = false,
  green = false,
}: {
  label: string;
  value: string;
  highlight?: boolean;
  green?: boolean;
}) {
  return (
    <div
      className="flex justify-between items-baseline py-3 px-2 transition-colors duration-150 hover:bg-[rgba(255,255,255,0.02)]"
      style={{ borderBottom: "1px solid rgba(255,255,255,0.04)" }}
    >
      <span
        style={{
          fontFamily: "var(--font-space-mono)",
          fontSize: "9px",
          letterSpacing: "0.2em",
          color: "rgba(255,255,255,0.35)",
        }}
      >
        {label}
      </span>
      <span
        style={{
          fontFamily: "var(--font-space-mono)",
          fontSize: "12px",
          letterSpacing: "0.1em",
          color: green
            ? "rgba(74,222,128,0.75)"
            : highlight
            ? "rgba(255,255,255,0.80)"
            : "rgba(255,255,255,0.50)",
        }}
      >
        {value}
      </span>
    </div>
  );
}

export function SectionLabel({ children }: { children: string }) {
  return (
    <div
      className="mb-1 pb-3"
      style={{ borderBottom: "1px solid rgba(255,255,255,0.05)" }}
    >
      <span
        style={{
          fontFamily: "var(--font-space-mono)",
          fontSize: "9px",
          letterSpacing: "0.28em",
          color: "rgba(255,255,255,0.30)",
        }}
      >
        {children}
      </span>
    </div>
  );
}

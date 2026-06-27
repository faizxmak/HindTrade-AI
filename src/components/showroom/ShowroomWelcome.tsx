import React from "react";
import { motion } from "framer-motion";

export const ShowroomWelcome: React.FC = () => {
  return (
    <section
      className="relative w-full bg-black flex flex-col justify-between px-6 py-16 md:px-12 md:py-20 overflow-hidden"
      style={{ height: "100vh", borderBottom: "1px solid rgba(255,255,255,0.05)" }}
    >
      {/* Subtle radial spotlight overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 50% 30%, rgba(255,255,255,0.03) 0%, transparent 70%)",
        }}
      />

      {/* Top Tagline */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 0.4 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="z-10"
      >
        <span
          style={{
            fontFamily: "var(--font-space-mono)",
            fontSize: "10px",
            letterSpacing: "0.3em",
            color: "#FFFFFF",
          }}
          className="uppercase"
        >
          Wholesale Showroom v2.1 // Powered by HindTrade AI
        </span>
      </motion.div>

      {/* Center Core Content */}
      <div className="z-10 flex flex-col items-start justify-center max-w-4xl my-auto">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          style={{
            fontFamily: "var(--font-cormorant)",
            fontSize: "clamp(48px, 8vw, 96px)",
            fontWeight: 300,
            lineHeight: 1.0,
            color: "#FFFFFF",
            letterSpacing: "-0.02em",
          }}
          className="mb-8"
        >
          The Sovereign
          <br />
          <span className="italic text-white/60">Production Network.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 0.7 }}
          transition={{ duration: 1.2, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          style={{
            fontFamily: "var(--font-inter)",
            fontSize: "15px",
            lineHeight: 1.6,
            color: "#FFFFFF",
            maxWidth: "600px",
          }}
        >
          Direct factory execution. Secure escrow routing. Verified compliance. We
          bridge the gap between global retail brands and India's finest sports equipment
          manufacturing clusters with absolute operational transparency.
        </motion.p>
      </div>

      {/* Bottom Row: Stats & Scroll Indicator */}
      <div className="z-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-end pt-8" style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}>
        {/* Stats columns */}
        <div className="md:col-span-9 grid grid-cols-1 sm:grid-cols-3 gap-6">
          {[
            {
              num: "06",
              label: "ACTIVE FACTORY NODES",
              sub: "JALANDHAR & LUDHIANA",
            },
            {
              num: "72h",
              label: "AVERAGE FACTORY SLA",
              sub: "DISPATCH COMPLIANT",
            },
            {
              num: "0%",
              label: "OPERATIONAL FRICTION",
              sub: "PRE-CALCULATED TAX & DUTY",
            },
          ].map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.6 + i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col gap-1"
            >
              <span
                style={{
                  fontFamily: "var(--font-cormorant)",
                  fontSize: "36px",
                  fontWeight: 300,
                  color: "#FFFFFF",
                  lineHeight: 1,
                }}
              >
                {stat.num}
              </span>
              <span
                style={{
                  fontFamily: "var(--font-space-mono)",
                  fontSize: "9px",
                  letterSpacing: "0.15em",
                  color: "rgba(255, 255, 255, 0.4)",
                  fontWeight: 700,
                }}
                className="mt-1"
              >
                {stat.label}
              </span>
              <span
                style={{
                  fontFamily: "var(--font-space-mono)",
                  fontSize: "8px",
                  letterSpacing: "0.1em",
                  color: "rgba(255, 255, 255, 0.22)",
                }}
              >
                {stat.sub}
              </span>
            </motion.div>
          ))}
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.5 }}
          transition={{ delay: 1.2 }}
          className="md:col-span-3 flex flex-col items-start md:items-end gap-2 shrink-0 select-none"
        >
          <span
            style={{
              fontFamily: "var(--font-space-mono)",
              fontSize: "8px",
              letterSpacing: "0.2em",
              color: "#FFFFFF",
            }}
          >
            SCROLL TO ENTER
          </span>
          <div className="w-16 h-px bg-white/20 relative overflow-hidden">
            <motion.div
              className="absolute top-0 bottom-0 left-0 bg-white/80"
              style={{ width: "30%" }}
              animate={{ x: ["-100%", "350%"] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

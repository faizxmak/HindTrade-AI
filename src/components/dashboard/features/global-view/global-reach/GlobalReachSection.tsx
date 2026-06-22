import React from 'react';

interface GlobalReachSectionProps {
  children: React.ReactNode;
}

export function GlobalReachSection({ children }: GlobalReachSectionProps) {
  return (
    <section className="bg-[#0A0A0C] border border-white/5 rounded-xl overflow-hidden">
      {children}
    </section>
  );
}

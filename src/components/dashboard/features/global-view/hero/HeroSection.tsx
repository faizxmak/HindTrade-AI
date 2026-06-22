import React from 'react';

interface HeroSectionProps {
  children: React.ReactNode;
}

export function HeroSection({ children }: HeroSectionProps) {
  return (
    <section className="bg-[#0A0A0C] border border-white/5 rounded-xl p-6 md:p-8">
      {children}
    </section>
  );
}

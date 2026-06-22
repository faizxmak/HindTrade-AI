import React from 'react';

interface InventorySectionProps {
  children: React.ReactNode;
}

export function InventorySection({ children }: InventorySectionProps) {
  return (
    <section className="bg-[#0A0A0C] border border-white/5 rounded-xl overflow-hidden">
      {children}
    </section>
  );
}

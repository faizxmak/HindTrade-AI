import React from 'react';
import { RFQSidebar } from '@/components/rfq/RFQSidebar';

export default function RFQLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-[260px_1fr] w-full h-screen overflow-hidden bg-[#060608]">
      <RFQSidebar />
      
      <main className="relative h-screen overflow-y-auto bg-[#000000] custom-scrollbar">
        <div className="relative z-10 h-full w-full">
          {children}
        </div>
      </main>
    </div>
  );
}

import React from 'react';
import { RFQSidebar } from '@/components/rfq/RFQSidebar';

export default function RFQLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-col md:flex-row w-full h-screen overflow-hidden bg-[#060608]">
      <RFQSidebar />
      
      <main className="relative flex-1 h-[calc(100vh-70px)] md:h-screen overflow-y-auto bg-[#000000] custom-scrollbar pb-24 md:pb-0">
        <div className="relative z-10 h-full w-full">
          {children}
        </div>
      </main>
    </div>
  );
}

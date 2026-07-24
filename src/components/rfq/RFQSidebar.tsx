'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { PlusCircle, List, Radio } from 'lucide-react';

export function RFQSidebar() {
  const pathname = usePathname();

  const navItems = [
    { href: '/admin/rfq/create', label: 'Create RFQ', icon: PlusCircle },
    { href: '/admin/rfq', label: 'Ongoing RFQs', icon: List, exact: true },
    { href: '/admin/rfq/bids', label: 'Live Bids', icon: Radio },
  ];

  return (
    <aside className="w-[260px] h-screen bg-[#0A0A0C] border-r border-[#292524] flex flex-col justify-between shrink-0 select-none">
      <div className="p-6 flex flex-col h-full">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-2">
            <h2 className="font-serif text-xl text-[#D4CAA3] tracking-wide">Command Center</h2>
          </div>
          <p className="font-mono text-[9px] tracking-wider text-[#A8A29E] uppercase mt-1">
            RFQ & Bidding OS
          </p>
          <div className="h-px bg-[#292524] mt-6" />
        </div>

        {/* Navigation */}
        <nav className="space-y-2 flex-1">
          {navItems.map((item) => {
            const isActive = item.exact ? pathname === item.href : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`w-full flex items-center gap-3 px-3 py-3 rounded-none transition-all text-left ${
                  isActive
                    ? 'bg-[#D4CAA3]/10 text-[#D4CAA3] border-l-2 border-[#D4CAA3]'
                    : 'text-[#A8A29E] hover:bg-[#1C1917] hover:text-[#F9F6EE] border-l-2 border-transparent'
                }`}
              >
                <item.icon className="w-4 h-4" />
                <span className="font-sans text-[11px] tracking-wider uppercase font-medium">
                  {item.label}
                </span>
              </Link>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="mt-auto pt-6 border-t border-[#292524] font-mono text-[9px] text-[#A8A29E] tracking-widest uppercase">
           <Link href="/admin/operations" className="block text-center hover:text-[#F9F6EE] hover:border-[#D4CAA3] transition-colors py-2 border border-[#292524] rounded-none mb-4">
            ← Exit Module
          </Link>
          <div className="flex justify-between items-center mb-2">
            <span>Module:</span>
            <span className="text-[#D4CAA3]">RFQ_V1</span>
          </div>
          <div className="flex justify-between items-center">
            <span>Status:</span>
            <span className="text-emerald-500">SECURE</span>
          </div>
        </div>
      </div>
    </aside>
  );
}

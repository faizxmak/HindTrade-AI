'use client';

import React from 'react';
import Link from 'next/link';

export function Footer() {
  return (
    <footer className="bg-[#000000] border-t border-white/5 pt-16 md:pt-20 pb-8 md:pb-10 text-zinc-400 font-sans relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 relative z-10">

        {/* Main 6-Column Grid (Brand spans 2, others span 1) */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-12 lg:gap-8 mb-16 md:mb-20">

          {/* Column 1: BRAND & CONTACT (Spans 2 cols on lg) */}
          <div className="flex flex-col lg:col-span-2 pr-0 lg:pr-8">
            {/* Logo */}
            <div className="flex items-center space-x-3 mb-5">
              <img
                src="/images/LOGO.png"
                alt="HindTrade AI"
                className="h-7 w-7 invert brightness-[1.5] contrast-[1.2] sepia-[0.8] hue-rotate-[-10deg] saturate-[1.5] object-contain"
              />
              <span className="font-sans text-lg font-extralight tracking-[0.18em] text-[#F9F6EE]/90">
                HINDTRADE AI
              </span>
            </div>

            {/* Tagline */}
            <p className="text-sm text-zinc-400 font-light leading-relaxed mb-6 max-w-sm">
              HindTrade AI makes global sourcing as easy as consumer ordering. From a verified factory to your doorstep - sourcing , Quality C,  Compliances , HSN , customs, and last-mile, under one operating system.
            </p>

            {/* Contact Details */}
            <div className="flex flex-col space-y-3 mb-6">
              <a href="https://maps.google.com/?q=Top+Floor+(east+Wing),+M.visvesvaraya+Block,+Iit,+Ropar,+Rupnagar,+Rupnagar,+Punjab,+India,+140001" target="_blank" rel="noopener noreferrer" className="flex items-start gap-2.5 text-sm text-zinc-400 hover:text-[#D4CAA3] transition-colors duration-200">
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-[#D4CAA3] shrink-0 mt-0.5"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" /><circle cx="12" cy="10" r="3" /></svg>
                <span className="leading-snug">Top Floor (east Wing), M.visvesvaraya Block, IIT Ropar,Rupnagar, Punjab, India, 140001</span>
              </a>
              <a href="tel:+916283849492" className="flex items-center gap-2.5 text-sm text-zinc-400 hover:text-[#D4CAA3] transition-colors duration-200">
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-[#D4CAA3] shrink-0"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" /></svg>
                +91 62838 49492
              </a>
              <a href="mailto:hindtradesales@gmail.com" className="flex items-center gap-2.5 text-sm text-zinc-400 hover:text-[#D4CAA3] transition-colors duration-200">
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-[#D4CAA3] shrink-0"><rect width="20" height="16" x="2" y="4" rx="2" /><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" /></svg>
                hindtradesales@gmail.com
              </a>
            </div>

            {/* Social Icons */}
            <div className="flex items-center gap-4">
              <a href="https://www.linkedin.com/company/hindtrade-ai-pvt-ltd/?viewAsMember=true" target="_blank" rel="noopener noreferrer" className="text-[#D4CAA3]/60 hover:text-[#D4CAA3] transition-colors duration-200" aria-label="LinkedIn">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" /><rect width="4" height="12" x="2" y="9" /><circle cx="4" cy="4" r="2" /></svg>
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-[#D4CAA3]/60 hover:text-[#D4CAA3] transition-colors duration-200" aria-label="X (Twitter)">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4l11.733 16h4.267l-11.733 -16z" /><path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772" /></svg>
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-[#D4CAA3]/60 hover:text-[#D4CAA3] transition-colors duration-200" aria-label="Instagram">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" x2="17.51" y1="6.5" y2="6.5" /></svg>
              </a>
            </div>
          </div>

          {/* Column 2: MANUFACTURING CLUSTERS */}
          <div className="flex flex-col">
            <h4 className="font-sans text-xs uppercase tracking-widest text-[#F9F6EE] mb-5">MANUFACTURING CLUSTERS</h4>
            <ul className="flex flex-col space-y-3">
              <li><Link href="/#clusters" className="font-sans text-xs text-zinc-400 hover:text-[#D4CAA3] transition-colors duration-200 block">Sports & Activewear</Link></li>
              <li><Link href="/#clusters" className="font-sans text-xs text-zinc-400 hover:text-[#D4CAA3] transition-colors duration-200 block">Textiles & Apparel</Link></li>
              <li><Link href="/#clusters" className="font-sans text-xs text-zinc-400 hover:text-[#D4CAA3] transition-colors duration-200 block">Furniture & Decor</Link></li>
              <li><Link href="/showroom" className="font-sans text-xs text-zinc-400 hover:text-[#D4CAA3] transition-colors duration-200 block">Trade Dossiers</Link></li>
              <li><Link href="/#sample" className="font-sans text-xs text-zinc-400 hover:text-[#D4CAA3] transition-colors duration-200 block">Request Sample</Link></li>
            </ul>
          </div>

          {/* Column 3: CORE CAPABILITIES */}
          <div className="flex flex-col">
            <h4 className="font-sans text-xs uppercase tracking-widest text-[#F9F6EE] mb-5">CORE CAPABILITIES</h4>
            <ul className="flex flex-col space-y-3">
              <li><Link href="/#capabilities" className="font-sans text-xs text-zinc-400 hover:text-[#D4CAA3] transition-colors duration-200 block">Node Matching</Link></li>
              <li><Link href="/#capabilities" className="font-sans text-xs text-zinc-400 hover:text-[#D4CAA3] transition-colors duration-200 block">Inspection (PSI)</Link></li>
              <li><Link href="/#capabilities" className="font-sans text-xs text-zinc-400 hover:text-[#D4CAA3] transition-colors duration-200 block">Customs & Compliance</Link></li>
              <li><Link href="/#capabilities" className="font-sans text-xs text-zinc-400 hover:text-[#D4CAA3] transition-colors duration-200 block">DDP Logistics</Link></li>
              <li><Link href="/#capabilities" className="font-sans text-xs text-zinc-400 hover:text-[#D4CAA3] transition-colors duration-200 block">OEM & Private Label</Link></li>
            </ul>
          </div>

          {/* Column 4: COMPANY & NETWORK */}
          <div className="flex flex-col">
            <h4 className="font-sans text-xs uppercase tracking-widest text-[#F9F6EE] mb-5">COMPANY & NETWORK</h4>
            <ul className="flex flex-col space-y-3">
              <li><Link href="/#journey" className="font-sans text-xs text-zinc-400 hover:text-[#D4CAA3] transition-colors duration-200 block">Our Journey</Link></li>
              <li><Link href="/#promise" className="font-sans text-xs text-zinc-400 hover:text-[#D4CAA3] transition-colors duration-200 block">The Promise</Link></li>
              <li><Link href="/#onboarding" className="font-sans text-xs text-zinc-400 hover:text-[#D4CAA3] transition-colors duration-200 block">Factory Onboarding</Link></li>
              <li><Link href="/#report" className="font-sans text-xs text-zinc-400 hover:text-[#D4CAA3] transition-colors duration-200 block">Export Report 2026</Link></li>
              <li><Link href="/#faq" className="font-sans text-xs text-zinc-400 hover:text-[#D4CAA3] transition-colors duration-200 block">FAQ</Link></li>
            </ul>
          </div>

          {/* Column 5: CONTACT & LEGAL */}
          <div className="flex flex-col">
            <h4 className="font-sans text-xs uppercase tracking-widest text-[#F9F6EE] mb-5">CONTACT & LEGAL</h4>
            <ul className="flex flex-col space-y-3">
              <li>
                <button onClick={() => window.dispatchEvent(new CustomEvent('open-chat'))} className="font-sans text-xs text-zinc-400 hover:text-[#D4CAA3] transition-colors duration-200 block text-left">
                  Chat with Agent
                </button>
              </li>
              <li>
                <Link href="/privacy" className="font-sans text-xs text-zinc-400 hover:text-[#D4CAA3] transition-colors duration-200 block">Privacy Policy</Link>
              </li>
              <li>
                <Link href="/terms" className="font-sans text-xs text-zinc-400 hover:text-[#D4CAA3] transition-colors duration-200 block">Terms of Use</Link>
              </li>
              <li>
                <Link href="/legal" className="font-sans text-xs text-zinc-400 hover:text-[#D4CAA3] transition-colors duration-200 block">Legal Info</Link>
              </li>
              <li>
                <Link href="/legal" className="font-sans text-xs text-zinc-400 hover:text-[#D4CAA3] transition-colors duration-200 block">NDA</Link>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-6 md:pt-8 flex flex-col md:flex-row justify-between items-center text-center md:text-left gap-4 md:gap-0">
          <p className="font-sans text-sm text-zinc-500">© 2026 HindTrade AI Private Limited. All Rights Reserved.</p>
          <div className="flex items-center justify-center">
            <span className="text-xs text-zinc-600 font-sans tracking-wide">Backed by IIT Ropar TBIF | Exhibiting at Expand North Star GITEX Dubai 2026</span>
          </div>
        </div>

      </div>
    </footer>
  );
}

'use client';

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const faqs = [
  {
    category: "PLATFORM OVERVIEW",
    items: [
      {
        q: "What exactly is HindTrade AI?",
        a: "HindTrade AI is a sovereign trade infrastructure platform built for global buyers and institutional procurement teams. We give you a verified, direct-to-source pipeline to Tier-1 Indian manufacturing nodes. Every factory is pre-vetted, their inventory is pre-classified by our AI (Agent Ekayan), and their production capacities are digitized for end-to-end visibility.",
      },
      {
        q: "Who can buy or source from HindTrade AI?",
        a: "Anyone looking for verified, direct-to-factory sourcing. This includes global and domestic buyers, importers, distributors, D2C brands, sports clubs, and institutional procurement teams. If you want direct access to verified Indian manufacturing with zero middleman friction, HindTrade AI is built for you.",
      },
      {
        q: "How is this different from traditional B2B directories?",
        a: "Traditional platforms are directories of unverified listings and middlemen. HindTrade AI is a verified identity layer and procurement OS. We statutorily verify every factory's IEC and GST. You deal directly with the source through a secure Sovereign Ledger, eliminating scams, spec-drift, and dead-cycle friction.",
      },
    ],
  },
  {
    category: "VERIFICATION & TRUST",
    items: [
      {
        q: "How do you verify the factories on your platform?",
        a: "We cross-verify every factory's IEC (Import Export Code) with the DGFT database, their GST registration with the official portal, and their physical capabilities on-site. Every data point is immutable and visible on their Verified Factory Identity.",
      },
      {
        q: "What is Agent Ekayan and how does it work?",
        a: "Agent Ekayan is our neuro-symbolic HSN classification engine. It uses deterministic GRI Rules 1–6 logic to classify every product in our registry. This ensures 0% customs friction and auto-maps your exact technical specs to the right factory capabilities.",
      },
      {
        q: "Why is AI-verified classification important for me?",
        a: "A wrong HSN code means your shipment gets held at customs, incurring massive penalties and disrupting your supply chain. Our AI-driven classification guarantees 100% compliance, so your shipments clear customs seamlessly.",
      },
    ],
  },
  {
    category: "SOURCING & EXECUTION",
    items: [
      {
        q: "How do I start sourcing from these nodes?",
        a: "Simply browse our Pre-Classified Asset Register. You can filter by technical specs, compliance standards, and production capacity. Once you find a match, our integrated 24/7 AI agent handles technical qualifications and locks direct meetings with the factory floor.",
      },
      {
        q: "Do you support custom manufacturing (OEM/ODM)?",
        a: "Absolutely. Our network includes factories capable of OEM, ODM, and Private Label manufacturing. With Capacity-Based Routing, you can direct high-value custom orders directly to units that match your exact technical requirements.",
      },
      {
        q: "How are logistics and compliance handled?",
        a: "Our infrastructure includes full Compliance & Logistics Automation. We help orchestrate escrow-backed payments and compliant logistics, ensuring your goods move from the factory floor to your global destination securely.",
      },
    ],
  },
  {
    category: "PRICING & ACCESS",
    items: [
      {
        q: "Is there a cost to use the platform as a buyer?",
        a: "Accessing the Verified Factory Identity registry and browsing the Pre-Classified Asset Register is completely free for global buyers. We only take a transparent orchestration fee when you execute a trade through our secure logistics pipeline.",
      },
      {
        q: "Is my procurement data safe?",
        a: "Yes. Your sourcing data and RFQs are stored on encrypted Supabase/PostgreSQL infrastructure with row-level security. We do not sell your data to any third party. Your procurement intent remains completely confidential until you initiate contact.",
      },
    ],
  },
];

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<string | null>(null);

  const toggle = (key: string) => {
    setOpenIndex(openIndex === key ? null : key);
  };

  return (
    <section className="w-full bg-[#0A0A0A] py-16 md:py-32 font-sans border-b border-white/5 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 relative items-start">
        
        {/* Left Column (Sticky Title & CTA) */}
        <div className="col-span-1 lg:col-span-4 lg:sticky lg:top-32 space-y-8 md:space-y-12 z-10">
          <div>
            <div className="font-sans text-[10px] tracking-[0.25em] text-[#D4CAA3] uppercase mb-3 md:mb-4 font-semibold">
              FAQ
            </div>
            <h2 className="font-[family-name:var(--font-cormorant)] text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-[#F9F6EE] font-light leading-[1.1] tracking-tight [text-wrap:balance]">
              Everything you need to know.
            </h2>
          </div>

          <div className="p-6 md:p-8 border border-white/5 bg-[#0A0A0A]/90 md:bg-white/[0.02] rounded-2xl flex flex-col gap-6 md:backdrop-blur-sm">
            <div>
              <div className="font-[family-name:var(--font-cormorant)] text-xl sm:text-2xl md:text-3xl font-light text-[#F9F6EE] mb-2">
                Still have questions?
              </div>
              <div className="text-xs sm:text-sm text-zinc-400 font-light leading-relaxed">
                Talk to Harshit directly. No sales team. No waiting.
              </div>
            </div>
            
            <div className="flex flex-col gap-3">
              <a
                href="https://wa.me/91XXXXXXXXXX"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex justify-center items-center font-sans text-[10px] md:text-xs tracking-[0.1em] text-[#D4CAA3] border border-[#D4CAA3]/30 hover:bg-[#D4CAA3]/10 px-6 min-h-[44px] transition-all duration-300 uppercase rounded-full w-full"
              >
                WhatsApp Us
              </a>
              <a
                href="mailto:harshit@hindtradeai.in"
                className="inline-flex justify-center items-center font-sans text-[10px] md:text-xs tracking-[0.1em] text-[#D4CAA3] border border-[#D4CAA3]/30 hover:bg-[#D4CAA3]/10 px-6 min-h-[44px] transition-all duration-300 uppercase rounded-full w-full"
              >
                Email Us
              </a>
            </div>
          </div>
        </div>

        {/* Right Column (FAQ Accordions) */}
        <div className="col-span-1 lg:col-span-8 z-10">
          {faqs.map((cat, catIdx) => (
            <div key={catIdx} className="mb-8 md:mb-12 last:mb-0">
              {/* Category Header */}
              <h3 className="text-[10px] md:text-xs tracking-[0.2em] text-[#D4CAA3] mb-4 md:mb-6 mt-8 md:mt-12 first:mt-0 uppercase font-semibold">
                {cat.category}
              </h3>

              {/* Items */}
              <div className="flex flex-col">
                {cat.items.map((item, itemIdx) => {
                  const key = `${catIdx}-${itemIdx}`;
                  const isOpen = openIndex === key;

                  return (
                    <div
                      key={itemIdx}
                      className="bg-white/[0.03] border border-white/[0.05] rounded-xl p-4 sm:p-5 md:p-6 mb-3 md:mb-4 hover:border-white/15 transition-all duration-300 group"
                    >
                      <button
                        onClick={() => toggle(key)}
                        className="w-full flex justify-between items-center text-left gap-4 md:gap-6 cursor-pointer focus:outline-none min-h-[44px]"
                      >
                        <span className="font-[family-name:var(--font-cormorant)] text-lg sm:text-xl md:text-2xl text-[#F9F6EE] group-hover:text-[#D4CAA3] transition-colors duration-300 pr-2 md:pr-4">
                          {item.q}
                        </span>
                        <div
                          className={`flex-shrink-0 text-[#D4CAA3] text-2xl md:text-3xl font-light transform transition-transform duration-300 leading-none ${
                            isOpen ? "rotate-45" : "rotate-0"
                          }`}
                        >
                          +
                        </div>
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3, ease: "easeInOut" }}
                            className="overflow-hidden"
                          >
                            <p className="font-sans text-sm md:text-base text-zinc-400 leading-relaxed mt-3 md:mt-4 pt-3 md:pt-4 border-t border-white/5">
                              {item.a}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

'use client';

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const faqs = [
  {
    category: "GETTING STARTED",
    items: [
      {
        q: "What exactly is HindTrade AI?",
        a: "HindTrade AI is a trade intelligence platform built for Indian exporters and manufacturers. We give you three things: a verified digital identity (Trade Card) so global buyers can find and trust you, an AI-powered HSN classification engine (Agent Ekayan) so every product is correctly coded with a full audit trail, and a pre-classified visual inventory so buyers can browse your catalogue instantly. Think of it as the operating system your export business never had.",
      },
      {
        q: "Who is this built for?",
        a: "Indian SME exporters and manufacturers — specifically those who are losing deals not because of product quality, but because global buyers cannot find, verify, or trust them online. If you have an IEC code and export or plan to export, HindTrade AI is built for you.",
      },
      {
        q: "How is this different from IndiaMart or TradeIndia?",
        a: "IndiaMart is a directory. HindTrade AI is a verified identity layer. IndiaMart has unverified listings, blurry photos, and no HSN classification. We verify your IEC, GST, and shipment history — and attach a pre-classified, audit-ready product catalogue to your profile. A global buyer landing on your Trade Card sees a trusted counterparty, not an anonymous listing.",
      },
    ],
  },
  {
    category: "ONBOARDING",
    items: [
      {
        q: "How does onboarding work?",
        a: "Our team comes to you. We collect your IEC number, GST registration, product list, and shipment history. Agent Ekayan classifies your entire catalogue. Your Trade Card goes live — verified, visual, and globally searchable. The whole process takes 2–3 days. You do not need to install anything or change how you work.",
      },
      {
        q: "What documents do I need to provide?",
        a: "IEC certificate, GST registration certificate, product list (even a rough one works — we refine it), and any existing shipment records you have. If you have photos of your products, even better. If not, we guide you on what to capture. That is it.",
      },
      {
        q: "How long does it take to go live?",
        a: "For founding members, 48–72 hours from the time we collect your documents. Your Trade Card, classified inventory, and verified profile are live and globally searchable within that window.",
      },
    ],
  },
  {
    category: "HSN CLASSIFICATION",
    items: [
      {
        q: "What is Agent Ekayan and how does it work?",
        a: "Agent Ekayan is our neuro-symbolic HSN classification engine. It combines GRI Rules 1–6 deterministic logic — the same rules used by customs authorities worldwide — with large language model reasoning. Every product is classified based on material composition, end-use, and trade name hierarchy. The result: an HSN code with a full reasoning trail you can export as a customs-ready PDF. Not a guess. Not a keyword match. A reasoned classification.",
      },
      {
        q: "What happens if my HSN code is wrong today?",
        a: "A wrong HSN code on an export invoice means: shipment held at customs, penalty up to ₹50,000 under GST Section 125, your buyer's Input Tax Credit blocked, RBI compliance mismatch on eBRC records, and potential reversal of your RoDTEP export benefits. One wrong code can cost more than an entire year of HindTrade AI. Agent Ekayan eliminates this risk entirely.",
      },
      {
        q: "Can I use Agent Ekayan for new products I add later?",
        a: "Yes. Once you are onboarded, you can classify new products anytime through your dashboard. Every classification is logged in your Audit Vault with timestamp, GRI reasoning, and supporting citations — permanently accessible.",
      },
    ],
  },
  {
    category: "PRICING & FOUNDING COHORT",
    items: [
      {
        q: "What is the Founding Member program?",
        a: "We are onboarding the first 20 elite exporters from Jalandhar and surrounding regions before public launch. Founding members get lifetime price protection — your rate never increases regardless of what the platform charges publicly. The first 5 spots are completely free for life. The next 15 spots are at ₹4,999/month — locked permanently. Public launch price is ₹9,999/month starting Q4 2026.",
      },
      {
        q: "Why is it free for the first 5?",
        a: "Because we want 5 anchor exporters who will be our case studies, our references, and our proof of concept. In exchange for free lifetime access, we ask for honest feedback and permission to feature your results. If you are serious about exports and want to be part of building something that changes Indian trade — this is for you.",
      },
      {
        q: "What does ₹4,999/month actually get me?",
        a: "Full Trade Card setup and maintenance, Agent Ekayan HSN classification for your entire catalogue, pre-classified visual inventory, Audit Vault with GRI reasoning PDFs, priority support, and direct buyer introductions from our GITEX Dubai and WikiEXPO Hong Kong networks. At ₹166 per day — less than the cost of one wrong HSN penalty in a single shipment.",
      },
      {
        q: "Is there a contract or lock-in?",
        a: "No lock-in. Month to month. But founding member pricing is only guaranteed if you stay active. If you cancel and rejoin later, you come back at the public rate.",
      },
    ],
  },
  {
    category: "TRUST & SECURITY",
    items: [
      {
        q: "Who verifies my Trade Card?",
        a: "We cross-verify your IEC with the DGFT database, your GST with the official GST portal, and your shipment history with available export records. Every verified data point gets a badge on your Trade Card. Global buyers see exactly what is verified and what is self-declared — full transparency.",
      },
      {
        q: "Is my business data safe?",
        a: "Yes. Your data is stored on encrypted Supabase/PostgreSQL infrastructure with row-level security. We do not sell your data to any third party. You own your Trade Card — you can export or delete your data at any time.",
      },
      {
        q: "Who is behind HindTrade AI?",
        a: "HindTrade AI is founded by Harshit Choudhary, a former exporter (Himrock Exports) who built this platform to solve the exact problems he faced firsthand. The company is incorporated as a Pvt. Ltd., incubated at IIT Ropar TBIF — one of India's premier deep-tech incubators — and presenting at GITEX Global Dubai and WikiEXPO Hong Kong 2026.",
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

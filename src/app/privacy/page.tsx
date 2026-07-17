import React from "react";
import Link from "next/link";
import { Footer } from "@/components/sections/landing/Footer";
import { LandingHeader } from "@/components/sections/landing/LandingHeader";

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-[#0A0A0A] text-[#F9F6EE] font-sans flex flex-col antialiased">
      <LandingHeader />
      
      <main className="flex-grow py-24 md:py-32 px-4 sm:px-6 md:px-12 relative z-10">
        <div className="max-w-4xl mx-auto mt-12">
          <Link href="/" className="text-[#D4CAA3] text-sm tracking-widest uppercase hover:text-white mb-8 inline-block transition-colors">&larr; Back to Home</Link>
          
          <h1 className="text-4xl md:text-5xl font-serif mb-4">Privacy Policy</h1>
          <p className="text-xs tracking-[0.2em] text-[#D4CAA3]/60 mb-12 uppercase">Last updated: {new Date().toLocaleDateString()}</p>
          
          <div className="space-y-12 text-zinc-400 leading-relaxed font-light">
            <p className="text-base md:text-lg">
              This policy explains what data HindTrade AI collects, how we use it to facilitate global trade, and your rights.
            </p>

            <section>
              <h2 className="text-2xl font-serif text-[#F9F6EE] mb-4 flex items-center gap-4">
                <span className="w-6 h-[1px] bg-[#D4CAA3]/40 block"></span>
                What we collect
              </h2>
              <p>
                We collect business account information (Name, Business Email, WhatsApp number, Company Registration/Tax ID), Technical Data (Tech-packs, product blueprints, manufacturing specifications), shipping addresses, and browsing/device data necessary to provide our platform services.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-serif text-[#F9F6EE] mb-4 flex items-center gap-4">
                <span className="w-6 h-[1px] bg-[#D4CAA3]/40 block"></span>
                How we use it
              </h2>
              <p>
                Your data is used to match your demand with verified Indian factories via Agent Ekayan, fulfill orders, generate commercial invoices, classify HSN codes, clear customs, and deliver shipments. We do not sell your data. Your proprietary designs and tech-packs are strictly protected under NDA protocols before being shared with any factory node.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-serif text-[#F9F6EE] mb-4 flex items-center gap-4">
                <span className="w-6 h-[1px] bg-[#D4CAA3]/40 block"></span>
                Who we share with
              </h2>
              <p className="mb-4">To execute your trade, we share strictly necessary information with:</p>
              <ul className="space-y-3 list-none pl-0">
                <li className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#D4CAA3] mt-2 shrink-0"></div>
                  <p><strong className="text-zinc-200">Verified Suppliers:</strong> For production and fulfillment.</p>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#D4CAA3] mt-2 shrink-0"></div>
                  <p><strong className="text-zinc-200">Logistics Partners:</strong> Freight forwarders and Customs House Agents (CHAs) for origin/destination clearance.</p>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#D4CAA3] mt-2 shrink-0"></div>
                  <p><strong className="text-zinc-200">Financial Partners:</strong> Escrow providers and payment processors for secure transactions.</p>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#D4CAA3] mt-2 shrink-0"></div>
                  <p><strong className="text-zinc-200">Government Authorities:</strong> Customs and export control authorities when legally required for shipping.</p>
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-serif text-[#F9F6EE] mb-4 flex items-center gap-4">
                <span className="w-6 h-[1px] bg-[#D4CAA3]/40 block"></span>
                Your rights
              </h2>
              <p>
                You can request access, correction, or deletion of your data by emailing <a href="mailto:founder@hindtradeai.in" className="text-white hover:text-[#D4CAA3] underline decoration-white/20 underline-offset-4 transition-colors">founder@hindtradeai.in</a>.
              </p>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

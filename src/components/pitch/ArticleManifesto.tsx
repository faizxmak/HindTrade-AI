"use client";

import React from "react";

/* ───────────────────────────────────────────
   ArticleManifesto — Long-form editorial page
   "Why Indian Manufacturers Are Losing to China"
   ─────────────────────────────────────────── */

export default function ArticleManifesto() {
  return (
    <main className="min-h-screen bg-[#0A0A0A] text-[#E5E5E5] selection:bg-[#D4CAA3]/20 selection:text-white">

      {/* ═══════════════ HEADER ═══════════════ */}
      <header className="pt-24 pb-16 md:pt-32 md:pb-20 px-6">
        <div className="max-w-3xl mx-auto text-center">

          {/* Byline */}
          <p className="text-[11px] font-sans tracking-[0.25em] text-[#D4CAA3]/60 uppercase mb-8">
            By HindTrade AI &nbsp;·&nbsp; June 2026
          </p>

          {/* Title */}
          <h1
            className="text-3xl md:text-5xl font-[family-name:var(--font-playfair)] font-normal text-[#F9F6EE] leading-[1.2] tracking-tight mb-8"
            style={{ textShadow: "0 0 40px rgba(249, 246, 238, 0.12)" }}
          >
            Why Indian Manufacturers Are Losing to China — And How AI Can Fix It
          </h1>

          {/* Divider */}
          <div className="w-16 h-[0.5px] bg-[#D4CAA3]/30 mx-auto mb-6" />

          {/* Sources */}
          <p className="text-[9px] font-sans tracking-wider text-zinc-600 leading-relaxed max-w-xl mx-auto">
            Sources: Stanford HAI AI Index 2025 · DGFT India · ResearchAndMarkets · Centre for International Governance Innovation · McKinsey Global Institute
          </p>
        </div>
      </header>


      {/* ═══════════════ ARTICLE BODY ═══════════════ */}
      <article className="max-w-3xl mx-auto px-6 pb-32">

        {/* ——— Section 1: The Uncomfortable Truth ——— */}
        <section className="mb-20">
          <SectionHeading number="01" title="The Uncomfortable Truth" />

          <p className="font-sans font-extralight text-base md:text-lg leading-relaxed md:leading-loose text-[#E5E5E5]/80 mb-6">
            India exports $450 billion worth of goods every year. We are the world&apos;s fifth-largest economy. Our factories produce everything from precision auto components to world-class sports equipment, from pharmaceutical raw materials to handcrafted textiles.
          </p>

          <p className="font-sans font-extralight text-base md:text-lg leading-relaxed md:leading-loose text-[#E5E5E5]/80 mb-6">
            And yet — ask any global procurement officer to name five verified Indian suppliers in under 60 seconds, and they will struggle. Not because Indian manufacturers lack quality. But because they lack <span className="text-[#D4CAA3]">digital institutional identity</span>.
          </p>

          <p className="font-sans font-extralight text-base md:text-lg leading-relaxed md:leading-loose text-[#E5E5E5]/80 mb-8">
            There is no single platform where a buyer in Hamburg or Detroit or Dubai can search, verify, and trust an Indian SME exporter the way they can instantly verify a Chinese supplier on Alibaba&apos;s Verified Supplier network or a European firm through the EU&apos;s EORI system.
          </p>

          {/* Blockquote */}
          <blockquote className="border-l-2 border-[#D4CAA3]/50 pl-6 py-2 mb-8">
            <p className="font-[family-name:var(--font-playfair)] text-lg md:text-xl text-[#F9F6EE]/90 italic leading-relaxed">
              &ldquo;Can a buyer in Germany find and verify you in under 10 seconds? If the answer is no, you are losing deals you never even know you lost.&rdquo;
            </p>
          </blockquote>
        </section>


        {/* ——— Section 2: The Numbers Don't Lie ——— */}
        <section className="mb-20">
          <SectionHeading number="02" title="The Numbers Don&rsquo;t Lie" />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">

            {/* China Column */}
            <div className="border-[0.5px] border-white/[0.08] bg-white/[0.02] p-6">
              <h4 className="text-xs font-sans tracking-[0.2em] text-[#D4CAA3]/60 uppercase mb-5">
                China&apos;s Digital Trade Machine
              </h4>
              <StatLine label="Cross-border e-commerce exports" value="$363 Billion" />
              <StatLine label="Verified companies on Alibaba alone" value="120,000+" />
              <StatLine label="YoY growth in digital trade" value="15.7%" />
              <StatLine label="Customs clearance" value="AI-powered logistics" last />
            </div>

            {/* India Column */}
            <div className="border-[0.5px] border-white/[0.08] bg-white/[0.02] p-6">
              <h4 className="text-xs font-sans tracking-[0.2em] text-[#D4CAA3]/60 uppercase mb-5">
                India&apos;s Reality
              </h4>
              <StatLine label="India's share of global e-commerce exports" value="0.16%" />
              <StatLine label="Verified exporter digital index" value="None exists" />
              <StatLine label="SME exporters without digital identity" value="1.3 Million" />
              <StatLine label="Primary documentation method" value="WhatsApp + Excel" last />
            </div>
          </div>

          <p className="font-sans font-extralight text-sm text-[#E5E5E5]/50 leading-relaxed">
            The gap is not in manufacturing capability. It is in digital infrastructure, institutional verification, and trade intelligence automation.
          </p>
        </section>


        {/* ——— Section 3: The Three Gaps ——— */}
        <section className="mb-20">
          <SectionHeading number="03" title="The Three Gaps Killing Indian Exporters" />

          {/* Gap 1 */}
          <GapCard
            id="Gap 1"
            title="The Verification Gap"
            className="mb-6"
          >
            <p className="font-sans font-extralight text-sm md:text-base leading-relaxed text-[#E5E5E5]/70 mb-4">
              A sports goods buyer in Germany searches for &ldquo;cricket bat manufacturer India, Grade A English willow, BIS certified.&rdquo; On Alibaba, a Chinese seller appears within 3 seconds — verified badge, factory audit report, product certification, all linked. The German buyer clicks, verifies, and places a sample order in 10 minutes.
            </p>
            <p className="font-sans font-extralight text-sm md:text-base leading-relaxed text-[#E5E5E5]/70">
              Now try the same search for an Indian manufacturer. The buyer finds a generic listing on IndiaMART — no verification, no certifications linked, no factory audit, no structured product data. The buyer moves on. An Indian factory in Meerut that makes some of the finest cricket bats in the world just lost a deal. They don&apos;t even get those seconds.
            </p>
          </GapCard>

          {/* Gap 2 */}
          <GapCard
            id="Gap 2"
            title="The HSN Classification Gap"
            className="mb-6"
          >
            <p className="font-sans font-extralight text-sm md:text-base leading-relaxed text-[#E5E5E5]/70 mb-4">
              Every product that crosses a border must carry an 8-digit Harmonized System of Nomenclature (HSN) code. This code determines the tariff rate, the duty structure, the applicable trade agreements, and the regulatory requirements. One wrong digit can trigger:
            </p>
            <ul className="space-y-2 mb-5">
              <PenaltyItem text="₹50,000+ customs penalty per shipment" />
              <PenaltyItem text="Shipment held at port for weeks" />
              <PenaltyItem text="Buyer's Input Tax Credit (ITC) blocked" />
              <PenaltyItem text="Entire deal cancelled, relationship destroyed" />
            </ul>
            <p className="font-sans font-extralight text-sm md:text-base leading-relaxed text-[#E5E5E5]/70">
              China has deployed AI-powered classification tools integrated into their customs systems. Indian exporters still classify manually — often relying on freight forwarders who themselves use outdated lookup tables. The error rate is staggering, and the financial consequences are devastating for small manufacturers.
            </p>
          </GapCard>

          {/* Gap 3 */}
          <GapCard
            id="Gap 3"
            title="The Documentation Gap"
          >
            <p className="font-sans font-extralight text-sm md:text-base leading-relaxed text-[#E5E5E5]/70 mb-4">
              Every export shipment requires a minimum of 8–12 documents: Commercial Invoice, Packing List, Bill of Lading, Certificate of Origin, Letter of Credit compliance docs, Shipping Bill, Insurance Certificate, and more. Each document must cross-reference the others — the HSN code on the invoice must match the Shipping Bill, the quantities must match the Packing List, the LC terms must match the Proforma.
            </p>
            <p className="font-sans font-extralight text-sm md:text-base leading-relaxed text-[#E5E5E5]/70">
              Today, Indian SME exporters manage this entire process through WhatsApp messages, Excel spreadsheets, and manual matching. One mismatch — a weight discrepancy, a wrong Incoterm, a missing HS code — and the shipment is held, the payment is delayed, or the deal collapses entirely.
            </p>
          </GapCard>
        </section>


        {/* ——— Section 4: Why This Matters Now ——— */}
        <section className="mb-20">
          <SectionHeading number="04" title="Why This Matters Now — More Than Ever" />

          <p className="font-sans font-extralight text-base md:text-lg leading-relaxed md:leading-loose text-[#E5E5E5]/80 mb-6">
            The world is actively looking for alternatives to China. The &ldquo;China+1&rdquo; strategy is no longer a theory — it is procurement policy at Fortune 500 companies, European industrial conglomerates, and government agencies across 40+ countries.
          </p>

          <p className="font-sans font-extralight text-base md:text-lg leading-relaxed md:leading-loose text-[#E5E5E5]/80 mb-6">
            The Indian government has announced a ₹7,295 crore export promotion package. The Production-Linked Incentive (PLI) scheme is pushing manufacturing capacity. India has the third-largest AI talent pool in the world, with over 420,000 AI professionals.
          </p>

          <p className="font-sans font-extralight text-base md:text-lg leading-relaxed md:leading-loose text-[#E5E5E5]/80">
            The supply side is ready. The demand side is waiting. What is missing is the <span className="text-[#D4CAA3]">connective digital infrastructure</span> — the trust layer, the verification layer, the intelligence layer — that turns a physical factory into a globally discoverable, instantly verifiable, digitally trusted trade partner.
          </p>
        </section>


        {/* ——— Section 5: The HindTrade AI Answer ——— */}
        <section className="mb-20">
          <SectionHeading number="05" title="The HindTrade AI Answer" />

          <p className="font-sans font-extralight text-base md:text-lg leading-relaxed md:leading-loose text-[#E5E5E5]/80 mb-10">
            We are building what India&apos;s 1.3 million SME exporters have never had — a <span className="text-[#D4CAA3]">verified, AI-powered trade identity and intelligence platform</span> that transforms a physical manufacturing unit into a globally discoverable, institutionally trusted trade entity.
          </p>

          {/* The 3 Layers */}
          <div className="space-y-5">
            <LayerItem
              number="01"
              title="Trade Card — Verified Digital Identity"
              description="A single, verified digital profile that aggregates GST, IEC, BIS certifications, factory audit data, and product catalogs into one institutionally-trustworthy identity — the exporter's passport to global trade."
            />
            <LayerItem
              number="02"
              title="Agent Ekayan — Neuro-Symbolic HSN Classification"
              description="An AI engine built on India's General Rules of Interpretation (GRI 1–6) that classifies products to the correct 8-digit HSN code with audit-grade explainability — not probabilistic guessing, but rule-anchored, legally defensible classification."
            />
            <LayerItem
              number="03"
              title="Verified Inventory — Pre-Classified Catalogs"
              description="Every product in a manufacturer's catalog is pre-classified, pre-verified, and structured for instant discovery by global buyers — searchable by HSN code, specification, certification, and capacity."
            />
          </div>
        </section>


        {/* ——— Section 6: The Window Is Open ——— */}
        <section className="mb-20">
          <SectionHeading number="06" title="The Window Is Open — But Not Forever" />

          <p className="font-sans font-extralight text-base md:text-lg leading-relaxed md:leading-loose text-[#E5E5E5]/80 mb-6">
            China did not build its digital trade dominance overnight. It took a decade of systematic investment in trade infrastructure, digital identity systems, AI-powered logistics, and verified supplier networks. They built the rails. Their manufacturers ride on them.
          </p>

          <p className="font-sans font-extralight text-base md:text-lg leading-relaxed md:leading-loose text-[#E5E5E5]/80 mb-6">
            India has the manufacturing muscle. India has the AI talent. India has the policy momentum. What India does not have — yet — is the digital trust infrastructure that makes its 1.3 million SME exporters visible, verifiable, and transactable to the world.
          </p>

          <p className="font-sans font-extralight text-base md:text-lg leading-relaxed md:leading-loose text-[#E5E5E5]/80 mb-12">
            That is what we are building. Not another marketplace. Not another directory. A <span className="text-[#D4CAA3]">sovereign trade operating system</span> — built on verified identity, neuro-symbolic AI, and institutional trust — before the window closes.
          </p>

          {/* Final Punchline */}
          <div className="text-center py-8 border-t border-b border-[#D4CAA3]/15">
            <p
              className="text-lg md:text-2xl font-[family-name:var(--font-playfair)] text-[#F9F6EE] leading-relaxed max-w-2xl mx-auto"
              style={{ textShadow: "0 0 30px rgba(212, 202, 163, 0.2)" }}
            >
              &ldquo;HindTrade AI is building the digital trust layer for India&apos;s 1.3 million SME exporters.&rdquo;
            </p>
          </div>
        </section>


        {/* ═══════════════ FOOTER ═══════════════ */}
        <footer className="border-t border-white/[0.06] pt-10">
          {/* Tags */}
          <div className="flex flex-wrap gap-3 mb-8">
            <span className="border-[0.5px] border-[#D4CAA3]/30 px-4 py-1.5 text-[10px] font-sans tracking-[0.2em] text-[#D4CAA3]/70 uppercase bg-[#D4CAA3]/5">
              IIT Ropar Incubated
            </span>
            <span className="border-[0.5px] border-[#D4CAA3]/30 px-4 py-1.5 text-[10px] font-sans tracking-[0.2em] text-[#D4CAA3]/70 uppercase bg-[#D4CAA3]/5">
              Pvt Ltd Registered
            </span>
            <span className="border-[0.5px] border-[#D4CAA3]/30 px-4 py-1.5 text-[10px] font-sans tracking-[0.2em] text-[#D4CAA3]/70 uppercase bg-[#D4CAA3]/5">
              GITEX Dubai 2026
            </span>
            <span className="border-[0.5px] border-[#D4CAA3]/30 px-4 py-1.5 text-[10px] font-sans tracking-[0.2em] text-[#D4CAA3]/70 uppercase bg-[#D4CAA3]/5">
              WikiExpo 2026
            </span>
          </div>

          {/* Website */}
          <p className="text-xs font-sans text-zinc-500 mb-6">
            <span className="text-[#D4CAA3]/50">hindtrade.ai</span>
          </p>

          {/* References */}
          <div className="border-t border-white/[0.04] pt-6">
            <h5 className="text-[9px] font-sans tracking-[0.2em] text-zinc-600 uppercase mb-3">
              References
            </h5>
            <ul className="space-y-1.5 text-[10px] font-sans text-zinc-600 leading-relaxed">
              <li>Stanford HAI — &ldquo;Artificial Intelligence Index Report 2025&rdquo;</li>
              <li>Directorate General of Foreign Trade (DGFT), Government of India</li>
              <li>ResearchAndMarkets — &ldquo;India B2B E-Commerce Market Report 2024–2029&rdquo;</li>
              <li>Centre for International Governance Innovation — &ldquo;Digital Trade Policy&rdquo;</li>
              <li>McKinsey Global Institute — &ldquo;Digital India: Technology to Transform a Connected Nation&rdquo;</li>
              <li>World Customs Organization — Harmonized System Convention</li>
              <li>Ministry of Commerce & Industry — Export Promotion Package 2025–26</li>
            </ul>
          </div>
        </footer>
      </article>
    </main>
  );
}


/* ═══════════════════════════════════════════
   Sub-components (co-located, single-file)
   ═══════════════════════════════════════════ */

function SectionHeading({ number, title }: { number: string; title: string }) {
  return (
    <div className="mb-8">
      <span className="text-[10px] font-sans tracking-[0.25em] text-[#D4CAA3]/40 uppercase block mb-2">
        {number}
      </span>
      <h2 className="text-2xl md:text-3xl font-[family-name:var(--font-playfair)] font-normal text-[#F9F6EE] leading-snug tracking-tight">
        {title}
      </h2>
      <div className="w-10 h-[0.5px] bg-[#D4CAA3]/20 mt-4" />
    </div>
  );
}

function StatLine({
  label,
  value,
  last = false,
}: {
  label: string;
  value: string;
  last?: boolean;
}) {
  return (
    <div className={`flex justify-between items-baseline gap-4 ${last ? "" : "mb-4 pb-4 border-b border-white/[0.05]"}`}>
      <span className="text-xs font-sans font-extralight text-[#E5E5E5]/50 leading-snug">
        {label}
      </span>
      <span className="text-sm font-[family-name:var(--font-cormorant)] text-[#D4CAA3] font-light tracking-wide whitespace-nowrap">
        {value}
      </span>
    </div>
  );
}

function GapCard({
  id,
  title,
  children,
  className = "",
}: {
  id: string;
  title: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`border-[0.5px] border-white/[0.08] bg-white/[0.02] p-6 md:p-8 ${className}`}>
      <div className="flex items-baseline gap-3 mb-4">
        <span className="text-[10px] font-sans tracking-[0.2em] text-[#D4CAA3]/40 uppercase">
          {id}
        </span>
        <h3 className="text-base md:text-lg font-[family-name:var(--font-playfair)] font-normal text-[#F9F6EE] tracking-tight">
          {title}
        </h3>
      </div>
      {children}
    </div>
  );
}

function PenaltyItem({ text }: { text: string }) {
  return (
    <li className="flex items-start gap-3">
      <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#D4CAA3]/40 mt-1.5 shrink-0" />
      <span className="text-sm font-sans text-[#E5E5E5]/80 font-light">
        {text}
      </span>
    </li>
  );
}

function LayerItem({
  number,
  title,
  description,
}: {
  number: string;
  title: string;
  description: string;
}) {
  return (
    <div className="flex gap-5 border-[0.5px] border-white/[0.08] bg-white/[0.02] p-5 md:p-6">
      <span
        className="text-2xl font-[family-name:var(--font-cormorant)] font-light text-[#D4CAA3]/30 leading-none mt-0.5 select-none"
      >
        {number}
      </span>
      <div>
        <h4 className="text-sm md:text-base font-[family-name:var(--font-playfair)] font-normal text-[#D4CAA3] tracking-tight mb-2">
          {title}
        </h4>
        <p className="text-xs md:text-sm font-sans font-extralight text-[#E5E5E5]/70 leading-relaxed">
          {description}
        </p>
      </div>
    </div>
  );
}

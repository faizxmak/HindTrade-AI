'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { CheckCircle2, ArrowRight, Shield } from 'lucide-react';
import { useChatStore } from '@/store/chat-store';

interface ClusterCard {
  image: string;
  /** Optional array of product dossier images that rotate in the card hero */
  dossierImages?: string[];
  badgeLeft: string;
  badgeRight: string;
  title: string;
  subtitle: string;
  stat1Value: string;
  stat1Label: string;
  stat1HasShield?: boolean;
  stat2Value: string;
  stat2Label: string;
  bullets: string[];
  cta: string;
  href?: string;
  chatPrompt?: string;
}

const CLUSTER_CARDS: ClusterCard[] = [
  {
    image: '/images/sports-cluster.jpg',
    dossierImages: [
      '/images/products/belco-vintage-football.png',
      '/images/products/placeholder-belco-domain-grade-1.jpg',
      '/images/products/placeholder-belco-batter-gloves-pro.jpg',
      '/images/products/belco-batting-pads.png',
      '/images/products/placeholder-belco-diablo-leather-ball.jpg',
      '/images/products/placeholder-belco-max-limited-edition.jpg',
    ],
    badgeLeft: '🏆 EXPORT READY',
    badgeRight: 'OEM / ODM',
    title: 'Sports & Equipment',
    subtitle: 'Jalandhar Manufacturing Cluster',
    stat1Value: '80+',
    stat1Label: 'VERIFIED FACTORIES',
    stat1HasShield: true,
    stat2Value: '30 Days',
    stat2Label: 'AVG. LEAD TIME',
    bullets: [
      'English Willow, Premium Leather & PU',
      '100% Custom branding & private label',
      'MCC & Global compliance verified',
    ],
    cta: 'Explore Sports Capacity',
    href: '/showroom?industry=sports-goods',
  },
  {
    image: '/images/textile-cluster.jpg',
    dossierImages: [
      '/images/products/textile-towels.png',
      '/images/products/textile-yarn-spools.png',
      '/images/products/textile-bedlinen.png',
      '/images/products/textile-activewear-tshirt.png',
      '/images/products/textile-fabric-rolls.png',
    ],
    badgeLeft: '🧵 RAW TO RETAIL',
    badgeRight: 'GOTS Certified',
    title: 'Textiles & Apparel',
    subtitle: 'Ludhiana & Panipat Clusters',
    stat1Value: '120+',
    stat1Label: 'VERIFIED MILLS',
    stat1HasShield: true,
    stat2Value: '100%',
    stat2Label: 'QC INSPECTED',
    bullets: [
      'Core Materials: Organic Cotton, Terry & Recycled Yarns',
      'Custom dyeing, weaving, and knitting capabilities',
      'End-to-end tech-pack to finished garment execution',
    ],
    cta: 'Explore Textile Capacity',
    href: '/showroom?industry=textiles-apparel',
  },
  {
    image: '/images/wood-cluster.jpg',
    dossierImages: [
      '/images/products/furniture-sheesham-table.png',
      '/images/products/furniture-mango-chair.png',
      '/images/products/furniture-epoxy-table.png',
    ],
    badgeLeft: '🪑 HIGH CAPACITY',
    badgeRight: 'Premium Finish',
    title: 'Furniture & Decor',
    subtitle: 'Saharanpur & Jodhpur Clusters',
    stat1Value: '50+',
    stat1Label: 'VERIFIED FACTORIES',
    stat1HasShield: true,
    stat2Value: 'FSC',
    stat2Label: 'WOOD SOURCING',
    bullets: [
      'Core Materials: Solid Sheesham, Mango Wood & Iron',
      'Epoxy resin finishing and commercial-grade durability',
      'Strict Pre-Shipment Inspection (PSI) photos & video',
    ],
    cta: 'Explore Furniture Capacity',
    href: '/showroom?industry=furniture-decor',
  },
  {
    image: '/images/pexels-fatih-turan-63325184-12810604.jpg',
    badgeLeft: '⚡ AI MATCHMAKING',
    badgeRight: 'Free Quote',
    title: 'Custom B2B Sourcing',
    subtitle: 'Upload your tech pack. We find the exact factory.',
    stat1Value: '< 4 hrs',
    stat1Label: 'QUOTE TIME',
    stat2Value: '3 Nodes',
    stat2Label: 'PRICE COMPARISON',
    bullets: [
      'Any product, any spec, any quantity',
      'We negotiate, audit, and ship directly to your door',
      'OEM / private label from 100 units',
    ],
    cta: 'Request Sourcing',
    href: '/chat',
  },
];

/* ------------------------------------------------------------------ */
/*  Rotating Dossier Image Hero — crossfade carousel for product shots */
/* ------------------------------------------------------------------ */
function RotatingDossierHero({ images, alt }: { images: string[]; alt: string }) {
  const [activeIndex, setActiveIndex] = useState(0);

  const advance = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % images.length);
  }, [images.length]);

  useEffect(() => {
    const timer = setInterval(advance, 2800);
    return () => clearInterval(timer);
  }, [advance]);

  return (
    <>
      {images.map((src, i) => (
        <div
          key={src}
          className="absolute inset-0 transition-opacity duration-1000 ease-in-out"
          style={{ opacity: i === activeIndex ? 1 : 0 }}
        >
          <Image
            src={src}
            alt={`${alt} — Product ${i + 1}`}
            fill
            className="object-contain p-4 sm:p-5 drop-shadow-[0_8px_24px_rgba(0,0,0,0.6)]"
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
          />
        </div>
      ))}

      {/* Dot indicators */}
      <div className="absolute bottom-2.5 left-1/2 -translate-x-1/2 flex gap-1.5 z-20">
        {images.map((_, i) => (
          <button
            key={i}
            onClick={() => setActiveIndex(i)}
            aria-label={`View product ${i + 1}`}
            className={`w-1.5 h-1.5 rounded-full transition-all duration-500 ${i === activeIndex
                ? 'bg-[#D4CAA3] w-4'
                : 'bg-white/20 hover:bg-white/40'
              }`}
          />
        ))}
      </div>
    </>
  );
}

/* ------------------------------------------------------------------ */
/*  Main Section                                                       */
/* ------------------------------------------------------------------ */
export function ClusterSection() {
  const router = useRouter();
  const setChatOpen = useChatStore((state) => state.setOpen);

  return (
    <section
      id="clusters"
      className="py-16 md:py-28 bg-[#0A0A0A] relative overflow-hidden"
    >
      {/* Ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[60%] bg-[#D4CAA3]/[0.03] blur-[100px] md:blur-[160px] pointer-events-none" />

      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
          <span className="inline-block text-[10px] md:text-xs tracking-[0.3em] font-sans uppercase text-[#D4CAA3]/70 mb-3 md:mb-4">
            OUR MANUFACTURING NETWORK
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-serif text-[#F9F6EE] leading-[1.3] [text-wrap:balance]">
            Source From India&apos;s Verified Factory Clusters
          </h2>
          <p className="text-sm md:text-base text-zinc-400 font-sans font-light mt-4 md:mt-5 leading-relaxed [text-wrap:balance]">
            Direct access to audited manufacturing clusters. No brokers, no
            inflated quotes. Transparent pricing with full execution support.
          </p>
        </div>

        {/* 4-Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
          {CLUSTER_CARDS.map((card) => {
            const hasDossier = card.dossierImages && card.dossierImages.length > 0;

            return (
              <div
                key={card.title}
                onClick={() => {
                  if (card.href) {
                    router.push(card.href);
                  } else if (card.chatPrompt) {
                    setChatOpen(true, card.chatPrompt);
                  }
                }}
                className="group relative bg-[#111111] border border-white/10 rounded-2xl overflow-hidden flex flex-col h-full transition-all duration-300 hover:-translate-y-1 hover:border-[#D4CAA3]/40 hover:shadow-[0_8px_30px_rgb(212,202,163,0.1)] cursor-pointer"
              >
                {/* Top gradient accent on hover */}
                <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#D4CAA3]/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10" />

                {/* Top Image Area */}
                <div
                  className={`relative h-44 sm:h-48 overflow-hidden ${hasDossier ? 'bg-[#0D0D0D]' : 'bg-zinc-800'
                    }`}
                >
                  {hasDossier ? (
                    /* Rotating real product dossier images */
                    <RotatingDossierHero
                      images={card.dossierImages!}
                      alt={card.title}
                    />
                  ) : (
                    /* Static hero image for other clusters */
                    <Image
                      src={card.image}
                      alt={card.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    />
                  )}

                  {/* Inner shadow overlay for depth */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-[#111111]/20 to-transparent pointer-events-none z-[5]" />
                  <div className="absolute inset-0 shadow-[inset_0_-20px_40px_rgba(17,17,17,0.8)] pointer-events-none z-[5]" />

                  {/* Top Left Badge */}
                  <div className="absolute top-3 left-3 bg-black/50 backdrop-blur-sm text-white px-2 py-1 rounded text-[10px] font-sans tracking-wide z-10">
                    {card.badgeLeft}
                  </div>

                  {/* Top Right Badge */}
                  <div className="absolute top-3 right-3 bg-black/50 backdrop-blur-sm text-white px-2 py-1 rounded text-[10px] font-sans z-10">
                    {card.badgeRight}
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-4 sm:p-5 flex flex-col flex-1">
                  {/* Title & Subtitle */}
                  <h3 className="text-lg md:text-xl font-serif text-[#F9F6EE] leading-snug">
                    {card.title}
                  </h3>
                  <p className="text-[11px] md:text-xs text-zinc-500 font-sans mt-1 leading-relaxed">
                    {card.subtitle}
                  </p>

                  {/* Stat Box */}
                  <div className="bg-[#1A1A1A] rounded-lg p-3 sm:p-3.5 mt-3.5 flex divide-x divide-white/10">
                    <div className="flex-1 text-center pr-3">
                      <div className="text-base md:text-lg font-bold text-[#F9F6EE] font-sans leading-none">
                        {card.stat1Value}
                      </div>
                      <div className="flex items-center justify-center gap-1 mt-1.5">
                        {card.stat1HasShield && (
                          <Shield
                            className="w-3 h-3 text-[#D4CAA3]/60"
                            strokeWidth={2}
                          />
                        )}
                        <span className="text-[9px] md:text-[10px] text-zinc-500 font-sans uppercase tracking-wider leading-tight text-center [text-wrap:balance]">
                          {card.stat1Label}
                        </span>
                      </div>
                    </div>
                    <div className="flex-1 text-center pl-3">
                      <div className="text-base md:text-lg font-bold text-[#F9F6EE] font-sans leading-none">
                        {card.stat2Value}
                      </div>
                      <div className="text-[9px] md:text-[10px] text-zinc-500 font-sans uppercase tracking-wider mt-1.5 leading-tight text-center [text-wrap:balance]">
                        {card.stat2Label}
                      </div>
                    </div>
                  </div>

                  {/* Checkmark List */}
                  <ul className="mt-4 space-y-2 flex-1">
                    {card.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2">
                        <CheckCircle2
                          className="w-3.5 h-3.5 text-[#D4CAA3] mt-0.5 shrink-0"
                          strokeWidth={2}
                        />
                        <span className="text-[11px] md:text-xs text-zinc-400 font-sans font-light leading-relaxed">
                          {bullet}
                        </span>
                      </li>
                    ))}
                  </ul>

                  {/* CTA */}
                  <div className="mt-4 pt-3.5 border-t border-white/5">
                    <div className="group/cta flex items-center gap-1.5 text-xs font-bold font-sans text-[#D4CAA3] group-hover:text-[#F9F6EE] transition-colors duration-300">
                      <span>{card.cta}</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

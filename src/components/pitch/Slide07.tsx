"use client";

import React from "react";
import { motion } from "framer-motion";

const directors = [
  {
    name: "Harshit Choudhary",
    title: "Founder & CEO",
    subtext: "B.Tech CSE, NIT Jalandhar",
    description: "Architect of the HindTrade AI Sovereign Protocol.",
    image: "/team/harshit.jpeg",
  },
  {
    name: "Arpit Kaushal",
    title: "Co-Founder & CMO",
    subtext: "B.Tech Mechanical, NIT Jalandhar",
    description: "Driving market acquisition, onboarding, and strategic growth.",
    image: "/team/arpit.jpeg",
  },
  {
    name: "Faizan Makrani",
    title: "Strategic Operations",
    subtext: "B.Tech CSE, NITJ | Currently @Jay Mills, Sri Lanka",
    description: "Bridging cross-border supply chain gaps and global trade execution.",
    image: "/team/faizan.jpeg",
  },
  {
    name: "Achyut Gupta",
    title: "Engineering Core",
    subtext: "B.Tech CSE, NITJ | Currently @ Google",
    description: "Scaling enterprise-grade architecture and robust data security.",
    image: "/team/achyut.png",
  },
];

const advisors = [
  {
    name: "Prof. Shray Pathak",
    title: "Director, IIT Ropar TBIF",
    subtext: "Strategic Advisor",
    description: "Deep expertise in Indian manufacturing. Championing HindTrade's incubation and industrial adoption.",
    image: "/team/shray.jpeg",
  },
  {
    name: "Prof. Samayveer Singh",
    title: "Faculty, NIT Jalandhar",
    subtext: "Research Advisor",
    description: "Recognized in the Top 2% of Scientists globally. Guiding technical research and algorithmic integrity.",
    image: "/team/samayveer.jpg",
  },
  {
    name: "Prof. Pranjal",
    title: "Faculty, NIT Jalandhar",
    subtext: "AI & Neural Models",
    description: "Core advisor for Neural AI Models. The mathematical backbone behind Agent Ekayan's intelligence.",
    image: "/team/pranjal.jpeg",
  },
  {
    name: "Vikram Goyel",
    title: "ISGE Organizer",
    subtext: "Special Thanks",
    description: "For the visionary support and providing the strategic launchpad at the ISGE 2026 Sports Expo.",
    image: "/team/vikram.jpg",
  },
];

export const Slide07 = React.memo(() => {
  return (
    <section className="w-full flex flex-col relative bg-[#0A0A0A] py-24">

      <div className="flex flex-col items-center h-full max-w-7xl mx-auto px-6 md:px-12 z-10 w-full mt-2">
        
        {/* Section 1: Board of Directors */}
        <div className="w-full mb-8">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, margin: "-50px" }}
            transition={{ duration: 0.8 }}
            className="text-center mb-6"
          >
            <h2
              className="text-2xl md:text-3xl font-[family-name:var(--font-cormorant)] font-light text-[#F9F6EE] leading-[1.15] tracking-[0.05em] uppercase"
              style={{ textShadow: "0 0 30px rgba(249, 246, 238, 0.15)" }}
            >
              BOARD OF DIRECTORS
            </h2>
            <div className="w-10 h-[1px] bg-[#D4CAA3]/40 mx-auto mt-3" />
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 w-full">
            {directors.map((person, idx) => (
              <motion.div
                key={person.name}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, margin: "-50px" }}
                transition={{ duration: 0.5, delay: 0.1 * idx }}
                className="bg-white/[0.02] border border-white/10 hover:border-[#D4CAA3]/40 hover:bg-white/[0.04] transition-all duration-500 rounded-xl p-5 flex flex-col items-center text-center group"
              >
                <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-white/5 border-[1.5px] border-[#D4CAA3]/20 object-cover mb-4 overflow-hidden flex items-center justify-center group-hover:border-[#D4CAA3]/60 transition-colors duration-500 relative">
                  {person.image ? (
                    <img src={person.image} alt={person.name} className="w-full h-full object-cover" />
                  ) : (
                    <span className="text-[#D4CAA3]/20 text-2xl font-serif font-light">{person.name.charAt(0)}</span>
                  )}
                </div>
                <h3 className="font-[family-name:var(--font-cormorant)] text-[#F9F6EE] text-lg md:text-xl mb-1 tracking-wide">
                  {person.name}
                </h3>
                <p className="text-[#D4CAA3] text-[10px] tracking-[0.15em] uppercase mb-1 font-medium">
                  {person.title}
                </p>
                <p className="text-[9px] tracking-wider text-[#E5E5E5]/50 uppercase mb-3">
                  {person.subtext}
                </p>
                <p className="text-[11px] text-[#E5E5E5]/70 font-sans font-extralight leading-relaxed max-w-[220px]">
                  {person.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Section 2: Advisory Board & Mentors */}
        <div className="w-full mb-4">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, margin: "-50px" }}
            transition={{ duration: 0.8 }}
            className="text-center mb-6"
          >
            <h2
              className="text-2xl md:text-3xl font-[family-name:var(--font-cormorant)] font-light text-[#F9F6EE] leading-[1.15] tracking-[0.05em] uppercase"
              style={{ textShadow: "0 0 30px rgba(249, 246, 238, 0.15)" }}
            >
              ADVISORY BOARD & MENTORS
            </h2>
            <div className="w-10 h-[1px] bg-[#D4CAA3]/40 mx-auto mt-3" />
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 w-full">
            {advisors.map((person, idx) => (
              <motion.div
                key={person.name}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, margin: "-50px" }}
                transition={{ duration: 0.5, delay: 0.1 * idx }}
                className="bg-white/[0.02] border border-white/10 hover:border-[#D4CAA3]/40 hover:bg-white/[0.04] transition-all duration-500 rounded-xl p-5 flex flex-col items-center text-center group"
              >
                <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-white/5 border-[1.5px] border-[#D4CAA3]/20 object-cover mb-4 overflow-hidden flex items-center justify-center group-hover:border-[#D4CAA3]/60 transition-colors duration-500 relative">
                  {person.image ? (
                    <img src={person.image} alt={person.name} className="w-full h-full object-cover" />
                  ) : (
                    <span className="text-[#D4CAA3]/20 text-2xl font-serif font-light">{person.name.replace("Prof. ", "").charAt(0)}</span>
                  )}
                </div>
                <h3 className="font-[family-name:var(--font-cormorant)] text-[#F9F6EE] text-lg md:text-xl mb-1 tracking-wide">
                  {person.name}
                </h3>
                <p className="text-[#D4CAA3] text-[10px] tracking-[0.15em] uppercase mb-1 font-medium">
                  {person.title}
                </p>
                <p className="text-[9px] tracking-wider text-[#E5E5E5]/50 uppercase mb-3">
                  {person.subtext}
                </p>
                <p className="text-[11px] text-[#E5E5E5]/70 font-sans font-extralight leading-relaxed max-w-[220px]">
                  {person.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
});

Slide07.displayName = "Slide07";

export default Slide07;

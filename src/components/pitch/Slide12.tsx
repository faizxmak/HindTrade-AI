"use client";

import React from "react";
import { motion } from "framer-motion";
import { MessageCircle, Mail, MapPin, Globe, Calendar } from "lucide-react";

export const Slide12 = React.memo(() => {
  return (
    <section className="h-screen w-full snap-start snap-always flex flex-col justify-center items-center relative overflow-hidden bg-[#0A0A0A] py-6">
      
      {/* Cinematic Background Glow (Bottom Center) */}
      <div 
        className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-[1000px] h-[600px] bg-[#D4CAA3]/10 blur-[150px] rounded-[100%] pointer-events-none z-0"
      />

      {/* Main Content Container */}
      <div className="flex flex-col h-full max-w-7xl mx-auto px-4 md:px-8 lg:px-12 z-10 w-full relative justify-center">
        
        {/* 2-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-20 w-full max-w-6xl mx-auto items-center">
          
          {/* LEFT: The Final Call To Action */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, margin: "-50px" }}
            transition={{ duration: 0.6 }}
            className="flex flex-col text-center lg:text-left justify-center"
          >
            <h3 className="text-4xl md:text-5xl lg:text-6xl font-[family-name:var(--font-cormorant)] text-[#F9F6EE] mb-6 tracking-wide leading-[1.1] drop-shadow-[0_0_20px_rgba(249,246,238,0.1)]">
              Ready to become visible to the world?
            </h3>
            <p className="text-sm md:text-base lg:text-lg text-[#E5E5E5]/70 font-sans font-light leading-relaxed mb-8 max-w-md mx-auto lg:mx-0">
              Claim your spot in the Founding Cohort. Lock your sovereign infrastructure before the public launch.
            </p>
            <div className="hidden lg:block mt-8">
              <span className="text-[10px] md:text-xs font-sans tracking-[0.25em] text-[#D4CAA3] uppercase font-bold drop-shadow-[0_0_10px_rgba(212,202,163,0.3)] block border-l-2 border-[#D4CAA3] pl-4 py-1">
                HINDTRADE AI — THE OPERATING SYSTEM FOR SOVEREIGN TRADE.
              </span>
            </div>
          </motion.div>

          {/* RIGHT: The Contact Directory */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, margin: "-50px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="bg-[#D4CAA3]/[0.02] backdrop-blur-xl border border-[#D4CAA3]/20 p-6 md:p-8 lg:p-10 rounded-2xl flex flex-col space-y-5 hover:border-[#D4CAA3]/50 transition-all duration-700 relative group overflow-hidden shadow-[0_0_40px_rgba(212,202,163,0.03)]"
          >
            <div className="absolute top-0 right-0 w-40 h-40 bg-[#D4CAA3]/5 blur-[50px] rounded-full group-hover:bg-[#D4CAA3]/15 transition-colors duration-700 pointer-events-none" />

            <div className="text-center border-b border-white/10 pb-4 mb-2">
              <h4 className="text-xs tracking-[0.3em] font-sans font-semibold text-[#D4CAA3] uppercase drop-shadow-[0_0_10px_rgba(212,202,163,0.4)]">
                ✦ GET STARTED TODAY ✦
              </h4>
            </div>

            {/* Section 1: Calendly */}
            <div className="flex flex-col border-b border-white/5 pb-4">
              <span className="text-[9px] md:text-[10px] font-sans tracking-[0.25em] text-[#E5E5E5]/50 uppercase mb-2 flex items-center">
                <Calendar className="w-3 h-3 mr-2" /> BOOK A MEETING
              </span>
              <a href="https://calendly.com/harshitsinghnitj/30min" target="_blank" rel="noreferrer" className="text-base md:text-lg font-sans font-medium text-[#D4CAA3] hover:text-white transition-colors group/link flex items-center w-max">
                Meet with the Founder
                <span className="ml-2 opacity-70 group-hover/link:opacity-100 group-hover/link:translate-x-1 transition-all">→</span>
              </a>
            </div>

            {/* Section 2: WhatsApp */}
            <div className="flex flex-col border-b border-white/5 pb-4">
              <span className="text-[9px] md:text-[10px] font-sans tracking-[0.25em] text-[#E5E5E5]/50 uppercase mb-2 flex items-center">
                <MessageCircle className="w-3 h-3 mr-2" /> WHATSAPP DIRECT
              </span>
              <a href="https://wa.me/916283849492" target="_blank" rel="noreferrer" className="text-xl md:text-2xl font-[family-name:var(--font-cormorant)] text-[#F9F6EE] hover:text-[#D4CAA3] transition-colors drop-shadow-sm">
                +91 62838 49492
              </a>
            </div>

            {/* Section 3: Emails */}
            <div className="flex flex-col border-b border-white/5 pb-4">
              <span className="text-[9px] md:text-[10px] font-sans tracking-[0.25em] text-[#E5E5E5]/50 uppercase mb-2 flex items-center">
                <Mail className="w-3 h-3 mr-2" /> EXECUTIVE EMAILS
              </span>
              <div className="flex flex-col space-y-1.5">
                <a href="mailto:founder@hindtradeai.in" className="text-xs md:text-sm font-sans font-light text-[#F9F6EE] hover:text-[#D4CAA3] transition-colors">
                  founder@hindtradeai.in
                </a>
                <a href="mailto:cofounder@hindtradeai.com" className="text-xs md:text-sm font-sans font-light text-[#E5E5E5]/80 hover:text-[#D4CAA3] transition-colors">
                  cofounder@hindtradeai.com
                </a>
                <a href="mailto:harshitsinghnitj@gmail.com" className="text-xs md:text-sm font-sans font-light text-[#E5E5E5]/80 hover:text-[#D4CAA3] transition-colors">
                  harshitsinghnitj@gmail.com
                </a>
              </div>
            </div>

            {/* Section 4: Location */}
            <div className="flex flex-col border-b border-white/5 pb-4">
              <span className="text-[9px] md:text-[10px] font-sans tracking-[0.25em] text-[#E5E5E5]/50 uppercase mb-2 flex items-center">
                <MapPin className="w-3 h-3 mr-2" /> HEADQUARTERS
              </span>
              <div className="flex flex-col text-[10px] md:text-xs font-sans font-light leading-relaxed text-[#F9F6EE]">
                <span>Top Floor (East Wing), M. Visvesvaraya Block</span>
                <span>Indian Institute Of Technology, Ropar</span>
                <span>Rupnagar - 140001, Punjab, India</span>
              </div>
              <span className="text-[10px] text-[#D4CAA3] font-sans font-light italic mt-2 drop-shadow-[0_0_10px_rgba(212,202,163,0.3)] border-l border-[#D4CAA3]/30 pl-2">
                "Available for exclusive in-person onboarding & factory visits"
              </span>
            </div>

            {/* Section 5: Web */}
            <div className="flex flex-col pt-1">
              <span className="text-[9px] md:text-[10px] font-sans tracking-[0.25em] text-[#E5E5E5]/50 uppercase mb-2 flex items-center">
                <Globe className="w-3 h-3 mr-2" /> PORTAL ACCESS
              </span>
              <a href="https://hindtradeai.in" target="_blank" rel="noreferrer" className="text-sm md:text-base font-sans font-medium text-[#F9F6EE] hover:text-[#D4CAA3] transition-colors group/link flex items-center w-max">
                hindtradeai.in
                <span className="ml-1 opacity-50 group-hover/link:opacity-100 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-all text-[#D4CAA3]">↗</span>
              </a>
            </div>

          </motion.div>

        </div>

      </div>
    </section>
  );
});

Slide12.displayName = "Slide12";

export default Slide12;

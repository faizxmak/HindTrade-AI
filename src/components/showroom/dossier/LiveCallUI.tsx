'use client';
import { Mic, Square, Loader2, Volume2, PhoneOff } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useVoiceAgent } from '@/hooks/useVoiceAgent';

interface Props {
  dossierData: any;
  onClose: () => void;
}

export default function LiveCallUI({ dossierData, onClose }: Props) {
  const { status, subtitle, isMuted, handleOrbClick, toggleMute } = useVoiceAgent({ dossierData, onClose });

  return (
    <AnimatePresence>
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="absolute inset-0 z-[100] bg-[#050505] flex flex-col items-center justify-center overflow-hidden"
      >
        {/* Animated Background Gradients */}
        <div className="absolute inset-0 flex items-center justify-center opacity-30 pointer-events-none">
          {status === 'recording' && (
            <motion.div 
              className="w-[40vw] h-[40vw] max-w-[600px] max-h-[600px] rounded-full bg-red-500/20 blur-[100px]"
              animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          )}
          {status === 'playing' && (
            <motion.div 
              className="w-[50vw] h-[50vw] max-w-[700px] max-h-[700px] rounded-full bg-[#D4CAA3]/10 blur-[120px]"
              animate={{ scale: [1, 1.1, 1], opacity: [0.2, 0.5, 0.2] }}
              transition={{ duration: 3, repeat: Infinity }}
            />
          )}
        </div>

        {/* Top Header */}
        <div className="absolute top-0 left-0 w-full p-8 flex justify-between items-center z-10">
          <div className="flex items-center gap-3">
            <img
              src="/images/LOGO.png"
              alt="Ekayan"
              className="w-6 h-6 invert brightness-[1.5] contrast-[1.2] sepia-[0.8] hue-rotate-[-10deg] saturate-[1.5] object-contain"
            />
            <span className="font-serif tracking-widest text-sm uppercase text-[#D4CAA3]">Agent Ekayan Live</span>
          </div>
        </div>

        {/* TYPOGRAPHY */}
        <div className="relative z-10 text-center space-y-3 max-w-lg mx-auto mb-16">
          <h2 className="font-serif text-white tracking-widest text-3xl md:text-4xl uppercase drop-shadow-xl">Commence Neural Sourcing</h2>
          <p className="font-sans text-zinc-400 font-light text-base md:text-lg">Speak directly to Agent Ekayan. State the exact commodity, destination port, or compliance standard you wish to audit.</p>
        </div>

        {/* The Gemini-Style Orb */}
        <div className="relative flex flex-col items-center justify-center z-10 w-full max-w-md mx-auto">
          <motion.button
            whileHover={{ scale: status === 'idle' ? 1.05 : 1 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleOrbClick}
            disabled={status === 'processing'}
            className={`relative w-40 h-40 md:w-48 md:h-48 rounded-full flex items-center justify-center shadow-2xl transition-colors duration-500 ${
              status === 'idle' ? 'bg-[#111] border border-white/10 hover:border-white/30' :
              status === 'recording' ? 'bg-red-500 border border-red-400' :
              status === 'processing' ? 'bg-[#111] border border-[#D4CAA3]/30' :
              'bg-white'
            }`}
          >
            {/* GOLDEN UNIVERSE ORB (Recording Rings) */}
            {status === 'recording' && (
              <>
                <motion.div
                  className="absolute inset-0 rounded-full border border-[#D4AF37]"
                  animate={{ scale: [1, 1.8], opacity: [0.8, 0] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeOut" }}
                />
                <motion.div
                  className="absolute inset-0 rounded-full border border-[#D4AF37]"
                  animate={{ scale: [1, 2.5], opacity: [0.5, 0] }}
                  transition={{ duration: 2.5, repeat: Infinity, ease: "easeOut", delay: 0.5 }}
                />
                <motion.div
                  className="absolute inset-0 rounded-full border border-[#D4AF37]"
                  animate={{ scale: [1, 1.2, 1], opacity: [1, 0, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                />
              </>
            )}

            {/* Playing Rings (Siri/Gemini style) */}
            {status === 'playing' && (
              <>
                <motion.div
                  className="absolute inset-0 rounded-full border border-[#D4CAA3]/50"
                  animate={{ scale: [1, 1.6, 1], opacity: [0.8, 0, 0.8] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                />
                <motion.div
                  className="absolute inset-0 rounded-full border border-[#D4CAA3]/30"
                  animate={{ scale: [1, 1.3, 1], opacity: [0.5, 0, 0.5] }}
                  transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
                />
              </>
            )}

            {/* Inner Icon */}
            <div className="relative z-10 pointer-events-none text-white">
              {status === 'idle' && <Mic className="w-12 h-12 opacity-50" />}
              {status === 'recording' && <Square className="w-10 h-10 fill-current" />}
              {status === 'processing' && <Loader2 className="w-12 h-12 text-[#D4CAA3] animate-spin opacity-80" />}
              {status === 'playing' && (
                <div className="flex gap-2">
                  <motion.div className="w-2 bg-black rounded-full" animate={{ height: [12, 32, 12] }} transition={{ duration: 0.5, repeat: Infinity }} />
                  <motion.div className="w-2 bg-black rounded-full" animate={{ height: [12, 48, 12] }} transition={{ duration: 0.5, delay: 0.1, repeat: Infinity }} />
                  <motion.div className="w-2 bg-black rounded-full" animate={{ height: [12, 24, 12] }} transition={{ duration: 0.5, delay: 0.2, repeat: Infinity }} />
                </div>
              )}
            </div>
          </motion.button>

          {/* Subtitle Status */}
          <motion.p 
            key={subtitle}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-12 text-zinc-400 font-light text-center px-6 max-w-sm h-8"
          >
            {subtitle}
          </motion.p>
        </div>

        {/* Bottom Controls */}
        <div className="absolute bottom-12 left-0 w-full flex justify-center items-center gap-6 z-10">
          <button
            onClick={onClose}
            className="flex items-center gap-2 px-6 py-3 rounded-full bg-[#1a1a1a] border border-white/10 hover:bg-[#222] text-zinc-300 hover:text-white transition-all shadow-xl"
          >
            <PhoneOff className="w-4 h-4 text-red-400" />
            <span className="text-sm font-medium">End Call</span>
          </button>
          
          {/* MUTE CONTROL */}
          <button 
            onClick={toggleMute}
            className={`flex items-center gap-2 px-6 py-3 rounded-full border transition-all shadow-xl ${
              isMuted ? 'bg-[#D4AF37]/20 border-[#D4AF37] text-[#D4AF37]' : 'bg-[#1a1a1a] border-white/10 hover:bg-[#222] text-zinc-300 hover:text-white'
            }`}
          >
            <Volume2 className={`w-4 h-4 ${isMuted ? 'text-[#D4AF37]' : 'text-zinc-400'}`} />
            <span className="text-sm font-medium">{isMuted ? 'Unmute Agent' : 'Mute Agent'}</span>
          </button>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}

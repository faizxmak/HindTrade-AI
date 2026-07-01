'use client';
import { useState, useRef, useEffect } from 'react';
import { Mic, Square, Loader2, Volume2, X, PhoneOff } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface Props {
  dossierData: any;
  onClose: () => void;
}

export default function LiveCallUI({ dossierData, onClose }: Props) {
  const [status, setStatus] = useState<'idle' | 'recording' | 'processing' | 'playing'>('idle');
  const [subtitle, setSubtitle] = useState('Tap the glowing orb to begin.');
  // --- INJECTED: MUTE CONTROL STATE ---
  const [isMuted, setIsMuted] = useState(false);
  // ------------------------------------
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const currentAudioRef = useRef<HTMLAudioElement | null>(null);
  const historyRef = useRef<{ role: string; content: string }[]>([]);

  // Production-Grade Audio Queue System
  const audioQueueRef = useRef<string[]>([]);
  const isPlayingQueueRef = useRef(false);
  const activeTTSFetchesRef = useRef(0);
  const streamFinishedRef = useRef(false);

  useEffect(() => {
    // --- INJECTED: 2 MINUTE HARD LIMIT ---
    const sessionTimer = setTimeout(() => {
      console.log("DEBUG: Maximum 2-minute session limit reached. Terminating call.");
      handleUserInterruption();
      stopRecording();
      onClose();
    }, 120000); // 120 seconds
    // -------------------------------------

    // Clean up completely when unmounted
    return () => {
      clearTimeout(sessionTimer);
      handleUserInterruption();
      stopRecording();
    };
  }, []);

  const checkIdleState = () => {
    if (streamFinishedRef.current && audioQueueRef.current.length === 0 && !isPlayingQueueRef.current && activeTTSFetchesRef.current === 0) {
      setStatus('idle');
      setSubtitle('Tap orb to speak again');
    }
  };

  const playNextInQueue = () => {
    if (audioQueueRef.current.length === 0) {
      isPlayingQueueRef.current = false;
      checkIdleState();
      return;
    }
    
    isPlayingQueueRef.current = true;
    setStatus('playing');
    setSubtitle('Agent Ekayan is speaking...');
    
    const audioUrl = audioQueueRef.current.shift()!;
    const audio = new Audio(audioUrl);
    // --- INJECTED: MUTE CONTROL LOGIC ---
    audio.muted = isMuted;
    // ------------------------------------
    currentAudioRef.current = audio;
    
    audio.onplay = () => setStatus('playing');
    audio.onended = () => playNextInQueue();
    audio.play().catch(err => {
      console.error("Browser blocked audio play:", err);
      playNextInQueue();
    });
  };

  const enqueueAudio = (audioUrl: string) => {
    audioQueueRef.current.push(audioUrl);
    if (!isPlayingQueueRef.current) {
      playNextInQueue();
    }
  };

  const handleUserInterruption = () => {
    audioQueueRef.current = []; // Clear pending audio
    if (currentAudioRef.current && !currentAudioRef.current.paused) {
      currentAudioRef.current.pause();
      currentAudioRef.current.currentTime = 0;
      setStatus('idle');
      setSubtitle('Interrupted. Tap orb to speak.');
    }
  };

  const stopRecording = () => {
    mediaRecorderRef.current?.stop();
    mediaRecorderRef.current?.stream.getTracks().forEach(track => track.stop());
  };

  const startRecording = async () => {
    handleUserInterruption();
    setSubtitle('Listening... Speak now.');
    
    try {
      // INJECTED: Create AudioContext synchronously BEFORE the await so it binds to the user gesture
      const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
      if (audioContext.state === 'suspended') {
        await audioContext.resume();
      }

      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      
      // --- SILENCE DETECTION ---
      const analyser = audioContext.createAnalyser();
      const microphone = audioContext.createMediaStreamSource(stream);
      microphone.connect(analyser);
      analyser.fftSize = 256;
      const bufferLength = analyser.frequencyBinCount;
      const dataArray = new Uint8Array(bufferLength);
      
      let silenceStart = Date.now();
      const SILENCE_THRESHOLD = 10;
      const SILENCE_DURATION = 2500;
      
      const checkSilence = () => {
        if (mediaRecorderRef.current?.state !== 'recording') {
          if (audioContext.state !== 'closed') audioContext.close().catch(() => {});
          return;
        }
        
        analyser.getByteFrequencyData(dataArray);
        const volume = dataArray.reduce((a, b) => a + b, 0) / bufferLength;
        
        if (volume > SILENCE_THRESHOLD) {
          silenceStart = Date.now();
        } else {
          if (Date.now() - silenceStart > SILENCE_DURATION) {
            console.log("DEBUG: Silence detected. Auto-stopping recording.");
            stopRecording();
            if (audioContext.state !== 'closed') audioContext.close().catch(() => {});
            return;
          }
        }
        requestAnimationFrame(checkSilence);
      };
      };
      // -----------------------------------

      const getSupportedMimeType = () => {
        if (typeof MediaRecorder === 'undefined') return 'audio/webm';
        const types = ['audio/webm', 'audio/mp4', 'audio/ogg', 'audio/wav', 'audio/aac'];
        for (const t of types) {
          if (MediaRecorder.isTypeSupported(t)) return t;
        }
        return 'audio/webm';
      };
      const activeMimeType = getSupportedMimeType();

      const mediaRecorder = new MediaRecorder(stream, { mimeType: activeMimeType });
      mediaRecorderRef.current = mediaRecorder;

      const chunks: Blob[] = [];
      mediaRecorder.ondataavailable = (e) => chunks.push(e.data);
      mediaRecorder.onstop = async () => {
        setStatus('processing');
        setSubtitle('Transcribing & Analyzing...');
        streamFinishedRef.current = false;
        activeTTSFetchesRef.current = 0;
        try {
          // iOS Safari defaults to audio/mp4 (m4a), not webm. Dynamic extraction fixes parsing crash.
          const blob = new Blob(chunks, { type: activeMimeType });
          
          // STT
          const sttRes = await fetch('/api/stt', { 
            method: 'POST', 
            headers: { 'Content-Type': blob.type },
            body: blob 
          });
          const { text } = await sttRes.json();
          if (!text || text.trim() === "") {
            setStatus('idle');
            setSubtitle("Couldn't hear anything. Try again.");
            return;
          }

          setSubtitle('Agent Ekayan is thinking...');
          
          // LLM Stream
          const response = await fetch('/api/ekayan-voice', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              transcript: text,
              conversationHistory: historyRef.current,
              productName: typeof dossierData === 'object' ? dossierData?.name : undefined,
              productId: typeof dossierData === 'object' ? dossierData?.id || dossierData?.slug : undefined
            }),
          });

          if (!response.body) {
            setStatus('idle');
            return;
          }
          
          const reader = response.body.getReader();
          const decoder = new TextDecoder();
          let fullAiText = "";
          let sentenceBuffer = "";

          while (true) {
            const { value, done } = await reader.read();
            if (done) break;
            
            const chunkStr = decoder.decode(value);
            const lines = chunkStr.split('\n').filter(line => line.trim() !== "");
            for (const line of lines) {
              try {
                const parsed = JSON.parse(line);
                if (parsed.text) {
                  sentenceBuffer += parsed.text;
                  fullAiText += parsed.text;
                  
                  if (/[.?!]/.test(parsed.text)) {
                    const currentSentence = sentenceBuffer;
                    sentenceBuffer = ""; 
                    
                    activeTTSFetchesRef.current += 1;
                    fetch('/api/tts', { 
                      method: 'POST', 
                      headers: { 'Content-Type': 'application/json' },
                      body: JSON.stringify({ text: currentSentence }) 
                    }).then(async (res) => {
                       const audioBlob = await res.blob();
                       const audioUrl = URL.createObjectURL(audioBlob);
                       enqueueAudio(audioUrl);
                    }).catch(err => {
                      console.error("TTS Fetch Error:", err);
                    }).finally(() => {
                      activeTTSFetchesRef.current -= 1;
                      checkIdleState();
                    });
                  }
                }
              } catch (e) {
                // Ignore parse errors
              }
            }
          }

          historyRef.current.push({ role: "user", content: text });
          historyRef.current.push({ role: "assistant", content: fullAiText });

          if (sentenceBuffer.trim().length > 0) {
            activeTTSFetchesRef.current += 1;
            fetch('/api/tts', { 
              method: 'POST', 
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ text: sentenceBuffer }) 
            }).then(async (res) => {
               const audioBlob = await res.blob();
               const audioUrl = URL.createObjectURL(audioBlob);
               enqueueAudio(audioUrl);
            }).catch(err => {
              console.error("TTS Fallback Fetch Error:", err);
            }).finally(() => {
              activeTTSFetchesRef.current -= 1;
              checkIdleState();
            });
          }

          streamFinishedRef.current = true;
          checkIdleState();

        } catch (error) {
          console.error("Voice Pipeline Error:", error);
          setStatus('idle');
          setSubtitle("Connection error. Try again.");
        }
      };

      mediaRecorder.start();
      setStatus('recording');
      
      // Start checking silence ONLY AFTER recorder is actually running
      checkSilence();
    } catch (error) {
      console.error("Microphone access denied:", error);
      setStatus('idle');
      setSubtitle("Microphone access denied.");
    }
  };

  const handleOrbClick = () => {
    if (status === 'playing') {
      handleUserInterruption();
    } else if (status === 'recording') {
      stopRecording();
    } else if (status === 'idle') {
      startRecording();
    }
  };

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

        {/* --- INJECTED: TYPOGRAPHY --- */}
        <div className="relative z-10 text-center space-y-3 max-w-lg mx-auto mb-16">
          <h2 className="font-serif text-white tracking-widest text-3xl md:text-4xl uppercase drop-shadow-xl">Commence Neural Sourcing</h2>
          <p className="font-sans text-zinc-400 font-light text-base md:text-lg">Speak directly to Agent Ekayan. State the exact commodity, destination port, or compliance standard you wish to audit.</p>
        </div>
        {/* ---------------------------- */}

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
            {/* --- INJECTED: GOLDEN UNIVERSE ORB (Recording Rings) --- */}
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
            {/* ------------------------------------------------------- */}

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
          
          {/* --- INJECTED: MUTE CONTROL --- */}
          <button 
            onClick={() => {
              const nextMute = !isMuted;
              setIsMuted(nextMute);
              if (currentAudioRef.current) currentAudioRef.current.muted = nextMute;
            }}
            className={`flex items-center gap-2 px-6 py-3 rounded-full border transition-all shadow-xl ${
              isMuted ? 'bg-[#D4AF37]/20 border-[#D4AF37] text-[#D4AF37]' : 'bg-[#1a1a1a] border-white/10 hover:bg-[#222] text-zinc-300 hover:text-white'
            }`}
          >
            <Volume2 className={`w-4 h-4 ${isMuted ? 'text-[#D4AF37]' : 'text-zinc-400'}`} />
            <span className="text-sm font-medium">{isMuted ? 'Unmute Agent' : 'Mute Agent'}</span>
          </button>
          {/* ------------------------------ */}
        </div>
      </motion.div>
    </AnimatePresence>
  );
}

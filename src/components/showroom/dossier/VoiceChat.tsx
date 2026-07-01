'use client';
import { useState, useRef } from 'react';
import { Mic, Square, Loader2, Volume2 } from 'lucide-react';
import { motion } from 'framer-motion';

interface Props {
  dossierData: any;
  onTranscript?: (text: string) => void;
  onAIResponse?: (text: string) => void;
}

export default function VoiceChat({ dossierData, onTranscript, onAIResponse }: Props) {
  const [status, setStatus] = useState<'idle' | 'recording' | 'processing' | 'playing'>('idle');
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

  const checkIdleState = () => {
    if (streamFinishedRef.current && audioQueueRef.current.length === 0 && !isPlayingQueueRef.current && activeTTSFetchesRef.current === 0) {
      setStatus('idle');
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

  // Critical: Interruption Trigger
  const handleUserInterruption = () => {
    audioQueueRef.current = []; // Clear pending audio
    if (currentAudioRef.current && !currentAudioRef.current.paused) {
      currentAudioRef.current.pause();
      currentAudioRef.current.currentTime = 0;
      setStatus('idle');
      console.log("DEBUG: User interrupted AI speech. Audio stream cut short.");
    }
  };

  // Global UI Reset Button
  const forceReset = () => {
    audioQueueRef.current = [];
    activeTTSFetchesRef.current = 0;
    if (currentAudioRef.current) {
      currentAudioRef.current.pause();
      currentAudioRef.current.src = "";
    }
    stopRecording();
    historyRef.current = []; // Wipe memory for a fresh start
    setStatus('idle');
  };

  const startRecording = async () => {
    // Stop any playing audio the moment user initiates mic input
    handleUserInterruption();

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      
      // --- INJECTED: SILENCE DETECTION ---
      const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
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
      checkSilence();
      // -----------------------------------

      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;

      const chunks: Blob[] = [];
      mediaRecorder.ondataavailable = (e) => chunks.push(e.data);
      mediaRecorder.onstop = async () => {
        setStatus('processing');
        streamFinishedRef.current = false;
        activeTTSFetchesRef.current = 0;
        try {
          const blob = new Blob(chunks, { type: 'audio/webm' });
          
          // 1. Send to STT (Deepgram Proxy)
          const sttRes = await fetch('/api/stt', { method: 'POST', body: blob });
          const { text } = await sttRes.json();
          if (!text || text.trim() === "") {
            setStatus('idle');
            return;
          }
          if (onTranscript) onTranscript(text);

          // 2. Stream responses from V4.0 Edge route
          const response = await fetch('/api/ekayan-voice', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              transcript: text,
              conversationHistory: historyRef.current,
              dossierContext: typeof dossierData === 'object' ? JSON.stringify(dossierData) : dossierData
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

          // Read the chunks dynamically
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
                  
                  // ONLY send to ElevenLabs if the chunk ends in a natural pause (., ?, !)
                  if (/[.?!]/.test(parsed.text)) {
                    // Send sentenceBuffer to ElevenLabs here
                    const currentSentence = sentenceBuffer;
                    sentenceBuffer = ""; // Reset for the next sentence
                    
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
                // Ignore split chunk parse errors
              }
            }
          }

          if (onAIResponse) onAIResponse(fullAiText);

          // Update local conversational context
          historyRef.current.push({ role: "user", content: text });
          historyRef.current.push({ role: "assistant", content: fullAiText });

          // Fallback if there was leftover text that didn't end in punctuation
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
        }
      };

      mediaRecorder.start();
      setStatus('recording');
    } catch (error) {
      console.error("Microphone access denied or error:", error);
      setStatus('idle');
    }
  };

  const stopRecording = () => {
    mediaRecorderRef.current?.stop();
    mediaRecorderRef.current?.stream.getTracks().forEach(track => track.stop());
  };

  const handleButtonClick = () => {
    if (status === 'playing') {
      handleUserInterruption();
    } else if (status === 'recording') {
      stopRecording();
    } else if (status === 'idle') {
      startRecording();
    }
  };

  return (
    <div className="flex flex-col items-center justify-center py-8">
      {/* --- INJECTED: TYPOGRAPHY --- */}
      <div className="text-center space-y-2 max-w-md mx-auto mb-10">
        <h2 className="font-serif text-white tracking-widest text-xl uppercase">Commence Neural Sourcing</h2>
        <p className="font-sans text-zinc-400 font-light text-sm leading-relaxed">Speak directly to Agent Ekayan. State the exact commodity, destination port, or compliance standard you wish to audit.</p>
      </div>
      {/* ---------------------------- */}

      <div className="relative flex items-center justify-center">
        {/* --- INJECTED: GOLDEN UNIVERSE ORB --- */}
        {status === 'recording' && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <motion.div
              className="absolute w-10 h-10 rounded-full border border-[#D4AF37]"
              animate={{ scale: [1, 2.5], opacity: [0.8, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeOut" }}
            />
            <motion.div
              className="absolute w-10 h-10 rounded-full border border-[#D4AF37]"
              animate={{ scale: [1, 3.5], opacity: [0.5, 0] }}
              transition={{ duration: 2.5, repeat: Infinity, ease: "easeOut", delay: 0.5 }}
            />
          </div>
        )}
        {/* ------------------------------------- */}
        
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleButtonClick}
          disabled={status === 'processing'}
          className={`relative flex items-center justify-center w-10 h-10 rounded-full shadow-lg transition-colors ${
            status === 'idle' ? 'bg-[#D4CAA3] hover:bg-[#bdae76] text-black' :
            status === 'playing' ? 'bg-[#D4AF37] hover:bg-[#D4CAA3] text-black shadow-[0_0_20px_rgba(212,175,55,0.4)]' :
            status === 'recording' ? 'bg-[#D4AF37] text-black shadow-[0_0_20px_rgba(212,175,55,0.6)]' :
            'bg-zinc-800 text-[#D4CAA3] cursor-not-allowed'
          }`}
        >
          {status === 'recording' && (
            <motion.div
              className="absolute inset-0 rounded-full border-2 border-[#D4AF37]"
              animate={{ scale: [1, 1.2, 1], opacity: [1, 0, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            />
          )}
          
          {status === 'playing' && (
            <motion.div
              className="absolute inset-0 rounded-full border-2 border-[#D4AF37]"
              animate={{ scale: [1, 1.3, 1], opacity: [0.8, 0, 0.8] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          )}
          
          {status === 'idle' && <Mic className="w-5 h-5" />}
          {status === 'recording' && <Square className="w-4 h-4 fill-current" />}
          {status === 'processing' && <Loader2 className="w-5 h-5 animate-spin" />}
          {status === 'playing' && <Volume2 className="w-5 h-5" />}
        </motion.button>
      </div>

      <div className="flex items-center space-x-6 mt-8">
        {historyRef.current.length > 0 && (
          <button 
            onClick={forceReset}
            className="text-zinc-500 hover:text-white transition-colors text-[10px] uppercase font-mono tracking-widest"
          >
            End Call
          </button>
        )}
        
        {/* --- INJECTED: MUTE CONTROL --- */}
        <button 
          onClick={() => {
            const nextMute = !isMuted;
            setIsMuted(nextMute);
            if (currentAudioRef.current) currentAudioRef.current.muted = nextMute;
          }}
          className={`text-[10px] uppercase font-mono tracking-widest transition-colors ${isMuted ? 'text-[#D4AF37]' : 'text-zinc-500 hover:text-white'}`}
        >
          {isMuted ? 'Unmute Agent' : 'Mute Agent'}
        </button>
        {/* ------------------------------ */}
      </div>
    </div>
  );
}

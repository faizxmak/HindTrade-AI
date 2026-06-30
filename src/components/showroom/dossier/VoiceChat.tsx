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
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const currentAudioRef = useRef<HTMLAudioElement | null>(null);
  const historyRef = useRef<{ role: string; content: string }[]>([]);

  // Critical: Interruption Trigger
  const handleUserInterruption = () => {
    if (currentAudioRef.current && !currentAudioRef.current.paused) {
      currentAudioRef.current.pause();
      currentAudioRef.current.currentTime = 0;
      setStatus('idle');
      console.log("DEBUG: User interrupted AI speech. Audio stream cut short.");
    }
  };

  const startRecording = async () => {
    // Stop any playing audio the moment user initiates mic input
    handleUserInterruption();

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;

      const chunks: Blob[] = [];
      mediaRecorder.ondataavailable = (e) => chunks.push(e.data);
      mediaRecorder.onstop = async () => {
        setStatus('processing');
        try {
          const blob = new Blob(chunks, { type: 'audio/wav' });
          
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
              conversationHistory: historyRef.current
            }),
          });

          if (!response.body) {
            setStatus('idle');
            return;
          }
          
          const reader = response.body.getReader();
          const decoder = new TextDecoder();
          let fullAiText = "";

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
                  fullAiText += parsed.text;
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

          // 3. Send text to ElevenLabs TTS
          const ttsRes = await fetch('/api/tts', { 
            method: 'POST', 
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ text: fullAiText }) 
          });
          const audioBlob = await ttsRes.blob();
          const audio = new Audio(URL.createObjectURL(audioBlob));
          currentAudioRef.current = audio;

          audio.onplay = () => setStatus('playing');
          audio.onended = () => setStatus('idle');
          audio.play();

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
    <div className="flex items-center justify-center">
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={handleButtonClick}
        disabled={status === 'processing'}
        className={`relative flex items-center justify-center w-10 h-10 rounded-full shadow-lg transition-colors ${
          status === 'idle' ? 'bg-[#D4CAA3] hover:bg-[#bdae76] text-black' :
          status === 'playing' ? 'bg-[#D4AF37] hover:bg-[#D4CAA3] text-black shadow-[0_0_20px_rgba(212,175,55,0.4)]' :
          status === 'recording' ? 'bg-red-500 hover:bg-red-600 text-white shadow-[0_0_20px_rgba(239,68,68,0.5)]' :
          'bg-zinc-800 text-[#D4CAA3] cursor-not-allowed'
        }`}
      >
        {status === 'recording' && (
          <motion.div
            className="absolute inset-0 rounded-full border-2 border-red-500"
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
  );
}

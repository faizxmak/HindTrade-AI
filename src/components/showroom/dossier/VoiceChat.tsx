'use client';
import { useState, useRef } from 'react';
import { Mic, Square, Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';

interface Props {
  dossierData: any;
  onTranscript?: (text: string) => void;
  onAIResponse?: (text: string) => void;
}

export default function VoiceChat({ dossierData, onTranscript, onAIResponse }: Props) {
  const [status, setStatus] = useState<'idle' | 'recording' | 'processing'>('idle');
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);

  const startRecording = async () => {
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
          if (onTranscript) onTranscript(text);

          // 2. Send to Ekayan (Brain)
          const ekayanRes = await fetch('/api/ekayan', { 
            method: 'POST', 
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ 
              messages: [{ role: 'user', content: text }],
              dossierData,
              isVoice: true 
            }) 
          });
          const { content: response } = await ekayanRes.json();
          if (onAIResponse) onAIResponse(response);

          // 3. Send to TTS (ElevenLabs Proxy)
          const ttsRes = await fetch('/api/tts', { 
            method: 'POST', 
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ text: response }) 
          });
          const audioBlob = await ttsRes.blob();
          const audio = new Audio(URL.createObjectURL(audioBlob));
          audio.play();
        } catch (error) {
          console.error("Voice Pipeline Error:", error);
        } finally {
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
    // Streams should be stopped to release mic
    mediaRecorderRef.current?.stream.getTracks().forEach(track => track.stop());
  };

  return (
    <div className="flex items-center justify-center">
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={status === 'recording' ? stopRecording : startRecording}
        disabled={status === 'processing'}
        className={`relative flex items-center justify-center w-10 h-10 rounded-full shadow-lg transition-colors ${
          status === 'idle' ? 'bg-[#D4CAA3] hover:bg-[#bdae76] text-black' :
          status === 'recording' ? 'bg-red-500 hover:bg-red-600 text-white shadow-red-500/50 shadow-[0_0_20px_rgba(239,68,68,0.5)]' :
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
        
        {status === 'idle' && <Mic className="w-5 h-5" />}
        {status === 'recording' && <Square className="w-4 h-4 fill-current" />}
        {status === 'processing' && <Loader2 className="w-5 h-5 animate-spin" />}
      </motion.button>
    </div>
  );
}

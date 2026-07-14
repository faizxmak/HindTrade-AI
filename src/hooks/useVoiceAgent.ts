import { useState, useRef, useEffect } from 'react';

export type VoiceAgentStatus = 'idle' | 'recording' | 'processing' | 'playing';

interface UseVoiceAgentProps {
  dossierData: any;
  onClose: () => void;
}

export function useVoiceAgent({ dossierData, onClose }: UseVoiceAgentProps) {
  const [status, setStatus] = useState<VoiceAgentStatus>('idle');
  const [subtitle, setSubtitle] = useState('Tap the glowing orb to begin.');
  const [isMuted, setIsMuted] = useState(false);

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const currentAudioRef = useRef<HTMLAudioElement | null>(null);
  const historyRef = useRef<{ role: string; content: string }[]>([]);

  // Production-Grade Audio Queue System
  const audioQueueRef = useRef<string[]>([]);
  const isPlayingQueueRef = useRef(false);
  const activeTTSFetchesRef = useRef(0);
  const streamFinishedRef = useRef(false);

  // useEffect moved to the bottom to fix "accessed before initialized" linter errors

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
    
    audio.muted = isMuted;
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
      // Create AudioContext synchronously BEFORE the await so it binds to the user gesture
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

          if (!response.ok) {
            const errText = await response.text();
            console.error("Voice Pipeline Error:", errText);
            setStatus('idle');
            setSubtitle("Connection error. Try again.");
            return;
          }

          if (!response.body) {
            setStatus('idle');
            return;
          }
          
          const reader = response.body.getReader();
          const decoder = new TextDecoder();
          let fullAiText = "";
          let sentenceBuffer = "";
          let streamBuffer = ""; // Buffer for incomplete chunks

          while (true) {
            const { value, done } = await reader.read();
            if (done) break;
            
            streamBuffer += decoder.decode(value, { stream: true });
            const lines = streamBuffer.split('\n');
            streamBuffer = lines.pop() || "";
            
            for (const line of lines) {
              if (line.trim() === "") continue;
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
                       if (!res.ok) {
                         console.warn("TTS API Error: API returned non-200 status. Check ElevenLabs quota.");
                         return;
                       }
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
               if (!res.ok) {
                 console.warn("TTS Fallback API Error: API returned non-200 status. Check ElevenLabs quota.");
                 return;
               }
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

  const toggleMute = () => {
    const nextMute = !isMuted;
    setIsMuted(nextMute);
    if (currentAudioRef.current) {
      currentAudioRef.current.muted = nextMute;
    }
  };

  useEffect(() => {
    // 2 MINUTE HARD LIMIT
    const sessionTimer = setTimeout(() => {
      console.log("DEBUG: Maximum 2-minute session limit reached. Terminating call.");
      handleUserInterruption();
      stopRecording();
      onClose();
    }, 120000); // 120 seconds

    // Clean up completely when unmounted
    return () => {
      clearTimeout(sessionTimer);
      handleUserInterruption();
      stopRecording();
    };
  }, [onClose]);

  return {
    status,
    subtitle,
    isMuted,
    handleOrbClick,
    toggleMute
  };
}

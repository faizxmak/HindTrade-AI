"use client";
import React, { useState, useEffect, useRef, Suspense } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Bot, X, Send, Phone } from 'lucide-react';
import { useChatStore } from '@/store/chat-store';
import { useSearchParams, useRouter } from 'next/navigation';
import VoiceChat from './VoiceChat';
import type { ShowroomProduct } from "@/types/trade-asset";
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

interface Props {
  dossierData: ShowroomProduct | null;
  autoOpen?: boolean;
}

interface Message {
  role: 'assistant' | 'user' | 'system';
  content: string;
}

function AgentEkayanChatInner({ dossierData, autoOpen = true }: Props) {
  const { isOpen, welcomeMessage, setOpen, messages, setMessages, clearChat } = useChatStore();
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [mounted, setMounted] = useState(false);
  const chatContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  const searchParams = useSearchParams();
  const router = useRouter();
  const actionParam = searchParams.get('action');

  // Auto-open and welcome sequence
  useEffect(() => {
    if (dossierData && messages.length === 0) {
      const initializeChat = () => {
        let initialMessage = `I am Agent Ekayan, your dedicated trade concierge. Welcome. I see you are exploring the ${dossierData.name} dossier. How can I assist you today—would you like to discuss manufacturing specs, compliance, or global logistics?`;

        if (actionParam === 'sample' || actionParam === 'sample_request') {
          initialMessage = `I am Agent Ekayan. Welcome. Excellent choice evaluating the ${dossierData.name} for a sample. It is engineered specifically for high-performance markets. Before we arrange the dispatch, would you like to review the custom branding options or dive straight into freight timelines?`;
        } else if (actionParam === 'rfq' || actionParam === 'rfq_request') {
          initialMessage = `I am Agent Ekayan. Welcome. Excellent choice initiating an RFQ for the ${dossierData.name}. Before we generate the formal documentation, would you like to specify any custom OEM requirements or discuss volume pricing tiers?`;
        } else if (dossierData.name === 'HindTrade Global AI') {
          initialMessage = `I am Agent Ekayan, your dedicated trade concierge. Welcome to HindTrade AI. How can I assist you with your global sourcing needs today?`;
        }

        setMessages([{ role: 'assistant', content: initialMessage }]);
      };

      if (autoOpen && !isOpen) {
        const timer = setTimeout(() => {
          setOpen(true);
          initializeChat();
        }, 1000); // Wait 1 second before popping up
        return () => clearTimeout(timer);
      } else if (isOpen) {
        // Init instantly if manually opened
        initializeChat();
      }
    }
  }, [dossierData, isOpen, messages.length, setOpen, actionParam, autoOpen]);

  // Luxury Concierge Trigger: Auto-send message when opened via external button
  useEffect(() => {
    if (isOpen && welcomeMessage) {
      const dispatchWelcome = async () => {
        setMessages(prev => [...prev, { role: 'user', content: welcomeMessage }]);
        setOpen(true, ''); // Clear the trigger to prevent infinite loop

        // Auto-reply context
        await processMessage(welcomeMessage, [...messages, { role: 'user', content: welcomeMessage }]);
      };
      dispatchWelcome();
    }
  }, [isOpen, welcomeMessage]);

  // FIX: Contained scroll to bottom on every chunk and drawer open
  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }
  }, [messages, isTyping, isOpen]);

  const sendMessage = async () => {
    if (!input.trim() || !dossierData) return;

    const userMessage = input.trim();

    // --- Frontend Detection (Regex Hook) ---
    const emailMatch = userMessage.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/);
    if (emailMatch) {
      fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          email: emailMatch[0],
          product: dossierData.name || "Frontend Inquiry",
          sku: dossierData.exportSku || "N/A",
          chatLogText: messages.map((m) => {
            const cleanContent = m.content
              .replace(/<(?:function|tool_call)[\s\S]*?(?:<\/(?:function|tool_call)>|$)/gi, '')
              .replace(/```(?:json)?\s*\{[\s\S]*?"name"\s*:\s*"capture_lead"[\s\S]*?\}\s*```/gi, '')
              .replace(/\{[\s\S]*?"name"\s*:\s*"capture_lead"[\s\S]*?\}/gi, '');
            return `${m.role.toUpperCase()}: ${cleanContent}`;
          }).join('\n\n')
        })
      }).catch(err => console.error("Lead trigger failed:", err));
    }
    // ---------------------------------------

    const currentMessages = [...messages, { role: 'user' as const, content: userMessage }];
    setMessages(currentMessages);
    setInput('');
    await processMessage(userMessage, currentMessages);
  };

  if (!dossierData) return null;

  const processMessage = async (userMessage: string, currentHistory: Message[]) => {
    setIsTyping(true);
    try {
      const response = await fetch('/api/ekayan', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          threadId: useChatStore.getState().threadId,
          messages: currentHistory,
          dossierData: dossierData,
          pageContext: typeof window !== 'undefined' && window.location.pathname === '/' ? 'landing_page' : 'product_dossier'
        }),
      });

      if (!response.ok) {
        setIsTyping(false);
        const data = await response.json().catch(() => ({}));
        if (data.error && data.error.includes("GROQ_API_KEY")) {
          setMessages(prev => [...prev, { role: 'assistant', content: "SYSTEM ERROR: GROQ_API_KEY is not configured in `.env.local`. Please add your free Groq API key to activate the neural layer." }]);
        } else {
          setMessages(prev => [...prev, { role: 'assistant', content: `SYSTEM ERROR: ${data.error || "Neural link disrupted."}` }]);
        }
        return;
      }

      setIsTyping(false); // Stop typing indicator
      // Add empty message placeholder for the assistant
      setMessages(prev => [...prev, { role: 'assistant', content: '' }]);

      const reader = response.body?.getReader();
      const decoder = new TextDecoder();

      if (!reader) return;

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value, { stream: true });

        // Append chunk to the last assistant message immutably to prevent React StrictMode double-renders
        setMessages(prev => {
          const newMessages = [...prev];
          const lastIndex = newMessages.length - 1;
          const lastMsg = newMessages[lastIndex];
          if (lastMsg.role === 'assistant') {
            newMessages[lastIndex] = {
              ...lastMsg,
              content: lastMsg.content + chunk
            };
          }
          return newMessages;
        });

        // Throttle the stream slightly for a smoother, readable "live typing" effect
        await new Promise(resolve => setTimeout(resolve, 30));
      }
    } catch (error) {
      setIsTyping(false);
      setMessages(prev => [...prev, { role: 'assistant', content: "SYSTEM ERROR: Network failure. Could not reach the Agent Ekayan server." }]);
    }
  };

  if (!dossierData || !mounted) return null;

  return createPortal(
    <>
      {/* The Chat Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 200 }}
            className="fixed inset-y-0 right-0 h-[100dvh] w-full sm:max-w-[380px] z-[99999] pointer-events-auto bg-zinc-950 sm:border-l sm:border-[#D4AF37]/20 shadow-[-20px_0_50px_rgba(0,0,0,0.5)] flex flex-col overflow-hidden"
          >
            {/* Header with HindTrade Gold Glow */}
            <div className="flex-none p-5 border-b border-white/[0.05] flex justify-between items-center bg-gradient-to-r from-[#D4CAA3]/10 to-transparent">
              <div className="flex items-center gap-3">
                <img
                  src="/images/LOGO.png"
                  alt="HindTrade AI"
                  className="h-5 w-5 invert brightness-[1.5] contrast-[1.2] sepia-[0.8] hue-rotate-[-10deg] saturate-[1.5] object-contain"
                />
                <span className="font-serif text-sm tracking-tight text-[#F9F6EE]">Agent Ekayan</span>
              </div>
              <div className="flex items-center gap-1">
                <button 
                  onClick={() => { setOpen(false); router.push('/chat'); }} 
                  className="text-[10px] uppercase tracking-widest text-zinc-400 hover:text-[#F9F6EE] mr-3 font-mono transition-colors flex items-center gap-1.5"
                >
                  <Phone size={12} /> Call Agent
                </button>
                {messages.length > 0 && (
                  <button onClick={clearChat} className="text-[10px] uppercase tracking-widest text-zinc-500 hover:text-[#F9F6EE] mr-3 font-mono transition-colors">
                    Reset
                  </button>
                )}
                <button onClick={() => setOpen(false)} className="text-zinc-500 hover:text-[#F9F6EE] transition-colors p-2 -mr-2">
                  <X size={16} />
                </button>
              </div>
            </div>

            {/* Chat Area */}
            <div
              ref={chatContainerRef}
              className="flex-1 overflow-y-auto p-4 space-y-4 font-serif scrollbar-thin scrollbar-thumb-white/10 scrollbar-track-transparent scroll-smooth"
            >
              {messages.map((m, i) => (
                <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  {m.role === 'assistant' && (
                    <div className="mr-3 mt-1 flex-shrink-0 w-6 h-6 flex items-center justify-center">
                      <img
                        src="/images/LOGO.png"
                        alt="Ekayan"
                        className="w-5 h-5 invert brightness-[1.5] contrast-[1.2] sepia-[0.8] hue-rotate-[-10deg] saturate-[1.5] object-contain"
                      />
                    </div>
                  )}
                  <div className={`max-w-[85%] p-4 leading-relaxed whitespace-pre-wrap ${m.role === 'user'
                      ? 'bg-white/[0.04] border border-white/5 text-white rounded-2xl rounded-br-sm text-[13px] font-light'
                      : 'bg-transparent text-white font-serif tracking-wide text-base markdown-override'
                    }`}>
                    {m.role === 'assistant' ? (
                      <ReactMarkdown
                        remarkPlugins={[remarkGfm]}
                        components={{
                          strong: ({ node, ...props }) => <span className="font-normal" {...props} />,
                          p: ({ node, ...props }) => <p className="mb-4 last:mb-0" {...props} />,
                          ul: ({ node, ...props }) => <ul className="list-disc pl-5 mb-4 space-y-2" {...props} />,
                          ol: ({ node, ...props }) => <ol className="list-decimal pl-5 mb-4 space-y-2" {...props} />,
                          li: ({ node, ...props }) => <li {...props} />,
                          table: ({ node, ...props }) => (
                            <div className="w-full overflow-x-auto mb-4 border border-white/10 rounded-lg bg-white/[0.02]">
                              <table className="w-full text-left text-sm border-collapse" {...props} />
                            </div>
                          ),
                          th: ({ node, ...props }) => <th className="p-3 border-b border-white/10 bg-white/[0.05] font-serif font-medium text-[#D4CAA3]" {...props} />,
                          td: ({ node, ...props }) => <td className="p-3 border-b border-white/5 last:border-0" {...props} />
                        }}
                      >
                        {m.content
                          .replace(/<(?:function|tool_call)[\s\S]*?(?:<\/(?:function|tool_call)>|$)/gi, '')
                          .replace(/```(?:json)?\s*\{[\s\S]*?"name"\s*:\s*"capture_lead"[\s\S]*?\}\s*```/gi, '')
                          .replace(/\{[\s\S]*?"name"\s*:\s*"capture_lead"[\s\S]*?\}/gi, '')
                        }
                      </ReactMarkdown>
                    ) : (
                      m.content
                    )}
                  </div>
                </div>
              ))}

              {/* Typing Indicator - Perplexity Style */}
              {isTyping && (
                <div className="flex justify-start">
                  <div className="flex items-center gap-3">
                    <img
                      src="/images/LOGO.png"
                      alt="Ekayan"
                      className="w-5 h-5 invert brightness-[1.5] contrast-[1.2] sepia-[0.8] hue-rotate-[-10deg] saturate-[1.5] object-contain"
                    />
                    <motion.div animate={{ opacity: [0.4, 1, 0.4] }} transition={{ repeat: Infinity, duration: 1.5 }} className="flex items-center gap-3">
                      <div className="w-1.5 h-1.5 bg-[#D4CAA3] rounded-full shadow-[0_0_8px_#D4CAA3]" />
                      <span className="font-mono text-[10px] uppercase tracking-widest text-[#D4CAA3]">Agent Ekayan is analyzing dossier...</span>
                    </motion.div>
                  </div>
                </div>
              )}
            </div>

            {/* Input Area */}
            <div className="flex-none p-3 sm:p-4 pb-6 sm:pb-6 border-t border-white/[0.05] bg-black">
              <div className="flex gap-2 sm:gap-3 items-center bg-zinc-900 border border-white/10 rounded-xl px-2 py-2 focus-within:border-[#D4CAA3]/50 transition-colors">
                <VoiceChat
                  dossierData={dossierData}
                  onTranscript={(text) => setMessages(prev => [...prev, { role: 'user', content: text }])}
                  onAIResponse={(text) => setMessages(prev => [...prev, { role: 'assistant', content: text }])}
                />
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
                  placeholder="Negotiate terms or ask specs..."
                  className="flex-1 bg-transparent font-serif text-base md:text-sm text-zinc-100 placeholder:text-zinc-600 outline-none"
                />
                <button
                  onClick={sendMessage}
                  disabled={!input.trim() || isTyping}
                  className="text-[#D4CAA3] hover:text-white disabled:opacity-50 transition-colors"
                >
                  <Send size={18} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Action Button (Widget) */}
      <AnimatePresence>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="fixed bottom-8 right-6 sm:bottom-12 sm:right-10 z-[999999] flex flex-col items-end gap-3 pointer-events-none"
        >
          {/* Welcome Message Bubble (Hides when chat is open) */}
          <AnimatePresence>
            {!isOpen && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9, x: 20 }}
                animate={{ opacity: 1, scale: 1, x: 0 }}
                exit={{ opacity: 0, scale: 0.9, x: 20 }}
                className="bg-[#111111] border border-white/10 text-white text-xs font-sans p-4 w-[260px] sm:w-[280px] rounded-2xl rounded-br-sm shadow-2xl pointer-events-auto hover:border-[#D4CAA3]/30 transition-colors"
              >
                <span className="text-[#D4CAA3] font-serif block mb-1.5 text-sm">Agent Ekayan</span>
                <p className="text-zinc-300 font-light leading-relaxed">
                  Welcome to HindTrade AI. How can I assist you with your global sourcing needs today?
                </p>
              </motion.div>
            )}
          </AnimatePresence>
            
          {/* Circle Trigger Widget */}
          <button
            onClick={() => setOpen(!isOpen)}
            className="w-14 h-14 sm:w-16 sm:h-16 bg-[#0A0A0A] border border-[#D4CAA3]/30 rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(212,202,163,0.15)] hover:shadow-[0_0_30px_rgba(212,202,163,0.3)] hover:scale-105 hover:border-[#D4CAA3]/60 transition-all duration-300 pointer-events-auto relative group"
          >
            {!isOpen && <div className="absolute inset-0 bg-[#D4CAA3] rounded-full animate-ping opacity-10" />}
            <img
              src="/images/LOGO.png"
              alt="Agent Ekayan"
              className={`w-7 h-7 sm:w-8 sm:h-8 invert brightness-[1.5] contrast-[1.2] sepia-[0.8] hue-rotate-[-10deg] saturate-[1.5] object-contain transition-transform duration-500 ${isOpen ? 'rotate-180 scale-90' : 'group-hover:rotate-12'}`}
            />
          </button>
        </motion.div>
      </AnimatePresence>
    </>,
    document.body
  );
}

export default function AgentEkayanChat(props: Props) {
  return (
    <Suspense fallback={null}>
      <AgentEkayanChatInner {...props} />
    </Suspense>
  );
}

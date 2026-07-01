'use client';

import React, { useState, useRef, useEffect } from 'react';
import { Bot, Send, Menu, MessageSquare, Paperclip, Upload, PhoneCall } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import VoiceChat from '@/components/showroom/dossier/VoiceChat';
import LiveCallUI from '@/components/showroom/dossier/LiveCallUI';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase';

interface Message {
  role: 'assistant' | 'user' | 'system';
  content: string;
}

const SUGGESTED_PROMPTS = [
  {
    title: "Call Agent Ekayan",
    subtitle: "Initiate a live voice link with Agent Ekayan. Speak naturally to negotiate terms, ask compliance questions, or request sourcing."
  },
  {
    title: "Request Sourcing",
    subtitle: "Tell me what product you need sourced. I will analyze the market and connect you with top-tier Indian exporters."
  },
  {
    title: "Custom Manufacturing",
    subtitle: "Looking for OEM/ODM services? Share your requirements and I will connect you with highly capable custom manufacturing nodes."
  }
];

export default function ChatOS() {
  const router = useRouter();
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [isLiveCallActive, setIsLiveCallActive] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const chatContainerRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSuggestedPrompt = (prompt: string) => {
    if (prompt === "Call Agent Ekayan") {
      setIsLiveCallActive(true);
    } else {
      setInput(prompt);
      handleSend(prompt);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };
  
  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };
  
  const handleDrop = async (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) {
      await handleFileUpload(file);
    }
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      await handleFileUpload(file);
    }
  };

  const handleFileUpload = async (file: File) => {
    setIsUploading(true);
    
    // Add temporary message
    const tempHistory = [...messages, { role: 'user' as const, content: `[Attached File: ${file.name}]` }];
    setMessages(tempHistory);

    try {
      const fileName = `${Date.now()}_${file.name.replace(/[^a-zA-Z0-9.]/g, '_')}`;
      const { data, error } = await supabase.storage
        .from('sourcing_docs')
        .upload(fileName, file, { cacheControl: '3600', upsert: false });

      if (error) throw error;

      const { data: publicUrlData } = supabase.storage
        .from('sourcing_docs')
        .getPublicUrl(fileName);
        
      const fileUrl = publicUrlData.publicUrl;

      const response = await fetch('/api/parse-document', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ fileUrl, fileName, mimeType: file.type })
      });

      if (!response.ok) throw new Error("Failed to parse document");
      
      const parsedData = await response.json();
      
      setMessages(prev => [...prev, { 
        role: 'assistant', 
        content: `I have analyzed your document and extracted the following sourcing parameters:\n\n**Product:** ${parsedData.product}\n**Volume:** ${parsedData.volume}\n**Target Price:** ${parsedData.target_price}\n**Compliance Needs:** ${parsedData.compliance_needs}\n\nI have securely logged this requirement. Our trade directors will review this exact specification. How would you like to proceed?` 
      }]);

    } catch (err) {
      console.error(err);
      setMessages(prev => [...prev, { role: 'assistant', content: 'SYSTEM ERROR: Failed to process the document. Please try again or contact support.' }]);
    } finally {
      setIsUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handleSend = async (overrideMsg?: string) => {
    const text = overrideMsg || input.trim();
    if (!text) return;

    const currentHistory = [...messages, { role: 'user' as const, content: text }];
    setMessages(currentHistory);
    if (!overrideMsg) setInput('');
    
    await processMessage(text, currentHistory);
  };

  const processMessage = async (userMessage: string, currentHistory: Message[]) => {
    setIsTyping(true);
    try {
      const response = await fetch('/api/ekayan', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          messages: currentHistory,
          // Using a generic dossier for the global chat OS
          dossierData: { name: "Global Trade Inquiry", context: "Full Screen Chat OS" },
          pageContext: 'chat_app'
        }),
      });

      if (!response.ok) {
        setIsTyping(false);
        const data = await response.json().catch(() => ({}));
        setMessages(prev => [...prev, { role: 'assistant', content: `SYSTEM ERROR: ${data.error || "Neural link disrupted."}` }]);
        return;
      }

      setIsTyping(false);
      setMessages(prev => [...prev, { role: 'assistant', content: '' }]);

      const reader = response.body?.getReader();
      const decoder = new TextDecoder();
      if (!reader) return;

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        
        const chunk = decoder.decode(value, { stream: true });
        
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
      setMessages(prev => [...prev, { role: 'assistant', content: 'Connection failed. Please try again.' }]);
    }
  };

  return (
    <div 
      className="flex h-[100dvh] w-full bg-[#050505] text-[#F9F6EE] font-sans antialiased overflow-hidden overscroll-none relative"
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      {isDragging && (
        <div className="absolute inset-0 z-50 bg-[#050505]/90 backdrop-blur-sm flex items-center justify-center">
          <div className="w-[80%] max-w-2xl h-[60%] border-2 border-dashed border-[#D4CAA3] rounded-3xl flex flex-col items-center justify-center animate-pulse bg-white/[0.02]">
            <Upload className="w-16 h-16 text-[#D4CAA3] mb-6" />
            <h2 className="text-2xl md:text-3xl font-serif text-white">Drop Spec Sheet or Quote to Analyze</h2>
          </div>
        </div>
      )}

      {isLiveCallActive && (
        <LiveCallUI 
          dossierData={{ context: "Full Screen Chat OS" }}
          onClose={() => setIsLiveCallActive(false)} 
        />
      )}
      
      {/* SIDEBAR BACKDROP (Mobile) */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 z-40 bg-black/50 md:hidden" 
          onClick={() => setIsSidebarOpen(false)} 
        />
      )}

      {/* SIDEBAR (Left) */}
      <aside className={`fixed inset-y-0 left-0 z-50 w-3/4 max-w-sm bg-black/95 backdrop-blur-xl border-r border-zinc-800 transform transition-transform duration-300 ease-in-out md:relative md:transform-none md:flex flex-col md:w-[260px] md:bg-[#0a0a0a] md:border-white/5 p-4 flex-shrink-0 ${isSidebarOpen ? 'translate-x-0 flex' : '-translate-x-full hidden md:flex'}`}>
        <div 
          onClick={() => router.push('/')}
          className="flex items-center gap-3 px-2 py-3 mb-6 cursor-pointer hover:opacity-80 transition-opacity"
        >
          <img
            src="/images/LOGO.png"
            alt="HindTrade Logo"
            className="w-5 h-5 invert brightness-[1.5] contrast-[1.2] sepia-[0.8] hue-rotate-[-10deg] saturate-[1.5] object-contain"
          />
          <span className="font-serif tracking-widest text-sm uppercase text-[#D4CAA3]">HindTrade AI</span>
        </div>
        
        <div className="text-[10px] tracking-widest text-zinc-500 uppercase font-semibold mb-3 px-2">
          Recent Trade Inquiries
        </div>
        
        <div className="space-y-1 overflow-y-auto mb-6 flex-1">
          {["German Soccer Ball Export", "Dubai Textiles", "US FDA Hand Tools"].map((item, idx) => (
            <div key={idx} className="flex items-center gap-3 px-2 py-2.5 rounded-lg hover:bg-white/5 cursor-pointer transition-colors group">
              <MessageSquare className="w-4 h-4 text-zinc-600 group-hover:text-zinc-400" />
              <span className="text-sm font-light text-zinc-400 group-hover:text-zinc-200 truncate">{item}</span>
            </div>
          ))}
        </div>

        <div className="mt-auto pt-4 border-t border-white/5">
          <button 
            onClick={() => setIsLiveCallActive(true)}
            className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-[#D4CAA3]/10 hover:bg-[#D4CAA3]/20 border border-[#D4CAA3]/20 text-[#D4CAA3] transition-all group shadow-lg"
          >
            <PhoneCall className="w-4 h-4" />
            <span className="text-sm font-medium">Live Voice Call</span>
          </button>
        </div>
      </aside>

      {/* MAIN STAGE (Center) */}
      <main className="flex-1 flex flex-col relative h-full bg-[#050505]">
        {/* Header (Mobile only) */}
        <header className="md:hidden flex items-center justify-between p-4 border-b border-white/5 bg-[#0a0a0a] relative z-20">
          <button onClick={() => setIsSidebarOpen(true)}>
            <Menu className="w-5 h-5 text-zinc-400" />
          </button>
          <span className="font-serif tracking-widest text-sm uppercase text-[#D4CAA3]" onClick={() => router.push('/')}>Agent Ekayan</span>
          <div className="w-5" />
        </header>

        {/* Chat Area */}
        <div 
          ref={chatContainerRef}
          className="flex-1 overflow-y-auto scroll-smooth pb-36 px-4 md:px-8 scrollbar-hide"
        >
          {messages.length === 0 ? (
            // EMPTY STATE
            <div className="h-full flex flex-col items-center justify-center max-w-2xl mx-auto text-center mt-12 md:mt-20">
              <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(255,255,255,0.05)]">
                <img
                  src="/images/LOGO.png"
                  alt="Agent Ekayan"
                  className="w-8 h-8 invert brightness-[1.5] contrast-[1.2] sepia-[0.8] hue-rotate-[-10deg] saturate-[1.5] object-contain opacity-90"
                />
              </div>
              <h1 className="hidden md:block text-3xl md:text-4xl font-serif mb-4 drop-shadow-lg text-white">Hello, welcome to HindTrade AI.</h1>
              <h1 className="md:hidden text-lg font-serif tracking-widest text-white uppercase drop-shadow-lg mb-4">Agent Ekayan</h1>
              <p className="hidden md:block text-zinc-400 mb-12 font-light text-sm md:text-base max-w-lg">
                I'm Ekayan, your intelligence agent for global trade. I analyze compliance, estimate door-to-door freight, and connect you securely with verified Indian manufacturers.
              </p>
              
              <div className="flex overflow-x-auto snap-x snap-mandatory hide-scrollbar gap-4 pb-4 md:grid md:grid-cols-3 w-full mt-4">
                {SUGGESTED_PROMPTS.map((prompt, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSuggestedPrompt(prompt.title)}
                    className="flex-shrink-0 w-[85vw] md:w-full text-left p-4 md:p-5 rounded-2xl border border-white/10 bg-white/[0.02] hover:bg-white/[0.06] hover:border-white/20 transition-all duration-300 group flex flex-col justify-between snap-center"
                  >
                    <h3 className="text-white font-serif mb-2 text-sm md:text-base">{prompt.title}</h3>
                    <p className="text-xs md:text-[13px] text-zinc-400 group-hover:text-zinc-300 font-light leading-relaxed">{prompt.subtitle}</p>
                  </button>
                ))}
              </div>
            </div>
          ) : (
            // MESSAGES
            <div className="max-w-3xl mx-auto py-8 space-y-8">
              {messages.map((msg, idx) => (
                <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  {msg.role === 'assistant' && (
                    <div className="w-8 h-8 rounded-lg bg-[#D4CAA3]/10 border border-[#D4CAA3]/20 flex items-center justify-center mr-4 flex-shrink-0 mt-1">
                      <img
                        src="/images/LOGO.png"
                        alt="Ekayan"
                        className="w-4 h-4 invert brightness-[1.5] contrast-[1.2] sepia-[0.8] hue-rotate-[-10deg] saturate-[1.5] object-contain"
                      />
                    </div>
                  )}
                  <div className={`max-w-[85%] ${
                    msg.role === 'user' 
                      ? 'bg-white/10 rounded-2xl rounded-tr-sm px-5 py-3.5 text-sm md:text-[15px] text-white font-light' 
                      : 'text-[17px] md:text-lg text-white leading-relaxed font-serif markdown-body'
                  }`}>
                    {msg.role === 'user' ? (
                      msg.content
                    ) : (
                      <ReactMarkdown 
                        remarkPlugins={[remarkGfm]}
                        components={{
                          strong: ({node, ...props}) => <span className="font-normal" {...props} />,
                          p: ({node, ...props}) => <p className="mb-4 last:mb-0" {...props} />,
                          ul: ({node, ...props}) => <ul className="list-disc pl-5 mb-4 space-y-2" {...props} />,
                          ol: ({node, ...props}) => <ol className="list-decimal pl-5 mb-4 space-y-2" {...props} />,
                          li: ({node, ...props}) => <li {...props} />,
                          table: ({node, ...props}) => (
                            <div className="w-full overflow-x-auto mb-4 border border-white/10 rounded-lg bg-white/[0.02]">
                              <table className="w-full text-left text-sm border-collapse" {...props} />
                            </div>
                          ),
                          th: ({node, ...props}) => <th className="p-3 border-b border-white/10 bg-white/[0.05] font-serif font-medium text-[#D4CAA3]" {...props} />,
                          td: ({node, ...props}) => <td className="p-3 border-b border-white/5 last:border-0" {...props} />
                        }}
                      >
                        {msg.content}
                      </ReactMarkdown>
                    )}
                  </div>
                </div>
              ))}
              {isTyping && (
                <div className="flex justify-start">
                  <div className="w-8 h-8 rounded-lg bg-[#D4CAA3]/10 border border-[#D4CAA3]/20 flex items-center justify-center mr-4 flex-shrink-0">
                    <img
                      src="/images/LOGO.png"
                      alt="Ekayan Typing"
                      className="w-4 h-4 invert brightness-[1.5] contrast-[1.2] sepia-[0.8] hue-rotate-[-10deg] saturate-[1.5] object-contain"
                    />
                  </div>
                  <div className="flex items-center gap-1.5 h-8">
                    <span className="w-1.5 h-1.5 bg-zinc-500 rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                    <span className="w-1.5 h-1.5 bg-zinc-500 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                    <span className="w-1.5 h-1.5 bg-zinc-500 rounded-full animate-bounce"></span>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* INPUT AREA (Bottom Anchor) */}
        <div className="absolute bottom-0 left-0 w-full bg-black/90 backdrop-blur-md pb-[max(env(safe-area-inset-bottom),1rem)] pt-3 px-4 md:px-8 z-30 border-t border-zinc-800">
          <div className="max-w-4xl mx-auto relative group w-full">
            <div className="absolute inset-0 bg-white/5 rounded-2xl blur-xl opacity-0 group-focus-within:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
            
            <div className="relative flex items-end gap-3 bg-[#111111] border border-white/10 rounded-2xl p-2 shadow-[inset_0_2px_20px_rgba(0,0,0,0.5)] focus-within:border-white/30 transition-colors">
              
              <input type="file" ref={fileInputRef} onChange={handleFileChange} className="hidden" accept=".pdf,image/*" />
              
              <div className="flex items-center gap-2 mb-1.5 ml-1 flex-shrink-0">
                <button 
                  onClick={() => fileInputRef.current?.click()}
                  className="flex items-center justify-center w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 text-zinc-400 hover:text-white transition-colors"
                  title="Upload Spec Sheet or Quote"
                >
                  <Paperclip className="w-5 h-5" />
                </button>

                <VoiceChat dossierData={{ context: "Full Screen Chat OS" }} />
              </div>

              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleSend();
                  }
                }}
                placeholder={isUploading ? "Analyzing document..." : "Message Agent Ekayan..."}
                disabled={isUploading}
                className="flex-1 max-h-32 min-h-[60px] bg-transparent resize-none outline-none text-white text-[15px] py-4 placeholder:text-zinc-600 font-light"
                rows={1}
              />

              <button
                onClick={() => handleSend()}
                disabled={!input.trim() || isTyping}
                className="flex items-center justify-center flex-shrink-0 w-10 h-10 bg-white text-black rounded-xl hover:bg-zinc-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed mb-1.5 mr-1"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
            
            <div className="text-center mt-2">
              <span className="text-[10px] text-zinc-600 font-sans">
                Agent Ekayan can make mistakes. Consider verifying critical compliance info.
              </span>
            </div>
          </div>
        </div>

      </main>
    </div>
  );
}

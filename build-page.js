const fs = require('fs');
const path = require('path');

const pageCode = `'use client';

import React, { useState, useRef, useEffect } from 'react';
import { Menu, Upload, PhoneCall } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import LiveCallUI from '@/components/showroom/dossier/LiveCallUI';
import ChatSidebar from '@/components/showroom/dossier/ChatSidebar';
import ChatInput from '@/components/showroom/dossier/ChatInput';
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
    const tempHistory = [...messages, { role: 'user' as const, content: \`[Attached File: \${file.name}]\` }];
    setMessages(tempHistory);

    try {
      const fileName = \`\${Date.now()}_\${file.name.replace(/[^a-zA-Z0-9.]/g, '_')}\`;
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
        content: \`I have analyzed your document and extracted the following sourcing parameters:\\n\\n**Product:** \${parsedData.product}\\n**Volume:** \${parsedData.volume}\\n**Target Price:** \${parsedData.target_price}\\n**Compliance Needs:** \${parsedData.compliance_needs}\\n\\nI have securely logged this requirement. Our trade directors will review this exact specification. How would you like to proceed?\` 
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
          dossierData: { name: "Global Trade Inquiry", context: "Full Screen Chat OS" },
          pageContext: 'chat_app'
        }),
      });

      if (!response.ok) {
        setIsTyping(false);
        const data = await response.json().catch(() => ({}));
        setMessages(prev => [...prev, { role: 'assistant', content: \`SYSTEM ERROR: \${data.error || "Neural link disrupted."}\` }]);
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
        
        await new Promise(resolve => setTimeout(resolve, 30));
      }
    } catch (error) {
      setIsTyping(false);
      setMessages(prev => [...prev, { role: 'assistant', content: 'Connection failed. Please try again.' }]);
    }
  };

  return (
    <div 
      className="flex h-[100dvh] w-full overflow-hidden bg-black text-white font-sans antialiased relative"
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
      
      {/* SIDEBAR (Desktop hidden on mobile, orchestrated via component) */}
      <ChatSidebar 
        isOpen={isSidebarOpen} 
        onClose={() => setIsSidebarOpen(false)}
        onLiveCallClick={() => setIsLiveCallActive(true)}
      />

      {/* MAIN STAGE (Center) */}
      <main className="flex-1 flex flex-col relative min-w-0 h-full bg-[#050505]">
        {/* Header (Mobile only) */}
        <header className="md:hidden flex items-center justify-between p-3 border-b border-zinc-800 bg-[#0a0a0a] relative z-20">
          <button onClick={() => setIsSidebarOpen(true)}>
            <Menu className="w-6 h-6 text-zinc-400" />
          </button>
          <span className="font-serif tracking-widest text-sm uppercase text-[#D4CAA3]" onClick={() => router.push('/')}>Agent Ekayan</span>
          <div className="w-6" />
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
              
              {/* ACTION CARDS (Desktop Boxes vs Mobile Pills) */}
              <div className="w-full mt-4 flex overflow-x-auto hide-scrollbar snap-x gap-2 md:gap-4 px-2 md:px-0 pb-4 md:grid md:grid-cols-3">
                {SUGGESTED_PROMPTS.map((prompt, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSuggestedPrompt(prompt.title)}
                    className="flex-shrink-0 snap-center md:snap-align-none
                      flex items-center md:flex-col md:items-start md:justify-between
                      px-5 py-3 md:p-5 
                      rounded-full md:rounded-2xl 
                      border border-white/10 bg-white/[0.02] 
                      hover:bg-white/[0.06] hover:border-white/20 
                      transition-all duration-300 group whitespace-nowrap md:whitespace-normal"
                  >
                    <div className="flex items-center gap-2">
                      {idx === 0 && <PhoneCall className="w-4 h-4 text-[#D4CAA3] md:hidden" />}
                      <h3 className="text-white font-serif md:mb-2 text-sm md:text-base">{prompt.title}</h3>
                    </div>
                    {/* Subtitle strictly hidden on mobile to achieve the Pill Button effect */}
                    <p className="hidden md:block text-[13px] text-zinc-400 group-hover:text-zinc-300 font-light leading-relaxed text-left">
                      {prompt.subtitle}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          ) : (
            // MESSAGES
            <div className="max-w-3xl mx-auto py-8 space-y-8">
              {messages.map((msg, idx) => (
                <div key={idx} className={\`flex \${msg.role === 'user' ? 'justify-end' : 'justify-start'}\`}>
                  {msg.role === 'assistant' && (
                    <div className="w-8 h-8 rounded-lg bg-[#D4CAA3]/10 border border-[#D4CAA3]/20 flex items-center justify-center mr-4 flex-shrink-0 mt-1">
                      <img
                        src="/images/LOGO.png"
                        alt="Ekayan"
                        className="w-4 h-4 invert brightness-[1.5] contrast-[1.2] sepia-[0.8] hue-rotate-[-10deg] saturate-[1.5] object-contain"
                      />
                    </div>
                  )}
                  <div className={\`max-w-[85%] \${
                    msg.role === 'user' 
                      ? 'bg-white/10 rounded-2xl rounded-tr-sm px-5 py-3.5 text-sm md:text-[15px] text-white font-light' 
                      : 'text-[17px] md:text-lg text-white leading-relaxed font-serif markdown-body'
                  }\`}>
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

        {/* INPUT AREA (Extracted Component) */}
        <ChatInput 
          input={input}
          setInput={setInput}
          onSend={handleSend}
          isUploading={isUploading}
          isTyping={isTyping}
          fileInputRef={fileInputRef}
          onFileChange={handleFileChange}
        />

      </main>
    </div>
  );
}
`;

fs.writeFileSync(path.join(process.cwd(), 'src/app/chat/page.tsx'), pageCode);
console.log('page.tsx refactored successfully.');

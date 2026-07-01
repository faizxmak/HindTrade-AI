const fs = require('fs');
const path = require('path');

const sidebarCode = `import React from 'react';
import { MessageSquare, PhoneCall } from 'lucide-react';
import { useRouter } from 'next/navigation';

interface ChatSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  onLiveCallClick: () => void;
}

export default function ChatSidebar({ isOpen, onClose, onLiveCallClick }: ChatSidebarProps) {
  const router = useRouter();

  return (
    <>
      {/* SIDEBAR BACKDROP (Mobile) */}
      {isOpen && (
        <div 
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm md:hidden" 
          onClick={onClose} 
        />
      )}

      {/* SIDEBAR */}
      <aside 
        className={\`\${isOpen ? 'translate-x-0' : '-translate-x-full'} 
          fixed inset-y-0 left-0 z-50 w-[80vw] max-w-sm 
          md:relative md:transform-none md:flex flex-col md:w-64 lg:w-72 md:flex-shrink-0 
          bg-[#0a0a0a] border-r border-zinc-800 p-4 transition-transform duration-300 ease-in-out\`}
      >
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

        <div className="mt-auto pt-4 border-t border-zinc-800">
          <button 
            onClick={onLiveCallClick}
            className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-[#D4CAA3]/10 hover:bg-[#D4CAA3]/20 border border-[#D4CAA3]/20 text-[#D4CAA3] transition-all group shadow-lg"
          >
            <PhoneCall className="w-4 h-4" />
            <span className="text-sm font-medium">Live Voice Call</span>
          </button>
        </div>
      </aside>
    </>
  );
}
`;

const inputCode = `import React from 'react';
import { Send, Paperclip } from 'lucide-react';
import VoiceChat from '@/components/showroom/dossier/VoiceChat';

interface ChatInputProps {
  input: string;
  setInput: (val: string) => void;
  onSend: () => void;
  isUploading: boolean;
  isTyping: boolean;
  fileInputRef: React.RefObject<HTMLInputElement>;
  onFileChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export default function ChatInput({
  input, setInput, onSend, isUploading, isTyping, fileInputRef, onFileChange
}: ChatInputProps) {
  return (
    <div className="absolute bottom-0 left-0 w-full bg-black/90 backdrop-blur-md pb-[max(env(safe-area-inset-bottom),1rem)] pt-3 px-4 md:px-8 z-30 border-t border-zinc-800">
      <div className="max-w-4xl mx-auto relative group w-full">
        <div className="absolute inset-0 bg-white/5 rounded-2xl blur-xl opacity-0 group-focus-within:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
        
        <div className="relative flex items-end gap-3 bg-[#111111] border border-white/10 rounded-2xl p-2 shadow-[inset_0_2px_20px_rgba(0,0,0,0.5)] focus-within:border-white/30 transition-colors">
          
          <input type="file" ref={fileInputRef} onChange={onFileChange} className="hidden" accept=".pdf,image/*" />
          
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
                onSend();
              }
            }}
            placeholder={isUploading ? "Analyzing document..." : "Message Agent Ekayan..."}
            disabled={isUploading}
            className="flex-1 max-h-32 min-h-[60px] bg-transparent resize-none outline-none text-white text-[15px] py-4 placeholder:text-zinc-600 font-light"
            rows={1}
          />

          <button
            onClick={() => onSend()}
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
  );
}
`;

fs.writeFileSync(path.join(process.cwd(), 'src/components/showroom/dossier/ChatSidebar.tsx'), sidebarCode);
fs.writeFileSync(path.join(process.cwd(), 'src/components/showroom/dossier/ChatInput.tsx'), inputCode);
console.log('Components created successfully.');

import React from 'react';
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
        className={`${isOpen ? 'translate-x-0' : '-translate-x-full'} 
          fixed inset-y-0 left-0 z-50 w-[80vw] max-w-sm 
          md:relative md:transform-none md:flex flex-col md:w-64 lg:w-72 md:flex-shrink-0 
          bg-[#0a0a0a] border-r border-zinc-800 p-4 transition-transform duration-300 ease-in-out`}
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

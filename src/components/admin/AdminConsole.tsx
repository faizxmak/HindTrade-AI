'use client';

import React, { useEffect, useState, useRef } from 'react';
import { supabase, isConfigured } from '@/lib/supabase';
import { fetchVerificationQueue, processVerificationTicket } from '@/lib/services/admin.service';
import { ShieldCheck, XCircle, FileText, CheckCircle2, Clock } from 'lucide-react';
import { Verification } from '@/types/supabase';

// Extended type for queue to include joined firm data
type QueueItem = Verification & {
  firms?: { name: string; slug: string };
};

export function AdminConsole() {
  const [queue, setQueue] = useState<QueueItem[]>([]);
  const [ledger, setLedger] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const ledgerEndRef = useRef<HTMLDivElement>(null);

  const addLog = (msg: string) => {
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    setLedger((prev) => [...prev, `[${time}] ${msg}`]);
  };

  useEffect(() => {
    // Scroll ledger to bottom on new entry
    ledgerEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [ledger]);

  const loadQueue = async () => {
    setIsLoading(true);
    const data = await fetchVerificationQueue();
    setQueue(data as QueueItem[]);
    setIsLoading(false);
  };

  useEffect(() => {
    loadQueue();
    addLog('System initialized. Awaiting verification tickets...');

    if (isConfigured) {
      // Strict realtime listener: chain .on before .subscribe
      const channel = supabase.channel('admin_verifications_queue');
      channel.on(
        'postgres_changes',
        { event: 'INSERT', schema: 'public', table: 'verifications' },
        (payload) => {
          addLog(`New ticket incoming: ${payload.new.document_type}`);
          loadQueue(); // Refresh the queue
        }
      ).subscribe();

      return () => {
        supabase.removeChannel(channel);
      };
    }
  }, []);

  const handleDecision = async (ticket: QueueItem, decision: 'APPROVED' | 'REJECTED') => {
    const firmName = ticket.firms?.name || 'Unknown Firm';
    addLog(`Processing ${ticket.document_type} for ${firmName}...`);

    // Optimistic UI removal
    setQueue((prev) => prev.filter((q) => q.id !== ticket.id));

    const success = await processVerificationTicket(
      ticket.id,
      ticket.firm_id,
      decision,
      ticket.document_type
    );

    if (success) {
      addLog(`${decision === 'APPROVED' ? 'Approved' : 'Rejected'} ${ticket.document_type} for ${firmName}`);
    } else {
      addLog(`Failed to process ticket ${ticket.id}. Reverting.`);
      loadQueue(); // Revert on failure
    }
  };

  return (
    <div className="min-h-screen bg-[#060608] text-white p-8 font-sans selection:bg-amber-500/30">
      <div className="max-w-7xl mx-auto h-[calc(100vh-4rem)] flex flex-col">
        {/* Header */}
        <header className="flex items-center justify-between mb-8 pb-6 border-b border-white/10 shrink-0">
          <div>
            <h1 className="text-2xl font-serif text-white tracking-wide">Root Operations</h1>
            <p className="font-mono text-[10px] tracking-[0.2em] text-zinc-500 uppercase mt-2">
              Identity & Compliance Verification Console
            </p>
          </div>
          <div className="flex items-center gap-3 bg-white/5 px-4 py-2 rounded-full border border-white/10">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
            <span className="font-mono text-[9px] tracking-widest text-emerald-400">SECURE LINK</span>
          </div>
        </header>

        {/* Split Pane Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_350px] gap-8 flex-1 min-h-0">
          
          {/* Left Pane: Queue */}
          <div className="flex flex-col bg-[#0A0A0C] border border-white/5 rounded-xl overflow-hidden shadow-2xl">
            <div className="px-6 py-4 border-b border-white/5 bg-white/[0.02]">
              <h2 className="text-xs font-sans tracking-widest text-zinc-400 uppercase font-semibold flex items-center gap-2">
                <Clock className="w-3.5 h-3.5" />
                Pending Verification Queue
              </h2>
            </div>
            
            <div className="flex-1 overflow-y-auto p-6 custom-scrollbar">
              {isLoading ? (
                <div className="text-center py-12 text-zinc-600 font-mono text-xs animate-pulse">Loading queue...</div>
              ) : queue.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-zinc-600 space-y-4">
                  <CheckCircle2 className="w-12 h-12 text-white/10" />
                  <p className="font-mono text-xs tracking-wide">Queue is empty</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {queue.map((ticket) => (
                    <div key={ticket.id} className="group flex items-center justify-between p-4 bg-white/[0.02] border border-white/5 rounded-lg hover:border-white/10 hover:bg-white/[0.04] transition-all">
                      <div className="flex items-start gap-4">
                        <div className="w-10 h-10 rounded-full bg-[#D4CAA3]/10 border border-[#D4CAA3]/20 flex items-center justify-center shrink-0">
                          <FileText className="w-4 h-4 text-[#D4CAA3]" />
                        </div>
                        <div>
                          <h3 className="font-sans text-sm text-zinc-200 font-medium">
                            {ticket.firms?.name || 'Unknown Firm'}
                          </h3>
                          <div className="flex items-center gap-3 mt-1.5">
                            <span className="font-mono text-[9px] tracking-widest text-zinc-500 uppercase">
                              {ticket.document_type}
                            </span>
                            {ticket.document_url && (
                              <a href={ticket.document_url} target="_blank" rel="noopener noreferrer" className="font-mono text-[9px] text-[#22D3EE] hover:underline">
                                [VIEW DOCUMENT]
                              </a>
                            )}
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-2 opacity-100 lg:opacity-0 lg:group-hover:opacity-100 transition-opacity">
                        <button
                          onClick={() => handleDecision(ticket, 'REJECTED')}
                          className="flex items-center gap-1.5 px-3 py-1.5 bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20 rounded-md transition-colors"
                        >
                          <XCircle className="w-3.5 h-3.5" />
                          <span className="font-sans text-[10px] uppercase font-bold tracking-wider">Reject</span>
                        </button>
                        <button
                          onClick={() => handleDecision(ticket, 'APPROVED')}
                          className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/20 rounded-md transition-colors shadow-[0_0_15px_rgba(16,185,129,0.1)]"
                        >
                          <ShieldCheck className="w-3.5 h-3.5" />
                          <span className="font-sans text-[10px] uppercase font-bold tracking-wider">Approve</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Right Pane: Ledger */}
          <div className="flex flex-col bg-[#0A0A0C] border border-white/5 rounded-xl overflow-hidden shadow-2xl relative">
            {/* Top ambient glow */}
            <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-amber-500/5 to-transparent pointer-events-none" />
            
            <div className="px-6 py-4 border-b border-white/5 bg-white/[0.02] relative z-10">
              <h2 className="text-xs font-sans tracking-widest text-amber-500/80 uppercase font-semibold">
                Accountability Ledger
              </h2>
            </div>
            
            <div className="flex-1 overflow-y-auto p-4 custom-scrollbar font-mono text-[10px] leading-relaxed relative z-10">
              {ledger.map((log, i) => (
                <div key={i} className="mb-2 text-zinc-400 border-l border-white/10 pl-3">
                  <span className="text-amber-500/60 mr-2">{log.split(']')[0]}]</span>
                  {log.split(']')[1]}
                </div>
              ))}
              <div ref={ledgerEndRef} />
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

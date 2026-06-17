'use client';

import React, { useEffect, useState, useRef } from 'react';
import { supabase, isConfigured } from '@/lib/supabase';
import { fetchVerificationQueue, processVerificationTicket } from '@/lib/services/admin.service';
import { ShieldCheck, XCircle, FileText, CheckCircle2, Clock } from 'lucide-react';
import { Verification } from '@/types/supabase';

type QueueItem = Verification & { firms?: { name: string; slug: string } };

export function VerificationQueueView() {
  const [queue, setQueue] = useState<QueueItem[]>([]);
  const [ledger, setLedger] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const ledgerEndRef = useRef<HTMLDivElement>(null);

  const addLog = (msg: string) => {
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    setLedger((prev) => [...prev, `[${time}] ${msg}`]);
  };

  useEffect(() => { ledgerEndRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [ledger]);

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
      const channel = supabase.channel('admin_verifications_queue');
      channel.on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'verifications' }, (payload) => {
        addLog(`New ticket incoming: ${payload.new.document_type}`);
        loadQueue();
      }).subscribe();
      return () => { supabase.removeChannel(channel); };
    }
  }, []);

  const handleDecision = async (ticket: QueueItem, decision: 'APPROVED' | 'REJECTED') => {
    const firmName = ticket.firms?.name || 'Unknown Firm';
    addLog(`Processing ${ticket.document_type} for ${firmName}...`);
    setQueue((prev) => prev.filter((q) => q.id !== ticket.id)); // Optimistic UI Update

    const success = await processVerificationTicket(ticket.id, ticket.firm_id, decision, ticket.document_type);
    if (success) {
      addLog(`${decision === 'APPROVED' ? 'Approved' : 'Rejected'} ${ticket.document_type} for ${firmName}`);
    } else {
      addLog(`Failed to process ticket ${ticket.id}. Reverting.`);
      loadQueue();
    }
  };

  return (
    <div className="grid grid-cols-1 xl:grid-cols-[1fr_350px] gap-8 h-full min-h-0">
      
      {/* Left Pane: Queue */}
      <div className="flex flex-col bg-[#09090B] border border-zinc-800 rounded-xl overflow-hidden shadow-2xl">
        <div className="px-6 py-4 border-b border-zinc-800 bg-[#09090B]">
          <h2 className="text-xs font-sans tracking-widest text-zinc-400 uppercase font-semibold flex items-center gap-2">
            <Clock className="w-3.5 h-3.5" /> Pending Verification Queue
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
                <div key={ticket.id} className="group flex items-center justify-between p-4 bg-zinc-900/50 border border-zinc-800 rounded-lg hover:border-zinc-700 transition-all">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-md bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center shrink-0">
                      <FileText className="w-4 h-4 text-indigo-400" />
                    </div>
                    <div>
                      <h3 className="font-sans text-sm text-zinc-200 font-medium">{ticket.firms?.name || 'Unknown Firm'}</h3>
                      <div className="flex items-center gap-3 mt-1.5">
                        <span className="font-mono text-[9px] tracking-widest text-zinc-500 uppercase">{ticket.document_type}</span>
                        {ticket.document_url && (
                          <a href={ticket.document_url} target="_blank" rel="noopener noreferrer" className="font-mono text-[9px] text-[#22D3EE] hover:underline">
                            [VIEW DOCUMENT]
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 opacity-100 lg:opacity-0 lg:group-hover:opacity-100 transition-opacity">
                    <button onClick={() => handleDecision(ticket, 'REJECTED')} className="flex items-center gap-1.5 px-3 py-1.5 bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20 rounded-md transition-colors">
                      <XCircle className="w-3.5 h-3.5" /> <span className="font-sans text-[10px] uppercase font-bold tracking-wider">Reject</span>
                    </button>
                    <button onClick={() => handleDecision(ticket, 'APPROVED')} className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/20 rounded-md transition-colors">
                      <ShieldCheck className="w-3.5 h-3.5" /> <span className="font-sans text-[10px] uppercase font-bold tracking-wider">Approve</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Right Pane: Ledger */}
      <div className="flex flex-col bg-[#09090B] border border-zinc-800 rounded-xl overflow-hidden shadow-2xl relative">
        <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-indigo-500/5 to-transparent pointer-events-none" />
        <div className="px-6 py-4 border-b border-zinc-800 bg-[#09090B] relative z-10">
          <h2 className="text-xs font-sans tracking-widest text-indigo-400/80 uppercase font-semibold">Accountability Ledger</h2>
        </div>
        <div className="flex-1 overflow-y-auto p-4 custom-scrollbar font-mono text-[10px] leading-relaxed relative z-10">
          {ledger.map((log, i) => (
            <div key={i} className="mb-2 text-zinc-400 border-l border-zinc-800 pl-3">
              <span className="text-indigo-400/60 mr-2">{log.split(']')[0]}]</span>
              {log.split(']')[1]}
            </div>
          ))}
          <div ref={ledgerEndRef} />
        </div>
      </div>
    </div>
  );
}

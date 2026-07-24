'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ShieldAlert, ArrowRight, Loader2, KeyRound, Terminal } from 'lucide-react';
import { motion } from 'framer-motion';

export default function AdminLoginPage() {
  const router = useRouter();
  const [adminId, setAdminId] = useState('');
  const [passphrase, setPassphrase] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isLoading) return;
    setIsLoading(true);
    setError(null);

    try {
      const res = await fetch('/api/admin/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ adminId, passphrase }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || 'Access Denied');
      }

      // Successfully authenticated - force hard navigation for instant edge middleware pickup
      window.location.href = '/admin/rfq/create';
    } catch (err: any) {
      setError(err.message);
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#060608] flex flex-col items-center justify-center p-4 font-sans relative overflow-hidden">
      
      {/* Brutalist Grid Background */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'linear-gradient(#F9F6EE 1px, transparent 1px), linear-gradient(90deg, #F9F6EE 1px, transparent 1px)', backgroundSize: '40px 40px' }} />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="w-full max-w-md relative z-10"
      >
        <div className="bg-[#0A0A0C] border border-red-500/20 shadow-[0_0_100px_rgba(239,68,68,0.05)] rounded-none relative">
          
          {/* Top red accent */}
          <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-red-500/50 to-transparent" />

          <div className="p-8 md:p-10">
            {/* Header */}
            <div className="mb-8 flex flex-col items-center text-center">
              <div className="w-12 h-12 bg-red-500/10 border border-red-500/20 flex items-center justify-center mb-4">
                <ShieldAlert className="w-5 h-5 text-red-500" />
              </div>
              <h1 className="text-2xl font-serif text-[#F9F6EE] tracking-tight">Root Access</h1>
              <p className="text-[10px] font-mono tracking-[0.25em] text-red-500 uppercase mt-2">Restricted Administrative Portal</p>
            </div>

            {error && (
              <div className="bg-red-500/10 border border-red-500/30 text-red-400 text-xs p-3 mb-6 font-mono leading-relaxed flex items-start gap-2">
                <Terminal className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleLogin} className="space-y-6">
              {/* Admin ID */}
              <div className="flex flex-col">
                <label className="text-[10px] font-mono font-bold tracking-[0.2em] text-[#A8A29E] uppercase mb-2 flex items-center gap-2">
                  <Terminal className="w-3 h-3" /> Admin ID
                </label>
                <input
                  type="text"
                  value={adminId}
                  onChange={(e) => setAdminId(e.target.value)}
                  placeholder="ROOT"
                  required
                  autoComplete="username"
                  className="bg-[#000000] border border-[#292524] text-[#F9F6EE] font-mono text-sm px-4 py-3 outline-none focus:border-red-500/50 transition-colors placeholder:text-zinc-800"
                />
              </div>

              {/* Passphrase */}
              <div className="flex flex-col">
                <label className="text-[10px] font-mono font-bold tracking-[0.2em] text-[#A8A29E] uppercase flex items-center gap-2 mb-2">
                  <KeyRound className="w-3 h-3" /> Passphrase
                </label>
                <input
                  type="password"
                  value={passphrase}
                  onChange={(e) => setPassphrase(e.target.value)}
                  placeholder="••••••••••••"
                  required
                  autoComplete="current-password"
                  className="w-full bg-[#000000] border border-[#292524] text-[#F9F6EE] font-mono text-sm px-4 py-3 outline-none focus:border-red-500/50 transition-colors placeholder:text-zinc-800"
                />
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-red-900/40 text-red-300 font-bold text-[11px] tracking-[0.2em] uppercase py-4 flex items-center justify-center gap-3 hover:bg-red-900/60 hover:text-white border border-red-900/50 transition-colors disabled:opacity-40 disabled:cursor-not-allowed group mt-4 rounded-none"
              >
                {isLoading ? (
                  <><Loader2 className="w-4 h-4 animate-spin" /> Verifying Clearance...</>
                ) : (
                  <>Authorize Override <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" /></>
                )}
              </button>
            </form>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

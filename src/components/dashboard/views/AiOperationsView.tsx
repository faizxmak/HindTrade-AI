'use client';

import React, { useState } from 'react';
import { Zap, BarChart3, Cpu } from 'lucide-react';

interface AiOperationsViewProps {
  firmDetails?: any;
  clientHasWriteAccess: boolean;
  onOpenConsole?: () => void;
}

export function AiOperationsView({
  firmDetails,
  clientHasWriteAccess,
  onOpenConsole = () => {},
}: AiOperationsViewProps) {
  const [autoRespond, setAutoRespond] = useState(true);
  const [continuousMonitoring, setContinuousMonitoring] = useState(true);
  const [predictiveAnalysis, setPredictiveAnalysis] = useState(false);

  return (
    <div className="space-y-6 animate-fadeIn max-w-5xl">
      {/* Header */}
      <div className="space-y-2 mb-8">
        <div className="flex items-center gap-2">
          <Zap className="w-5 h-5 text-purple-400" />
          <p className="font-mono text-[9px] tracking-[0.25em] text-purple-500 font-black uppercase">AI OPERATIONS CORE</p>
        </div>
        <h1 className="font-serif text-3xl text-white font-normal tracking-wide">Agent Ekayan Console</h1>
        <p className="text-zinc-500 font-light text-sm mt-2">Autonomous procurement assistant & real-time compliance management</p>
      </div>

      {/* Agent Status Card */}
      <div className="bg-gradient-to-br from-purple-500/10 via-purple-500/5 to-transparent border border-purple-500/20 rounded-xl p-8">
        <div className="flex items-start justify-between mb-8">
          <div>
            <h2 className="font-serif text-xl text-purple-300 mb-1">Agent Ekayan</h2>
            <p className="text-zinc-500 text-sm font-light">24/7 Autonomous RFQ Response & Procurement Assistant</p>
          </div>
          <span className="px-3 py-1.5 bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 text-[10px] font-mono rounded uppercase font-bold">
            ACTIVE
          </span>
        </div>

        {/* Performance Metrics Grid */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          {/* Response Latency */}
          <div className="bg-black/40 border border-white/5 rounded-lg p-4">
            <p className="text-zinc-600 text-[10px] font-mono tracking-[0.1em] uppercase mb-3">Response Latency</p>
            <div className="space-y-2">
              <div className="text-2xl font-mono text-[#D4CAA3] font-bold">2.3s</div>
              <div className="w-full bg-black border border-white/10 rounded h-1.5">
                <div className="h-full bg-gradient-to-r from-cyan-500 to-cyan-400 rounded" style={{ width: '68%' }} />
              </div>
              <p className="text-[9px] text-zinc-600">Average response time</p>
            </div>
          </div>

          {/* Requests Processed */}
          <div className="bg-black/40 border border-white/5 rounded-lg p-4">
            <p className="text-zinc-600 text-[10px] font-mono tracking-[0.1em] uppercase mb-3">Requests Processed</p>
            <div className="space-y-2">
              <div className="text-2xl font-mono text-cyan-400 font-bold">1,247</div>
              <div className="w-full bg-black border border-white/10 rounded h-1.5">
                <div className="h-full bg-gradient-to-r from-cyan-500 to-cyan-400 rounded" style={{ width: '92%' }} />
              </div>
              <p className="text-[9px] text-zinc-600">This operational period</p>
            </div>
          </div>

          {/* Success Rate */}
          <div className="bg-black/40 border border-white/5 rounded-lg p-4">
            <p className="text-zinc-600 text-[10px] font-mono tracking-[0.1em] uppercase mb-3">Success Rate</p>
            <div className="space-y-2">
              <div className="text-2xl font-mono text-emerald-400 font-bold">99.2%</div>
              <div className="w-full bg-black border border-white/10 rounded h-1.5">
                <div className="h-full bg-gradient-to-r from-emerald-500 to-emerald-400 rounded" style={{ width: '99.2%' }} />
              </div>
              <p className="text-[9px] text-zinc-600">Accurate classifications</p>
            </div>
          </div>
        </div>

        {/* Console Button */}
        <button
          onClick={onOpenConsole}
          className="w-full bg-purple-500/20 hover:bg-purple-500/30 border border-purple-500/30 text-purple-400 py-3 rounded-lg font-mono text-[10px] tracking-[0.15em] uppercase transition-colors font-bold"
        >
          Open Agent Console
        </button>
      </div>

      {/* Capabilities Grid */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-[#0A0A0C] border border-white/5 rounded-lg p-6">
          <div className="flex items-start gap-3 mb-3">
            <Cpu className="w-4 h-4 text-purple-400 flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="text-zinc-400 text-[10px] font-mono tracking-[0.2em] uppercase font-bold mb-2">Vector Intelligence</h3>
              <p className="text-zinc-600 text-sm font-light">Semantic product matching & intelligent buyer intent analysis</p>
            </div>
          </div>
        </div>

        <div className="bg-[#0A0A0C] border border-white/5 rounded-lg p-6">
          <div className="flex items-start gap-3 mb-3">
            <BarChart3 className="w-4 h-4 text-purple-400 flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="text-zinc-400 text-[10px] font-mono tracking-[0.2em] uppercase font-bold mb-2">Compliance Models</h3>
              <p className="text-zinc-600 text-sm font-light">Real-time regulatory inference & risk assessment</p>
            </div>
          </div>
        </div>
      </div>

      {/* Configuration Panel */}
      <div className="bg-[#0A0A0C] border border-white/5 rounded-xl p-6">
        <div className="space-y-1 mb-6">
          <p className="font-mono text-[9px] tracking-[0.25em] text-zinc-500 font-bold uppercase">AGENT CONFIGURATION</p>
          <div className="h-px bg-white/5" />
        </div>

        <div className="space-y-4">
          <label className="flex items-center gap-4 cursor-pointer group">
            <input
              type="checkbox"
              checked={autoRespond}
              onChange={(e) => setAutoRespond(e.target.checked)}
              className="accent-purple-400 cursor-pointer w-4 h-4"
            />
            <div className="flex-1">
              <p className="text-sm text-zinc-300 group-hover:text-white transition-colors">Auto-respond to incoming RFQs</p>
              <p className="text-xs text-zinc-600 mt-0.5">Automatic procurement request handling</p>
            </div>
          </label>

          <label className="flex items-center gap-4 cursor-pointer group">
            <input
              type="checkbox"
              checked={continuousMonitoring}
              onChange={(e) => setContinuousMonitoring(e.target.checked)}
              className="accent-purple-400 cursor-pointer w-4 h-4"
            />
            <div className="flex-1">
              <p className="text-sm text-zinc-300 group-hover:text-white transition-colors">Continuous compliance monitoring</p>
              <p className="text-xs text-zinc-600 mt-0.5">24/7 regulatory & audit oversight</p>
            </div>
          </label>

          <label className="flex items-center gap-4 cursor-pointer group">
            <input
              type="checkbox"
              checked={predictiveAnalysis}
              onChange={(e) => setPredictiveAnalysis(e.target.checked)}
              className="accent-purple-400 cursor-pointer w-4 h-4"
            />
            <div className="flex-1">
              <p className="text-sm text-zinc-300 group-hover:text-white transition-colors">Predictive market analysis</p>
              <p className="text-xs text-zinc-600 mt-0.5">Forecast buyer demand & market trends</p>
            </div>
          </label>
        </div>
      </div>

      {/* Status Footer */}
      <div className="bg-black/40 border border-white/5 rounded-lg p-4 text-center">
        <p className="font-mono text-[8px] tracking-[0.2em] text-zinc-600 uppercase">
          Agent Status: <span className="text-emerald-400 font-bold">ONLINE • OPERATIONAL • SECURE</span>
        </p>
      </div>
    </div>
  );
}

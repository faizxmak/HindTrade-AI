'use client';

import React, { useEffect, useState } from 'react';
import { fetchLiveProfiles } from '@/lib/services/admin.service';
import { Building2, MapPin, ChevronRight, CheckCircle2, XCircle } from 'lucide-react';

interface FirmProfile {
  id: string;
  name: string;
  slug: string;
  industry: string;
  location: string;
  identity_anchored: boolean;
  iec_status: string;
  net_worth: string;
  sovereign_trust_score: number;
}

interface LiveProfilesDirectoryProps {
  onFirmSelect: (firmId: string) => void;
}

export function LiveProfilesDirectory({ onFirmSelect }: LiveProfilesDirectoryProps) {
  const [profiles, setProfiles] = useState<FirmProfile[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const data = await fetchLiveProfiles();
      setProfiles(data as FirmProfile[]);
      setIsLoading(false);
    }
    load();
  }, []);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="font-mono text-xs text-zinc-500 animate-pulse uppercase tracking-widest">
          Scanning Network Registers...
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col bg-[#09090B] border border-zinc-800 rounded-xl overflow-hidden shadow-2xl h-full">
      <div className="px-6 py-4 border-b border-zinc-800 bg-[#09090B]">
        <h2 className="text-xs font-sans tracking-widest text-zinc-400 uppercase font-semibold flex items-center gap-2">
          <Building2 className="w-3.5 h-3.5" /> Live Sovereign Profiles
        </h2>
      </div>

      <div className="flex-1 overflow-auto custom-scrollbar">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-white/5 text-[9px] font-mono tracking-[0.2em] uppercase text-zinc-500 bg-[#060608]/50">
              <th className="px-6 py-4 font-normal">Entity Name</th>
              <th className="px-6 py-4 font-normal">Sector / Location</th>
              <th className="px-6 py-4 font-normal">Sovereign Score</th>
              <th className="px-6 py-4 font-normal">Trust Anchors</th>
              <th className="px-6 py-4 font-normal text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-800/50">
            {profiles.map((firm) => (
              <tr
                key={firm.id}
                onClick={() => onFirmSelect(firm.id)}
                className="group hover:bg-zinc-800/30 transition-colors cursor-pointer"
              >
                <td className="px-6 py-4">
                  <div className="font-sans text-sm text-zinc-200 font-medium group-hover:text-indigo-400 transition-colors">
                    {firm.name}
                  </div>
                  <div className="font-mono text-[9px] text-zinc-500 mt-1 uppercase">
                    ID: {firm.id.split('-')[0]}...
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="font-sans text-xs text-zinc-300">{firm.industry}</div>
                  <div className="flex items-center gap-1 font-sans text-[10px] text-zinc-500 mt-1">
                    <MapPin className="w-3 h-3" /> {firm.location}
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center font-mono text-xs text-emerald-400 bg-emerald-400/10">
                      {firm.sovereign_trust_score}
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-1.5" title="Identity Anchored (GST/MSME)">
                      {firm.identity_anchored ? (
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                      ) : (
                        <XCircle className="w-3.5 h-3.5 text-red-500" />
                      )}
                      <span className="font-mono text-[9px] uppercase tracking-wider text-zinc-400">IDEN</span>
                    </div>
                    <div className="flex items-center gap-1.5" title="IEC Trade Status">
                      {firm.iec_status === 'VERIFIED' ? (
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                      ) : (
                        <XCircle className="w-3.5 h-3.5 text-red-500" />
                      )}
                      <span className="font-mono text-[9px] uppercase tracking-wider text-zinc-400">IEC</span>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 text-right">
                  <ChevronRight className="w-4 h-4 text-zinc-600 group-hover:text-indigo-400 inline-block transition-colors" />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

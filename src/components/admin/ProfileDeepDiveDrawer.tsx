'use client';

import React, { useEffect, useState } from 'react';
import { fetchProfileDeepDive, overrideFirmTrustStatus } from '@/lib/services/admin.service';
import { X, Shield, Package, Landmark, Settings2, CheckCircle2, XCircle } from 'lucide-react';

interface ProfileDeepDiveDrawerProps {
  firmId: string | null;
  onClose: () => void;
}

export function ProfileDeepDiveDrawer({ firmId, onClose }: ProfileDeepDiveDrawerProps) {
  const [data, setData] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [errorLog, setErrorLog] = useState<string | null>(null);

  useEffect(() => {
    if (firmId) {
      setIsLoading(true);
      setErrorLog(null);
      fetchProfileDeepDive(firmId).then((res) => {
        setData(res);
        setIsLoading(false);
      });
    } else {
      setData(null);
    }
  }, [firmId]);

  const handleOverride = async (field: 'identity_anchored' | 'iec_status', value: any) => {
    if (!data?.firm) return;

    // Optimistic UI update
    const previousState = { ...data.firm };
    setData((prev: any) => ({
      ...prev,
      firm: { ...prev.firm, [field]: value }
    }));
    setErrorLog(null);

    const success = await overrideFirmTrustStatus(data.firm.id, { [field]: value });
    if (!success) {
      // Revert if failed
      setData((prev: any) => ({ ...prev, firm: previousState }));
      setErrorLog(`CRITICAL: Failed to synchronize ${field} override with the database.`);
    }
  };

  if (!firmId) return null;

  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 transition-opacity"
        onClick={onClose}
      />

      {/* Drawer */}
      <div className="fixed top-0 right-0 h-screen w-full max-w-2xl bg-[#08080A] border-l border-white/10 shadow-2xl z-50 flex flex-col transform transition-transform duration-300 ease-in-out translate-x-0">
        
        {/* Header */}
        <div className="flex items-center justify-between px-8 py-5 border-b border-zinc-800 shrink-0 bg-[#09090B]">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-md border border-zinc-700/50 bg-zinc-800/50 flex items-center justify-center">
              <Landmark className="w-4 h-4 text-zinc-300" />
            </div>
            <div>
              <h2 className="text-sm font-semibold text-zinc-100 tracking-tight">
                {isLoading ? 'Loading Profile...' : data?.firm?.name || 'Unknown Entity'}
              </h2>
              <p className="font-mono text-[10px] text-zinc-500 mt-0.5">
                {firmId.split('-')[0]}
              </p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-1.5 text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800 rounded-md transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-8 custom-scrollbar space-y-10">
          
          {isLoading ? (
            <div className="text-center py-20 font-mono text-xs text-zinc-500 animate-pulse uppercase tracking-widest">
              Decrypting Entity Records...
            </div>
          ) : data && (
            <>
              {errorLog && (
                <div className="p-4 bg-red-500/10 border border-red-500/30 rounded-lg text-red-400 font-mono text-[10px] tracking-wide">
                  {errorLog}
                </div>
              )}

              {/* 1. System Compliance & Trust (Vast Controls) */}
              <section>
                <div className="flex items-center gap-2 mb-4">
                  <Shield className="w-4 h-4 text-zinc-400" />
                  <h3 className="text-sm font-medium text-zinc-100">Compliance & Trust</h3>
                </div>
                <div className="bg-zinc-900/50 border border-zinc-800 rounded-lg overflow-hidden">
                  
                  {/* Identity Anchored Row */}
                  <div className="p-4 flex items-center justify-between border-b border-zinc-800/50 hover:bg-zinc-800/20 transition-colors">
                    <div>
                      <h4 className="text-sm font-medium text-zinc-200">Identity Verification</h4>
                      <p className="text-xs text-zinc-500 mt-0.5">Anchored via GSTIN / MSME endpoints</p>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className={`text-[11px] font-medium px-2 py-1 rounded-md ${
                        data.firm.identity_anchored ? 'bg-emerald-500/10 text-emerald-400' : 'bg-zinc-800 text-zinc-400'
                      }`}>
                        {data.firm.identity_anchored ? 'Verified' : 'Unverified'}
                      </span>
                      <button
                        onClick={() => handleOverride('identity_anchored', !data.firm.identity_anchored)}
                        className={`px-3 py-1.5 text-[11px] font-medium rounded-md transition-colors border ${
                          data.firm.identity_anchored 
                            ? 'border-red-500/20 text-red-400 hover:bg-red-500/10'
                            : 'border-indigo-500/20 text-indigo-400 hover:bg-indigo-500/10'
                        }`}
                      >
                        {data.firm.identity_anchored ? 'Revoke' : 'Force Approve'}
                      </button>
                    </div>
                  </div>

                  {/* IEC Status Row */}
                  <div className="p-4 flex items-center justify-between hover:bg-zinc-800/20 transition-colors">
                    <div>
                      <h4 className="text-sm font-medium text-zinc-200">DGFT Trade License</h4>
                      <p className="text-xs text-zinc-500 mt-0.5">Importer Exporter Code (IEC) status</p>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className={`text-[11px] font-medium px-2 py-1 rounded-md ${
                        data.firm.iec_status === 'VERIFIED' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-zinc-800 text-zinc-400'
                      }`}>
                        {data.firm.iec_status || 'PENDING'}
                      </span>
                      <button
                        onClick={() => handleOverride('iec_status', data.firm.iec_status === 'VERIFIED' ? 'SUSPENDED' : 'VERIFIED')}
                        className={`px-3 py-1.5 text-[11px] font-medium rounded-md transition-colors border ${
                          data.firm.iec_status === 'VERIFIED'
                            ? 'border-red-500/20 text-red-400 hover:bg-red-500/10'
                            : 'border-indigo-500/20 text-indigo-400 hover:bg-indigo-500/10'
                        }`}
                      >
                        {data.firm.iec_status === 'VERIFIED' ? 'Suspend' : 'Verify'}
                      </button>
                    </div>
                  </div>

                </div>
              </section>

              {/* 2. Profile Data */}
              <section>
                <div className="flex items-center gap-2 mb-4">
                  <Settings2 className="w-4 h-4 text-zinc-400" />
                  <h3 className="text-sm font-medium text-zinc-100">Entity Telemetry</h3>
                </div>
                <div className="bg-zinc-900/50 border border-zinc-800 rounded-lg p-5 grid grid-cols-2 gap-y-6 gap-x-4">
                  <div>
                    <label className="text-[10px] font-medium text-zinc-500 block mb-1">Location</label>
                    <div className="text-sm text-zinc-200">{data.firm.location || '—'}</div>
                  </div>
                  <div>
                    <label className="text-[10px] font-medium text-zinc-500 block mb-1">Sector</label>
                    <div className="text-sm text-zinc-200">{data.firm.deals_in || data.firm.industry || '—'}</div>
                  </div>
                  <div>
                    <label className="text-[10px] font-medium text-zinc-500 block mb-1">Net Worth</label>
                    <div className="text-sm text-zinc-200">{data.firm.net_worth || '—'}</div>
                  </div>
                  <div>
                    <label className="text-[10px] font-medium text-zinc-500 block mb-1">Shipments</label>
                    <div className="text-sm text-zinc-200">{data.firm.shipments || '—'}</div>
                  </div>
                </div>
              </section>

              {/* 3. Live Inventory */}
              <section>
                <div className="flex items-center gap-2 mb-4">
                  <Package className="w-4 h-4 text-zinc-400" />
                  <h3 className="text-sm font-medium text-zinc-100">Registered Asset Ledger</h3>
                </div>
                {data.products?.length === 0 ? (
                  <div className="bg-zinc-900/50 border border-zinc-800 border-dashed rounded-lg p-8 flex flex-col items-center justify-center">
                    <p className="text-sm text-zinc-500">No inventory assets registered.</p>
                  </div>
                ) : (
                  <div className="space-y-2">
                    {data.products.map((prod: any) => (
                      <div key={prod.id} className="flex items-center justify-between px-4 py-3 bg-zinc-900/50 border border-zinc-800 rounded-lg hover:border-zinc-700 transition-colors">
                        <span className="text-sm font-medium text-zinc-200">{prod.name}</span>
                        <span className="text-[10px] font-mono bg-zinc-800 text-zinc-400 px-2 py-1 rounded">
                          HSN {prod.hsn_code || prod.hsn}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </section>
            </>
          )}

        </div>
      </div>
    </>
  );
}

'use client';

import React, { useEffect, useState } from 'react';
import { useWallet } from '@/components/Shell';
import { Award, Cpu, ShieldCheck, Wallet, Check, Clock, ChevronRight } from 'lucide-react';
import { getMarkets } from '@/lib/polymarket';
import { Market } from '@/types';

export default function Profile() {
  const { isConnected, address, usdcBalance, eurcBalance, reputation, predictions } = useWallet();
  const [markets, setMarkets] = useState<Market[]>([]);

  useEffect(() => {
    async function load() {
      const data = await getMarkets();
      setMarkets(data);
    }
    load();
  }, []);

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      {/* Header Profile Title */}
      <div>
        <h1 className="text-2xl font-black text-[#111827] tracking-tight uppercase">User Profile & Portfolio</h1>
        <p className="text-xs text-[#6B7280] font-medium mt-1">Manage unified stablecoin balances and active prediction positions.</p>
      </div>

      {isConnected ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Left Column: Wallet & Balance info */}
          <div className="space-y-8">
            <div className="bg-white border border-[#E5E7EB] rounded-xl p-6 shadow-sm space-y-6">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-blue-50 flex items-center justify-center text-[#2563EB]">
                  <Wallet className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-bold text-sm text-[#111827]">Circle AppKit Wallet</h3>
                  <span className="text-[10px] text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded font-bold uppercase">Arc Testnet</span>
                </div>
              </div>

              <div className="space-y-4">
                {/* USDC balance */}
                <div className="p-3 bg-[#FAFBFC] border border-[#E5E7EB] rounded-lg">
                  <span className="text-[9px] font-bold text-[#9CA3AF] block uppercase tracking-wide">USDC Stablecoin</span>
                  <span className="text-lg font-black text-[#111827] mt-1 block">
                    ${usdcBalance.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                  </span>
                </div>
                {/* EURC balance */}
                <div className="p-3 bg-[#FAFBFC] border border-[#E5E7EB] rounded-lg">
                  <span className="text-[9px] font-bold text-[#9CA3AF] block uppercase tracking-wide">EURC Stablecoin</span>
                  <span className="text-lg font-black text-[#111827] mt-1 block">
                    €{eurcBalance.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                  </span>
                </div>
              </div>

              <hr className="border-[#F3F4F6]" />

              <div className="text-[10px] text-[#6B7280] space-y-1">
                <span className="font-bold uppercase tracking-wider block">Wallet Key Hex Address:</span>
                <span className="font-mono bg-[#FAFBFC] p-2 rounded border border-[#E5E7EB] block truncate">
                  {address}
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Reputation & Saved predictions catalog */}
          <div className="md:col-span-2 space-y-8">
            
            {/* Reputation Card */}
            <div className="bg-white border border-[#E5E7EB] rounded-xl p-6 shadow-sm flex items-center justify-between">
              <div className="space-y-2">
                <h3 className="font-bold text-sm text-[#111827] uppercase tracking-wide flex items-center gap-1.5">
                  <ShieldCheck className="h-4.5 w-4.5 text-emerald-600" />
                  Forecasting Reputation Score
                </h3>
                <p className="text-xs text-[#6B7280] leading-relaxed max-w-md font-medium">
                  Reputation points determine your leaderboard status and unlock gasless USDC rewards from premium Forecast Agents.
                </p>
              </div>
              <div className="text-center bg-blue-50 border border-blue-100 rounded-xl px-6 py-4">
                <span className="text-[9px] font-extrabold text-[#2563EB] uppercase block tracking-wider">SCORE</span>
                <span className="text-3xl font-black text-blue-600 mt-1 block">{reputation}</span>
              </div>
            </div>

            {/* Saved Predictions */}
            <div className="bg-white border border-[#E5E7EB] rounded-xl shadow-sm overflow-hidden">
              <div className="h-14 border-b border-[#E5E7EB] px-6 flex items-center justify-between bg-[#FAFBFC]">
                <h3 className="font-bold text-[#111827] text-sm tracking-tight flex items-center gap-2">
                  <Award className="h-4 w-4 text-[#2563EB]" />
                  SAVED TERMINAL PREDICTIONS
                </h3>
              </div>

              {predictions.length > 0 ? (
                <div className="divide-y divide-[#E5E7EB]">
                  {predictions.map((p) => {
                    const m = markets.find(item => item.id === p.market_id);
                    return (
                      <div key={p.id} className="p-6 flex items-center justify-between hover:bg-[#FAFBFC] transition-all">
                        <div className="space-y-1 max-w-xl">
                          <h4 className="font-bold text-xs text-[#111827] leading-snug">{m ? m.title : 'Prediction Target'}</h4>
                          <div className="flex items-center gap-4 text-[10px] text-[#6B7280] font-semibold">
                            <span className="flex items-center gap-1">
                              <Clock className="h-3 w-3" />
                              Saved {p.created_at.split('T')[0]}
                            </span>
                            <span className="text-blue-600 bg-blue-50 px-1.5 py-0.5 rounded">
                              Confidence: {p.confidence}%
                            </span>
                          </div>
                        </div>

                        <div className="text-right">
                          <span className={`text-xs font-black px-3 py-1 rounded uppercase ${
                            p.prediction === 'YES' ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-600'
                          }`}>
                            {p.prediction}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="p-12 text-center text-[#6B7280] text-xs">
                  No prediction positions saved. Visit the Markets page to add your first forecast report.
                </div>
              )}
            </div>

          </div>
        </div>
      ) : (
        <div className="bg-white border border-[#E5E7EB] rounded-xl p-12 text-center shadow-sm space-y-4">
          <Wallet className="h-8 w-8 text-[#9CA3AF] mx-auto" />
          <h3 className="font-bold text-sm text-[#111827] uppercase tracking-wide">Terminal Offline</h3>
          <p className="text-xs text-[#6B7280] max-w-md mx-auto leading-relaxed">
            Connect your Circle AppKit wallet to access USDC balance trackers, active subscriptions, and audited prediction history logs.
          </p>
        </div>
      )}
    </div>
  );
}

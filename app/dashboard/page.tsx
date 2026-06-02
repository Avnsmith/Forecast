'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
  TrendingUp, 
  Cpu, 
  Activity, 
  DollarSign, 
  Award, 
  ArrowUpRight, 
  Zap, 
  ChevronRight,
  ShieldCheck,
  Globe,
  PieChart
} from 'lucide-react';
import { useWallet } from '@/components/Shell';
import { getMarkets } from '@/lib/polymarket';
import { Market } from '@/types';

export default function Dashboard() {
  const { isConnected, address, usdcBalance, reputation, history } = useWallet();
  const [markets, setMarkets] = useState<Market[]>([]);
  const [whaleAlerts, setWhaleAlerts] = useState<any[]>([]);

  useEffect(() => {
    async function loadData() {
      const liveMarkets = await getMarkets();
      setMarkets(liveMarkets.slice(0, 3));
      
      // Dynamic whale monitoring
      setWhaleAlerts([
        { id: 'w1', market_title: "Will ETH hit $5,000 in 2026?", amount: 125000, type: 'buy_yes', timestamp: '12m ago', wallet: "0x7777...0eE", impact: 'high' },
        { id: 'w2', market_title: "Will OpenAI announce GPT-5 before Q4 2026?", amount: 75000, type: 'buy_yes', timestamp: '24m ago', wallet: "0x34ba...f21", impact: 'medium' },
        { id: 'w3', market_title: "Will the Fed cut interest rates in next meeting?", amount: 210000, type: 'buy_no', timestamp: '1h ago', wallet: "0x89e2...05a", impact: 'high' }
      ]);
    }
    loadData();
  }, []);

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      {/* Upper Terminal Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {/* Forecast Score Index */}
        <div className="bg-white border border-[#E5E7EB] rounded-xl p-6 flex flex-col justify-between shadow-sm">
          <div className="flex items-center justify-between text-xs font-semibold text-[#6B7280]">
            <span>FORECAST SCORE</span>
            <Award className="h-4 w-4 text-[#2563EB]" />
          </div>
          <div className="mt-4">
            <span className="text-4xl font-extrabold text-[#111827]">86.4</span>
            <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded ml-2">High accuracy</span>
          </div>
          <p className="text-[11px] text-[#9CA3AF] mt-3 font-medium">Proprietary indicator based on 6 key variables.</p>
        </div>

        {/* AI Confidence Index */}
        <div className="bg-white border border-[#E5E7EB] rounded-xl p-6 flex flex-col justify-between shadow-sm">
          <div className="flex items-center justify-between text-xs font-semibold text-[#6B7280]">
            <span>AI CONFIDENCE INDEX</span>
            <Cpu className="h-4 w-4 text-[#06B6D4]" />
          </div>
          <div className="mt-4">
            <span className="text-4xl font-extrabold text-[#111827]">91.2%</span>
            <span className="text-xs font-semibold text-blue-600 bg-blue-50 px-1.5 py-0.5 rounded ml-2">Strong conviction</span>
          </div>
          <p className="text-[11px] text-[#9CA3AF] mt-3 font-medium">Weighted consensus probability indicator.</p>
        </div>

        {/* USDC Balance Info */}
        <div className="bg-white border border-[#E5E7EB] rounded-xl p-6 flex flex-col justify-between shadow-sm">
          <div className="flex items-center justify-between text-xs font-semibold text-[#6B7280]">
            <span>USDC TERMINAL HOLDINGS</span>
            <DollarSign className="h-4 w-4 text-[#2563EB]" />
          </div>
          <div className="mt-4 flex items-baseline">
            <span className="text-4xl font-extrabold text-[#111827]">
              ${isConnected ? usdcBalance.toLocaleString('en-US', { minimumFractionDigits: 2 }) : '0.00'}
            </span>
          </div>
          <p className="text-[11px] text-[#9CA3AF] mt-3 font-medium">Unified balance settled on Arc Testnet chain.</p>
        </div>

        {/* Reputation Score Card */}
        <div className="bg-white border border-[#E5E7EB] rounded-xl p-6 flex flex-col justify-between shadow-sm">
          <div className="flex items-center justify-between text-xs font-semibold text-[#6B7280]">
            <span>REPUTATION INDEX</span>
            <ShieldCheck className="h-4 w-4 text-emerald-600" />
          </div>
          <div className="mt-4">
            <span className="text-4xl font-extrabold text-[#111827]">{isConnected ? reputation : '--'}</span>
            <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded ml-2">Premium status</span>
          </div>
          <p className="text-[11px] text-[#9CA3AF] mt-3 font-medium">Score increases with prediction accuracy.</p>
        </div>
      </div>

      {/* Main Terminal Screen splits */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column: Live Markets & Predictions history */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* Trending prediction markets */}
          <div className="bg-white border border-[#E5E7EB] rounded-xl shadow-sm overflow-hidden">
            <div className="h-14 border-b border-[#E5E7EB] px-6 flex items-center justify-between">
              <h3 className="font-bold text-[#111827] text-sm tracking-tight flex items-center gap-2">
                <TrendingUp className="h-4 w-4 text-[#2563EB]" />
                ACTIVE PREDICTION MARKETS
              </h3>
              <Link href="/markets" className="text-xs text-[#2563EB] hover:underline font-bold flex items-center">
                All Markets <ChevronRight className="h-3 w-3" />
              </Link>
            </div>
            
            <div className="divide-y divide-[#E5E7EB]">
              {markets.map((m) => (
                <div key={m.id} className="p-6 hover:bg-[#FAFBFC] transition-colors flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="space-y-1 max-w-xl">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full">
                      {m.category}
                    </span>
                    <h4 className="font-extrabold text-sm text-[#111827] leading-snug">{m.title}</h4>
                    <p className="text-xs text-[#6B7280] line-clamp-1">{m.description}</p>
                  </div>
                  <div className="flex items-center gap-8 self-end md:self-auto min-w-[200px] justify-between">
                    <div>
                      <span className="text-[10px] font-bold text-[#9CA3AF] block uppercase">Probability</span>
                      <span className="text-base font-extrabold text-[#111827]">{Math.round(m.probability * 100)}%</span>
                    </div>
                    <div>
                      <span className="text-[10px] font-bold text-[#9CA3AF] block uppercase">Volume</span>
                      <span className="text-base font-extrabold text-[#111827]">${(m.volume / 1000000).toFixed(1)}M</span>
                    </div>
                    <Link 
                      href={`/markets/${m.id}`}
                      className="bg-[#2563EB] hover:bg-[#1D4ED8] text-white p-2 rounded-lg transition-all"
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Dynamic Forecast Heatmap */}
          <div className="bg-white border border-[#E5E7EB] rounded-xl p-6 shadow-sm space-y-4">
            <h3 className="text-xs font-bold text-[#111827] uppercase tracking-wide flex items-center gap-1.5">
              <PieChart className="h-4.5 w-4.5 text-[#2563EB]" />
              Forecast Heatmap Metrics
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div className="p-4 bg-emerald-50/50 border border-emerald-100/50 rounded-lg text-center">
                <span className="text-[9px] font-bold text-emerald-600 block uppercase">Crypto Odds</span>
                <span className="text-xl font-black text-emerald-700 block mt-1">+14.2%</span>
              </div>
              <div className="p-4 bg-emerald-50/50 border border-emerald-100/50 rounded-lg text-center">
                <span className="text-[9px] font-bold text-emerald-600 block uppercase">Tech Odds</span>
                <span className="text-xl font-black text-emerald-700 block mt-1">+9.8%</span>
              </div>
              <div className="p-4 bg-red-50/50 border border-red-100/50 rounded-lg text-center">
                <span className="text-[9px] font-bold text-red-600 block uppercase">Macro Odds</span>
                <span className="text-xl font-black text-red-700 block mt-1">-5.4%</span>
              </div>
              <div className="p-4 bg-emerald-50/50 border border-emerald-100/50 rounded-lg text-center">
                <span className="text-[9px] font-bold text-emerald-600 block uppercase">DeFi Odds</span>
                <span className="text-xl font-black text-emerald-700 block mt-1">+6.1%</span>
              </div>
            </div>
          </div>

          {/* User History */}
          <div className="bg-white border border-[#E5E7EB] rounded-xl shadow-sm overflow-hidden">
            <div className="h-14 border-b border-[#E5E7EB] px-6 flex items-center justify-between">
              <h3 className="font-bold text-[#111827] text-sm tracking-tight flex items-center gap-2">
                <Activity className="h-4 w-4 text-[#2563EB]" />
                TERMINAL TRANSACTION HISTORY
              </h3>
            </div>
            {isConnected ? (
              <div className="p-0">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-[#FAFBFC] border-b border-[#E5E7EB] text-[#6B7280] font-bold">
                      <th className="p-4">TRANSACTION HASH</th>
                      <th className="p-4">OPERATION</th>
                      <th className="p-4">ASSET</th>
                      <th className="p-4">AMOUNT</th>
                      <th className="p-4 text-right">DATE</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E5E7EB] font-medium text-[#4B5563]">
                    {history.map((tx) => (
                      <tr key={tx.id} className="hover:bg-[#FAFBFC] transition-colors">
                        <td className="p-4 font-mono text-[#9CA3AF]">{tx.hash}</td>
                        <td className="p-4 uppercase">
                          <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                            tx.type === 'deposit' ? 'bg-emerald-50 text-emerald-600' : 'bg-blue-50 text-[#2563EB]'
                          }`}>
                            {tx.type}
                          </span>
                        </td>
                        <td className="p-4 font-bold">{tx.token}</td>
                        <td className="p-4 font-bold text-[#111827]">${tx.amount.toLocaleString()}</td>
                        <td className="p-4 text-right text-[#9CA3AF]">{tx.timestamp}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="p-8 text-center text-[#6B7280]">
                Connect wallet to unlock prediction reports and activity audits.
              </div>
            )}
          </div>

        </div>

        {/* Right Column: Whale Radar & latest reports */}
        <div className="space-y-8">
          
          {/* Whale radar alerts */}
          <div className="bg-white border border-[#E5E7EB] rounded-xl shadow-sm overflow-hidden">
            <div className="h-14 border-b border-[#E5E7EB] px-6 flex items-center justify-between">
              <h3 className="font-bold text-[#111827] text-sm tracking-tight flex items-center gap-2">
                <Zap className="h-4 w-4 text-[#06B6D4]" />
                WHALE RADAR ALERTS
              </h3>
            </div>
            <div className="p-6 space-y-4">
              {whaleAlerts.map((w) => (
                <div key={w.id} className="p-4 bg-[#FAFBFC] border border-[#E5E7EB] rounded-lg space-y-2">
                  <div className="flex items-center justify-between text-[10px] font-bold text-[#6B7280]">
                    <span className="font-mono">{w.wallet}</span>
                    <span>{w.timestamp}</span>
                  </div>
                  <h4 className="font-bold text-xs text-[#111827] line-clamp-1">{w.market_title}</h4>
                  <div className="flex justify-between items-center text-xs">
                    <span className={`font-bold px-2 py-0.5 rounded text-[10px] ${
                      w.impact === 'high' ? 'bg-red-50 text-red-600 border border-red-100' : 'bg-amber-50 text-amber-600 border border-amber-100'
                    }`}>
                      {w.impact.toUpperCase()} IMPACT
                    </span>
                    <span className="font-extrabold text-[#111827]">${w.amount.toLocaleString()} USDC</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Top agent reports */}
          <div className="bg-white border border-[#E5E7EB] rounded-xl shadow-sm overflow-hidden">
            <div className="h-14 border-b border-[#E5E7EB] px-6 flex items-center justify-between">
              <h3 className="font-bold text-[#111827] text-sm tracking-tight flex items-center gap-2">
                <Cpu className="h-4 w-4 text-[#2563EB]" />
                LATEST AI ANALYSIS REPORTS
              </h3>
            </div>
            <div className="p-6 space-y-4">
              <div className="space-y-1">
                <div className="flex justify-between text-xs font-bold">
                  <span className="text-[#2563EB]">OpenAI GPT-5 Market</span>
                  <span className="text-[#06B6D4]">Confidence: 94%</span>
                </div>
                <p className="text-xs text-[#4B5563] leading-relaxed">
                  OpenAI compute log traces indicate standard pre-release red-teaming clusters are complete. Consensus favors a July announcement.
                </p>
              </div>
              <hr className="border-[#E5E7EB]" />
              <div className="space-y-1">
                <div className="flex justify-between text-xs font-bold">
                  <span className="text-[#2563EB]">ETH $5K Resolution</span>
                  <span className="text-[#06B6D4]">Confidence: 86%</span>
                </div>
                <p className="text-xs text-[#4B5563] leading-relaxed">
                  USDC gas token integration has streamlined transaction volume on Arc, lowering DeFi slippage indices across prediction layers.
                </p>
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}

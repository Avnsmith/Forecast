'use client';

import React, { useEffect, useState } from 'react';
import { Award, Cpu, ShieldCheck, User, Users, Check, ArrowUpRight, AwardIcon } from 'lucide-react';
import { useWallet } from '@/components/Shell';

export default function Reputation() {
  const { isConnected, reputation } = useWallet();

  const mockLeaderboard = [
    { rank: 1, address: "0x7777...0eE", reputation: 98, winRate: "94.2%", predictions: 45, rewards: "1250 USDC" },
    { rank: 2, address: "0x4eA3...9B9", reputation: 89, winRate: "88.5%", predictions: 32, rewards: "450 USDC" },
    { rank: 3, address: "0x89e2...05a", reputation: 81, winRate: "81.1%", predictions: 28, rewards: "210 USDC" },
    { rank: 4, address: "0x34ba...f21", reputation: 78, winRate: "79.2%", predictions: 24, rewards: "150 USDC" },
    { rank: 5, address: "0xf01b...4d2", reputation: 75, winRate: "76.4%", predictions: 18, rewards: "80 USDC" }
  ];

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      {/* Header title */}
      <div>
        <h1 className="text-2xl font-black text-[#111827] tracking-tight uppercase">Terminal Reputation & Rewards</h1>
        <p className="text-xs text-[#6B7280] font-medium mt-1">
          Build your forecasting reputation. Submit accurate prediction audits to claim automated USDC rewards.
        </p>
      </div>

      {/* Grid: Top Score, Active rewards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Reputation Analytics widget */}
        <div className="bg-white border border-[#E5E7EB] rounded-xl p-6 shadow-sm flex flex-col justify-between space-y-4">
          <h3 className="text-xs font-bold text-[#6B7280] uppercase tracking-wider flex items-center gap-1.5">
            <ShieldCheck className="h-4.5 w-4.5 text-[#2563EB]" />
            Your Reputation
          </h3>
          
          <div className="py-2">
            <span className="text-5xl font-black text-[#111827]">{isConnected ? reputation : '--'}</span>
            <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded ml-2">Tier: Senior</span>
          </div>

          <div className="text-[10px] text-[#9CA3AF] leading-relaxed">
            Submit correct predictions on markets like **ETH 2026** or **GPT-5** to boost your accuracy index.
          </div>
        </div>

        {/* Dynamic Rewards details */}
        <div className="md:col-span-2 bg-white border border-[#E5E7EB] rounded-xl p-6 shadow-sm space-y-4">
          <h3 className="text-xs font-bold text-[#111827] uppercase tracking-wide flex items-center gap-1.5">
            <Award className="h-4.5 w-4.5 text-[#06B6D4]" />
            ACTIVE AUTOMATED AGENT REWARDS
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 bg-[#FAFBFC] border border-[#E5E7EB] rounded-lg">
              <span className="text-[9px] font-bold text-[#9CA3AF] block uppercase tracking-wide">Forecast Pro Reward Pool</span>
              <span className="text-base font-extrabold text-[#111827] block mt-1">2,500 USDC / Mo</span>
              <span className="text-[10px] text-[#6B7280] mt-1 block">Distributes to Top 5 accurate terminal users.</span>
            </div>
            <div className="p-4 bg-[#FAFBFC] border border-[#E5E7EB] rounded-lg">
              <span className="text-[9px] font-bold text-[#9CA3AF] block uppercase tracking-wide">Community Contributor Reward</span>
              <span className="text-base font-extrabold text-[#111827] block mt-1">50 USDC / Report</span>
              <span className="text-[10px] text-[#6B7280] mt-1 block">Awarded dynamically by ForecastAgent v1.0 audits.</span>
            </div>
          </div>
        </div>

      </div>

      {/* Leaderboard Table Grid */}
      <div className="bg-white border border-[#E5E7EB] rounded-xl shadow-sm overflow-hidden">
        <div className="h-14 border-b border-[#E5E7EB] px-6 flex items-center bg-[#FAFBFC]">
          <h3 className="font-bold text-xs text-[#111827] uppercase tracking-wide">Global Accuracy Leaderboard</h3>
        </div>

        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="bg-[#FAFBFC] border-b border-[#E5E7EB] text-[#6B7280] font-bold">
              <th className="p-4 w-16 text-center">RANK</th>
              <th className="p-4">TERMINAL USER WALLET</th>
              <th className="p-4 text-center">ACCURACY</th>
              <th className="p-4 text-center">WIN RATE</th>
              <th className="p-4 text-center">PREDICTIONS</th>
              <th className="p-4 text-right">REWARDS CLAIMED</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E5E7EB] font-medium text-[#4B5563]">
            {mockLeaderboard.map((item) => (
              <tr key={item.rank} className="hover:bg-[#FAFBFC] transition-colors">
                <td className="p-4 text-center font-bold text-[#9CA3AF]">#{item.rank}</td>
                <td className="p-4 font-mono font-bold text-[#111827]">{item.address}</td>
                <td className="p-4 text-center font-extrabold text-blue-600">{item.reputation} index</td>
                <td className="p-4 text-center text-emerald-600 font-extrabold">{item.winRate}</td>
                <td className="p-4 text-center">{item.predictions}</td>
                <td className="p-4 text-right text-emerald-600 font-bold">{item.rewards}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

    </div>
  );
}

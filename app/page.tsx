'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Globe, ArrowRight, TrendingUp, Cpu, Award, Zap, ChevronRight, Check } from 'lucide-react';
import { useWallet } from '@/components/Shell';

export default function Home() {
  const router = useRouter();
  const { isConnected, connectWallet } = useWallet();
  const [connecting, setConnecting] = useState(false);

  const handleGetStarted = async () => {
    if (!isConnected) {
      setConnecting(true);
      await connectWallet();
      setConnecting(false);
    }
    router.push('/dashboard');
  };

  const trendingMarkets = [
    { title: "Will Bitcoin hit $150,000 in 2026?", prob: "59%", volume: "$45.2M", change: "+4.2%" },
    { title: "Will OpenAI announce GPT-5 before Q4 2026?", prob: "74%", volume: "$8.9M", change: "+12.1%" },
    { title: "Will ETH hit $5,000 in 2026?", prob: "68%", volume: "$14.2M", change: "+2.5%" }
  ];

  return (
    <div className="bg-[#FAFBFC] min-h-screen text-[#111827] flex flex-col font-sans overflow-x-hidden">
      {/* Header / Navbar */}
      <header className="h-20 bg-white border-b border-[#E5E7EB] flex items-center justify-between px-8 md:px-16 w-full fixed top-0 z-50">
        <div className="flex items-center gap-2">
          <Globe className="h-7 w-7 text-[#2563EB]" />
          <span className="font-extrabold text-xl tracking-tight uppercase">Forecast<span className="text-[#06B6D4]">OS</span></span>
        </div>
        <div className="flex items-center gap-6">
          <button 
            onClick={handleGetStarted}
            className="bg-[#2563EB] hover:bg-[#1D4ED8] text-white px-5 py-2.5 rounded-lg text-sm font-semibold transition-all shadow-sm flex items-center gap-2"
          >
            {isConnected ? 'Enter Terminal' : 'Launch App'}
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </header>

      {/* Hero section */}
      <section className="pt-40 pb-20 px-8 md:px-16 flex flex-col items-center text-center max-w-5xl mx-auto w-full">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-50 border border-blue-100 rounded-full text-xs font-semibold text-[#2563EB] mb-6">
          <Zap className="h-3.5 w-3.5 fill-current" />
          <span>Real-time Polymarket Monitoring & Analysis</span>
        </div>
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-[#111827] mb-6 max-w-4xl leading-tight">
          Understand The Future <br />
          <span className="bg-gradient-to-r from-[#2563EB] to-[#06B6D4] bg-clip-text text-transparent">Before It Happens</span>
        </h1>
        <p className="text-lg md:text-xl text-[#4B5563] max-w-2xl mb-10 leading-relaxed font-medium">
          ForecastOS is the Bloomberg Terminal for prediction markets. Powered by autonomous AI agents, real-time Polymarket feeds, and seamless USDC settlement on Arc.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 w-full justify-center">
          <button
            onClick={handleGetStarted}
            className="bg-[#2563EB] hover:bg-[#1D4ED8] text-white px-8 py-4 rounded-xl text-base font-bold transition-all shadow-md shadow-blue-200 flex items-center justify-center gap-3 cursor-pointer"
          >
            {connecting ? 'Configuring Web3 Wallet...' : 'Connect Wallet & Open Terminal'}
            <ArrowRight className="h-5 w-5" />
          </button>
          <Link
            href="/markets"
            className="bg-white border border-[#E5E7EB] hover:border-gray-300 text-[#4B5563] hover:text-[#111827] px-8 py-4 rounded-xl text-base font-bold transition-all flex items-center justify-center gap-2"
          >
            Explore Live Feeds
          </Link>
        </div>
      </section>

      {/* Real-time stats grid */}
      <section className="px-8 md:px-16 pb-24 max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Trending Card */}
          <div className="bg-white border border-[#E5E7EB] rounded-2xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-[#2563EB]" />
                <h3 className="font-bold text-base text-[#111827]">Trending Prediction Odds</h3>
              </div>
              <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded">Live</span>
            </div>
            <div className="space-y-4">
              {trendingMarkets.map((m, idx) => (
                <div key={idx} className="flex items-center justify-between py-2 border-b border-[#F3F4F6] last:border-0">
                  <div className="max-w-[70%]">
                    <p className="text-sm font-semibold text-[#111827] truncate">{m.title}</p>
                    <span className="text-[10px] text-[#9CA3AF]">Volume: {m.volume}</span>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-extrabold text-[#2563EB]">{m.prob}</p>
                    <span className="text-[10px] font-semibold text-emerald-600">{m.change}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* AI Signals */}
          <div className="bg-white border border-[#E5E7EB] rounded-2xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <Cpu className="h-5 w-5 text-[#06B6D4]" />
                <h3 className="font-bold text-base text-[#111827]">Top AI Signal Catalysts</h3>
              </div>
              <span className="text-xs font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded">Agent Kit</span>
            </div>
            <div className="space-y-4">
              <div className="p-3 bg-[#FAFBFC] border border-[#E5E7EB] rounded-lg">
                <div className="flex justify-between text-xs font-semibold mb-1">
                  <span className="text-[#2563EB]">Crypto Macro Agent</span>
                  <span className="text-emerald-600">89.4% Acc.</span>
                </div>
                <p className="text-xs text-[#4B5563] font-medium leading-relaxed">
                  Bitcoin resistance block broken. Bull consensus calculated at 82% confidence.
                </p>
              </div>
              <div className="p-3 bg-[#FAFBFC] border border-[#E5E7EB] rounded-lg">
                <div className="flex justify-between text-xs font-semibold mb-1">
                  <span className="text-[#06B6D4]">AI Tech Analyst</span>
                  <span className="text-emerald-600">92.1% Acc.</span>
                </div>
                <p className="text-xs text-[#4B5563] font-medium leading-relaxed">
                  OpenAI API telemetry logs suggest early deployment sequence. Probability up to 74%.
                </p>
              </div>
            </div>
          </div>

          {/* Leaderboard Card */}
          <div className="bg-white border border-[#E5E7EB] rounded-2xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <Award className="h-5 w-5 text-amber-500" />
                <h3 className="font-bold text-base text-[#111827]">Terminal Leaderboard</h3>
              </div>
              <span className="text-xs text-[#9CA3AF]">USDC Rewards</span>
            </div>
            <div className="space-y-4">
              <div className="flex items-center justify-between text-sm py-1">
                <div className="flex items-center gap-3">
                  <span className="font-bold text-[#9CA3AF]">#1</span>
                  <span className="font-bold text-[#111827]">0x7777...0eE</span>
                </div>
                <span className="font-extrabold text-emerald-600 bg-emerald-50 px-2 py-1 rounded text-xs">+94.2% Return</span>
              </div>
              <div className="flex items-center justify-between text-sm py-1">
                <div className="flex items-center gap-3">
                  <span className="font-bold text-[#9CA3AF]">#2</span>
                  <span className="font-bold text-[#111827]">0x4eA3...9B9</span>
                </div>
                <span className="font-extrabold text-emerald-600 bg-emerald-50 px-2 py-1 rounded text-xs">+88.5% Return</span>
              </div>
              <div className="flex items-center justify-between text-sm py-1">
                <div className="flex items-center gap-3">
                  <span className="font-bold text-[#9CA3AF]">#3</span>
                  <span className="font-bold text-[#111827]">0x89e2...05a</span>
                </div>
                <span className="font-extrabold text-emerald-600 bg-emerald-50 px-2 py-1 rounded text-xs">+81.1% Return</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-auto border-t border-[#E5E7EB] bg-white h-20 flex items-center justify-between px-8 md:px-16 text-xs text-[#9CA3AF] w-full">
        <span>© 2026 ForecastOS Labs. Powered by Circle Agent Stack.</span>
        <div className="flex gap-6">
          <a href="#" className="hover:underline">Documentation</a>
          <a href="#" className="hover:underline">Arc Testnet Node</a>
          <a href="#" className="hover:underline">Polymarket Feed</a>
        </div>
      </footer>
    </div>
  );
}

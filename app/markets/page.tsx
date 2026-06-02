'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Search, SlidersHorizontal, ArrowUpRight, TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { getMarkets } from '@/lib/polymarket';
import { Market } from '@/types';

export default function Markets() {
  const [markets, setMarkets] = useState<Market[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState<'volume' | 'probability' | 'liquidity'>('volume');

  useEffect(() => {
    async function load() {
      const data = await getMarkets();
      setMarkets(data);
    }
    load();
  }, []);

  const categories = ['All', 'Crypto', 'Tech', 'Macro', 'DeFi'];

  // Filter & Search Logic
  const filteredMarkets = markets
    .filter(m => {
      const matchesSearch = m.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            m.description?.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === 'All' || m.category === selectedCategory;
      return matchesSearch && matchesCategory;
    })
    .sort((a, b) => {
      if (sortBy === 'volume') return b.volume - a.volume;
      if (sortBy === 'probability') return b.probability - a.probability;
      if (sortBy === 'liquidity') return b.liquidity - a.liquidity;
      return 0;
    });

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-[#111827] tracking-tight uppercase">Polymarket Feeds</h1>
          <p className="text-xs text-[#6B7280] font-medium mt-1">Live consensus prediction odds fetched directly from decentralized orderbooks.</p>
        </div>
      </div>

      {/* Search and Filters Bar */}
      <div className="bg-white border border-[#E5E7EB] rounded-xl p-4 flex flex-col md:flex-row gap-4 items-center justify-between shadow-sm">
        {/* Search input */}
        <div className="relative w-full md:w-96">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#9CA3AF]" />
          <input
            type="text"
            placeholder="Search terminal markets..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-[#FAFBFC] border border-[#E5E7EB] rounded-lg pl-10 pr-4 py-2 text-sm text-[#111827] focus:bg-white transition-all font-medium placeholder-[#9CA3AF]"
          />
        </div>

        {/* Categories toggler */}
        <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all whitespace-nowrap ${
                selectedCategory === cat
                  ? 'bg-[#2563EB]/5 text-[#2563EB] border border-[#2563EB]/10'
                  : 'bg-transparent text-[#4B5563] border border-transparent hover:bg-[#FAFBFC] hover:text-[#111827]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Sort triggers */}
        <div className="flex items-center gap-3 w-full md:w-auto justify-between border-t md:border-t-0 pt-3 md:pt-0 border-[#F3F4F6]">
          <span className="text-xs font-bold text-[#6B7280] flex items-center gap-1.5">
            <SlidersHorizontal className="h-3.5 w-3.5" />
            Sort:
          </span>
          <select
            value={sortBy}
            onChange={(e: any) => setSortBy(e.target.value)}
            className="bg-[#FAFBFC] border border-[#E5E7EB] text-xs font-bold rounded-lg px-3 py-1.5 text-[#111827] focus:bg-white transition-all"
          >
            <option value="volume">Trading Volume</option>
            <option value="probability">Consensus Odds</option>
            <option value="liquidity">Liquidity Pool</option>
          </select>
        </div>
      </div>

      {/* Markets Catalog Display Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredMarkets.map((m) => {
          return (
            <div key={m.id} className="bg-white border border-[#E5E7EB] rounded-xl overflow-hidden shadow-sm flex flex-col justify-between hover:border-blue-400 hover:shadow-md transition-all">
              <div className="p-6 space-y-4">
                {/* Header info */}
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full">
                    {m.category}
                  </span>
                  <div className="flex items-center gap-1">
                    {m.trend === 'up' && <TrendingUp className="h-3.5 w-3.5 text-emerald-500" />}
                    {m.trend === 'down' && <TrendingDown className="h-3.5 w-3.5 text-red-500" />}
                    {m.trend === 'stable' && <Minus className="h-3.5 w-3.5 text-gray-400" />}
                    <span className="text-[10px] font-bold text-[#6B7280] uppercase tracking-wide">
                      {m.trend} trend
                    </span>
                  </div>
                </div>

                {/* Market Title */}
                <h3 className="font-extrabold text-sm text-[#111827] leading-snug min-h-[40px] line-clamp-2">
                  {m.title}
                </h3>
                <p className="text-xs text-[#6B7280] line-clamp-2 font-medium">
                  {m.description}
                </p>

                {/* Statistics meter */}
                <div className="grid grid-cols-2 gap-4 bg-[#FAFBFC] border border-[#E5E7EB] p-4 rounded-lg">
                  <div>
                    <span className="text-[9px] font-extrabold text-[#9CA3AF] block uppercase tracking-wide">Total Volume</span>
                    <span className="text-sm font-extrabold text-[#111827]">${m.volume.toLocaleString()}</span>
                  </div>
                  <div>
                    <span className="text-[9px] font-extrabold text-[#9CA3AF] block uppercase tracking-wide">Market Pool</span>
                    <span className="text-sm font-extrabold text-[#111827]">${m.liquidity.toLocaleString()}</span>
                  </div>
                </div>
              </div>

              {/* Action Bottom Section */}
              <div className="border-t border-[#E5E7EB] px-6 py-4 flex items-center justify-between bg-[#FAFBFC]">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-bold text-[#6B7280] uppercase tracking-wide">Consensus Probability:</span>
                  <span className="text-base font-black text-[#2563EB]">{Math.round(m.probability * 100)}%</span>
                </div>
                <Link
                  href={`/markets/${m.id}`}
                  className="bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-bold px-3 py-2 rounded-lg transition-all flex items-center gap-1 shadow-sm"
                >
                  Analyze
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

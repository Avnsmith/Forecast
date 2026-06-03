'use client';
import React, { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { 
  ArrowLeft, 
  TrendingUp, 
  TrendingDown, 
  Cpu, 
  Award, 
  Activity, 
  User, 
  Check, 
  FileText,
  DollarSign
} from 'lucide-react';
import { getMarketById, getPriceHistory, getOrderBook } from '@/lib/polymarket';
import { generateMarketAnalysis, ForecastAnalysis } from '@/lib/openai';
import { useWallet } from '@/components/Shell';
import { Market } from '@/types';
import confetti from 'canvas-confetti';

export default function MarketDetail() {
  const params = useParams();
  const router = useRouter();
  const id = params?.id as string;
  const { isConnected, savePrediction, predictions } = useWallet();

  const [market, setMarket] = useState<Market | null>(null);
  const [history, setHistory] = useState<any[]>([]);
  const [orderbook, setOrderbook] = useState<any>(null);
  const [analysis, setAnalysis] = useState<ForecastAnalysis | null>(null);
  const [loadingAnalysis, setLoadingAnalysis] = useState(true);

  // Prediction formulation state
  const [selectedPrediction, setSelectedPrediction] = useState<'YES' | 'NO'>('YES');
  const [confidence, setConfidence] = useState(85);
  const [submittedPrediction, setSubmittedPrediction] = useState<string | null>(null);

  useEffect(() => {
    async function load() {
      if (!id) return;
      const m = await getMarketById(id);
      if (!m) return;
      setMarket(m);

      const hist = await getPriceHistory(id);
      setHistory(hist);

      const ob = await getOrderBook(id);
      setOrderbook(ob);

      // Perform AI Analysis securely server-side
      setLoadingAnalysis(true);
      try {
        const resObj = await fetch('/api/forecast', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            title: m.title,
            probability: m.probability,
            volume: m.volume,
            liquidity: m.liquidity,
            category: m.category
          })
        });
        if (resObj.ok) {
          const analysisRes = await resObj.json();
          setAnalysis(analysisRes);
        } else {
          throw new Error('Analysis fetch failed');
        }
      } catch (err) {
        console.error("AI Analysis fetch error:", err);
      }
      setLoadingAnalysis(false);

      // Check if user has already made a prediction in layout
      const existing = predictions.find(p => p.market_id === id);
      if (existing) {
        setSubmittedPrediction(existing.prediction);
      }
    }
    load();
  }, [id, predictions]);

  const handlePredictSubmit = () => {
    if (!isConnected || !market) return;
    savePrediction(market.id, selectedPrediction, confidence);
    setSubmittedPrediction(selectedPrediction);
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 }
    });
  };

  if (!market) {
    return (
      <div className="flex flex-col items-center justify-center h-96 space-y-4">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#2563EB]"></div>
        <p className="text-xs text-[#6B7280]">Loading terminal parameters...</p>
      </div>
    );
  }

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      {/* Navigation and Top summary */}
      <div className="flex items-center gap-4">
        <button onClick={() => router.back()} className="p-2 border border-[#E5E7EB] hover:bg-white rounded-lg transition-all text-[#4B5563]">
          <ArrowLeft className="h-4 w-4" />
        </button>
        <div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full">
            {market.category}
          </span>
          <h1 className="text-xl font-black text-[#111827] mt-1">{market.title}</h1>
        </div>
      </div>

      {/* Main Grid: Left chart & orderbook, Right AI Reports & Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Side: Charts & Books */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* Bloomberg Interactive Price History Bar Chart */}
          <div className="bg-white border border-[#E5E7EB] rounded-xl p-6 shadow-sm">
            <h3 className="text-xs font-bold text-[#6B7280] uppercase tracking-wide mb-4">Probability Progression Index</h3>
            
            {/* Visual Probability Line Simulation */}
            <div className="h-64 flex items-end gap-1.5 pt-6 pb-2 border-b border-[#E5E7EB] w-full">
              {history.map((h, i) => {
                const heightPercent = h.price * 100;
                return (
                  <div key={i} className="flex-1 flex flex-col items-center group relative h-full justify-end">
                    {/* Hover probability tooltip */}
                    <span className="absolute -top-6 text-[10px] font-bold text-white bg-slate-900 px-1.5 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-20">
                      {Math.round(heightPercent)}%
                    </span>
                    <div 
                      className={`w-full rounded-t transition-all ${
                        i === history.length - 1 ? 'bg-[#2563EB]' : 'bg-[#E5E7EB] hover:bg-blue-300'
                      }`}
                      style={{ height: `${heightPercent}%` }}
                    ></div>
                    <span className="text-[9px] font-semibold text-[#9CA3AF] mt-2 block truncate w-full text-center">
                      {h.timestamp}
                    </span>
                  </div>
                );
              })}
            </div>
            
            {/* Bottom Chart parameters */}
            <div className="flex items-center justify-between text-xs text-[#6B7280] mt-4 font-semibold">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-[#2563EB]"></span>
                <span>Current probability: {Math.round(market.probability * 100)}%</span>
              </div>
              <span>Interval: 1 Day</span>
            </div>
          </div>

          {/* CLOB Orderbook */}
          <div className="bg-white border border-[#E5E7EB] rounded-xl p-6 shadow-sm space-y-4">
            <h3 className="text-xs font-bold text-[#6B7280] uppercase tracking-wide">CLOB Decentralized Orderbook</h3>
            
            <div className="grid grid-cols-2 gap-6">
              {/* Bids */}
              <div>
                <span className="text-[10px] font-bold text-emerald-600 uppercase block mb-2 tracking-wide">Bids (YES)</span>
                <div className="space-y-1">
                  {orderbook?.bids.map((b: any, idx: number) => (
                    <div key={idx} className="flex justify-between items-center text-xs py-1.5 px-3 bg-emerald-50/30 rounded border border-emerald-50">
                      <span className="font-extrabold text-emerald-600">${b.price}</span>
                      <span className="font-mono text-[#6B7280]">{b.size.toLocaleString()} USDC</span>
                    </div>
                  ))}
                </div>
              </div>
              {/* Asks */}
              <div>
                <span className="text-[10px] font-bold text-red-600 uppercase block mb-2 tracking-wide">Asks (NO)</span>
                <div className="space-y-1">
                  {orderbook?.asks.map((a: any, idx: number) => (
                    <div key={idx} className="flex justify-between items-center text-xs py-1.5 px-3 bg-red-50/30 rounded border border-red-50">
                      <span className="font-extrabold text-red-600">${a.price}</span>
                      <span className="font-mono text-[#6B7280]">{a.size.toLocaleString()} USDC</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Right Side: AI analysis report & Action box */}
        <div className="space-y-8">
          
          {/* Action Box: Predict & Earn Reputation */}
          <div className="bg-white border border-[#E5E7EB] rounded-xl p-6 shadow-sm space-y-4">
            <h3 className="text-xs font-bold text-[#111827] uppercase tracking-wider">Save Predictions</h3>
            
            {submittedPrediction ? (
              <div className="bg-emerald-50 border border-emerald-100 p-4 rounded-lg text-center space-y-2">
                <Check className="h-6 w-6 text-emerald-600 mx-auto" />
                <h4 className="font-bold text-xs text-emerald-800">Prediction Saved Successfully</h4>
                <p className="text-[11px] text-emerald-600">
                  You predicted <strong className="uppercase">{submittedPrediction}</strong>. If successful, your reputation score will increase.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={() => setSelectedPrediction('YES')}
                    className={`py-3 rounded-lg text-sm font-extrabold transition-all border ${
                      selectedPrediction === 'YES'
                        ? 'bg-emerald-500 text-white border-emerald-500'
                        : 'bg-[#FAFBFC] border-[#E5E7EB] text-[#4B5563] hover:bg-gray-100'
                    }`}
                  >
                    YES
                  </button>
                  <button
                    onClick={() => setSelectedPrediction('NO')}
                    className={`py-3 rounded-lg text-sm font-extrabold transition-all border ${
                      selectedPrediction === 'NO'
                        ? 'bg-red-500 text-white border-red-500'
                        : 'bg-[#FAFBFC] border-[#E5E7EB] text-[#4B5563] hover:bg-gray-100'
                    }`}
                  >
                    NO
                  </button>
                </div>

                {/* Slider for confidence level */}
                <div className="space-y-2">
                  <div className="flex justify-between text-xs font-bold text-[#6B7280]">
                    <span>CONFIDENCE LEVEL</span>
                    <span className="text-[#2563EB]">{confidence}%</span>
                  </div>
                  <input
                    type="range"
                    min="50"
                    max="100"
                    value={confidence}
                    onChange={(e) => setConfidence(parseInt(e.target.value))}
                    className="w-full h-1 bg-[#F3F4F6] rounded-lg appearance-none cursor-pointer accent-[#2563EB]"
                  />
                </div>

                <button
                  onClick={handlePredictSubmit}
                  disabled={!isConnected}
                  className="w-full bg-[#2563EB] hover:bg-[#1D4ED8] disabled:bg-blue-300 text-white py-3 rounded-lg text-xs font-bold transition-all shadow-sm flex items-center justify-center gap-2"
                >
                  {isConnected ? 'Submit Prediction Audit' : 'Connect Wallet to Predict'}
                </button>
              </div>
            )}
          </div>

          {/* AI Analysis Panel */}
          <div className="bg-white border border-[#E5E7EB] rounded-xl p-6 shadow-sm space-y-6">
            <div className="flex items-center justify-between border-b border-[#E5E7EB] pb-3">
              <h3 className="text-xs font-bold text-[#111827] uppercase tracking-wide flex items-center gap-1.5">
                <Cpu className="h-4 w-4 text-[#06B6D4]" />
                ForecastOS AI Agent Audit
              </h3>
              {analysis && (
                <div className="flex items-center gap-1">
                  <span className="text-[10px] font-bold text-[#9CA3AF]">Score:</span>
                  <span className="text-xs font-black text-blue-600 bg-blue-50 px-1.5 py-0.5 rounded">
                    {analysis.score}/100
                  </span>
                </div>
              )}
            </div>

            {loadingAnalysis ? (
              <div className="flex flex-col items-center justify-center py-12 space-y-2">
                <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-[#06B6D4]"></div>
                <span className="text-[10px] text-[#9CA3AF] font-bold">Synthesizing data model...</span>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="space-y-1">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#9CA3AF] block">Executive Summary</span>
                  <p className="text-xs text-[#4B5563] leading-relaxed font-medium">{analysis?.summary}</p>
                </div>
                <div className="space-y-1">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-600 block">Bull Thesis</span>
                  <p className="text-xs text-[#4B5563] leading-relaxed font-medium">{analysis?.bullCase}</p>
                </div>
                <div className="space-y-1">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-red-600 block">Bear Thesis</span>
                  <p className="text-xs text-[#4B5563] leading-relaxed font-medium">{analysis?.bearCase}</p>
                </div>
                <div className="space-y-1">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-blue-600 block">Consensus Outlook</span>
                  <p className="text-xs text-[#4B5563] leading-relaxed font-medium">{analysis?.consensus}</p>
                </div>
              </div>
            )}
          </div>

        </div>

      </div>
    </div>
  );
}

'use client';

import React, { useState } from 'react';
import { useWallet } from '@/components/Shell';
import { Check, Cpu, Sparkles, ShieldCheck, Zap } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function Pricing() {
  const { isConnected, usdcBalance, subscribeToAgent } = useWallet();
  const [loadingPlan, setLoadingPlan] = useState<string | null>(null);
  const [activePlan, setActivePlan] = useState<string>('free');

  const plans = [
    {
      id: 'free',
      name: 'Free Terminal',
      price: 0,
      description: 'Standard prediction odds and basic charts.',
      features: [
        'Live Polymarket orderbook data',
        'Standard dashboard widgets',
        'Basic accuracy tracking'
      ]
    },
    {
      id: 'forecast_pro',
      name: 'Forecast Pro',
      price: 10,
      description: 'Senior AI market intelligence reports and scoring.',
      features: [
        'All Free features included',
        'Full modular Bull/Bear thesis reports',
        'Proprietary 0-100 Forecast Scores',
        'Reputation multiplier'
      ]
    },
    {
      id: 'whale_pro',
      name: 'Whale Pro',
      price: 15,
      description: 'Real-time Whale Radar alerts and orderbook anomaly detects.',
      features: [
        'All Pro features included',
        'Real-time Whale Radar dashboard alerts',
        'Orderbook liquidity divergence detector',
        'Early trend notifications'
      ]
    },
    {
      id: 'institutional',
      name: 'Institutional',
      price: 99,
      description: 'API query endpoints, custom filters, and multi-agent audits.',
      features: [
        'All Pro & Whale features included',
        'Unlimited Forecast Agent API query limits',
        'Direct JSON report output endpoints',
        '24/7 dedicated Arc node connection priority'
      ]
    }
  ];

  const handleSubscribe = async (planId: string, price: number) => {
    if (!isConnected) return;
    setLoadingPlan(planId);

    const success = await subscribeToAgent(`plan-${planId}`, price);
    if (success) {
      setActivePlan(planId);
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });
    } else {
      alert("Insufficient USDC Balance on Arc Testnet! Please fund your wallet.");
    }
    setLoadingPlan(null);
  };

  return (
    <div className="space-y-8 max-w-6xl mx-auto">
      {/* Page Header */}
      <div className="text-center space-y-2 max-w-2xl mx-auto">
        <h1 className="text-3xl font-black text-[#111827] tracking-tight uppercase">Subscription Plans</h1>
        <p className="text-xs text-[#6B7280] font-medium leading-relaxed">
          Upgrade your ForecastOS Terminal. Unlock senior AI analysis reports and real-time Whale Radar anomalies settled in USDC on Arc Testnet.
        </p>
      </div>

      {/* Grid of pricing cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {plans.map((p) => {
          const isActive = activePlan === p.id;
          const isPending = loadingPlan === p.id;

          return (
            <div 
              key={p.id} 
              className={`bg-white border rounded-xl p-6 shadow-sm flex flex-col justify-between hover:shadow-md transition-all ${
                isActive ? 'border-blue-500 ring-2 ring-blue-500/10' : 'border-[#E5E7EB]'
              }`}
            >
              <div className="space-y-6">
                <div>
                  <h3 className="font-extrabold text-sm text-[#111827] uppercase tracking-wide">{p.name}</h3>
                  <p className="text-[11px] text-[#6B7280] mt-1 min-h-[32px]">{p.description}</p>
                </div>

                {/* Price Display */}
                <div>
                  <span className="text-3xl font-black text-[#111827]">${p.price}</span>
                  <span className="text-xs font-bold text-[#9CA3AF] ml-1">USDC / mo</span>
                </div>

                <hr className="border-[#F3F4F6]" />

                {/* Features List */}
                <ul className="space-y-3 text-xs text-[#4B5563] font-medium">
                  {p.features.map((f, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-emerald-500 shrink-0" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Button */}
              <div className="pt-8">
                {isActive ? (
                  <div className="w-full bg-emerald-50 border border-emerald-100 text-emerald-600 py-3 rounded-lg text-xs font-bold text-center flex items-center justify-center gap-1.5">
                    <Check className="h-4 w-4" />
                    Active Plan
                  </div>
                ) : (
                  <button
                    onClick={() => handleSubscribe(p.id, p.price)}
                    disabled={!isConnected || isPending}
                    className={`w-full py-3 rounded-lg text-xs font-bold transition-all shadow-sm flex items-center justify-center gap-2 cursor-pointer ${
                      p.price === 0
                        ? 'bg-transparent border border-[#E5E7EB] hover:bg-[#FAFBFC] text-[#4B5563]'
                        : 'bg-[#2563EB] hover:bg-[#1D4ED8] disabled:bg-blue-300 text-white'
                    }`}
                  >
                    {isPending ? 'Settle EIP-3009...' : p.price === 0 ? 'Activate Standard' : `Upgrade for $${p.price} USDC`}
                  </button>
                )}
              </div>

            </div>
          );
        })}
      </div>
    </div>
  );
}
